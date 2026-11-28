import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { audit } from "@/builder/db/audit";
import { supabaseAnonKey, supabaseUrl } from "@/builder/db/env";
import { hashToken } from "@/builder/licence/devices";
import { MIZAN_PACK } from "@/builder/payment/pricing";
import { decryptSerial } from "@/builder/serial/cipher";
import { decideChange, loginForMizan, mizanPhone, newMemberToken, shown, type Member, type MembersBody } from "./members-rules";

/*
 * A Mizan company's people, read and written for the app's two calls:
 * /api/mizan/sign-in and /api/mizan/members. Only the server touches these
 * tables (0045). The rules themselves live in members-rules.ts.
 */

type Fail = { ok: false; error: string; status: number };
const fail = (error: string, status: number): Fail => ({ ok: false, error, status });

const MEMBER_COLUMNS = "id, business_id, user_id, phone, name, role, status";

async function membersOf(admin: SupabaseClient, businessId: string): Promise<Member[]> {
  const { data } = await admin.from("mizan_members").select(MEMBER_COLUMNS).eq("business_id", businessId).order("created_at");
  return (data ?? []) as Member[];
}

/* The password checked by Supabase itself, with a client that keeps no session. */
async function checkPassword(email: string, password: string): Promise<string | null> {
  const client = createClient(supabaseUrl, supabaseAnonKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  return error || !data.user ? null : data.user.id;
}

/* Whether this computer is one the company activated: its device token, as at refresh. */
async function deviceBelongs(admin: SupabaseClient, businessId: string, deviceId: string, deviceToken: string): Promise<boolean> {
  const { data } = await admin
    .from("devices")
    .select("token_hash, status")
    .eq("business_id", businessId)
    .eq("device_id", deviceId)
    .maybeSingle();
  return Boolean(data && data.status === "active" && data.token_hash === (await hashToken(deviceToken)));
}

export type SignedIn =
  | {
      ok: true;
      /* Each Mizan company this person belongs to, with its serial, for a computer that is not activated yet. */
      companies: { businessId: string; name: string; role: string; serial: string | null }[];
      /* On an activated computer: who he is there, his token, and the company's people. */
      member?: ReturnType<typeof shown>;
      memberToken?: string;
      members?: ReturnType<typeof shown>[];
    }
  | Fail;

export async function signIn(
  admin: SupabaseClient,
  input: { phone: string; password: string; create?: boolean; deviceId: string; businessId?: string; deviceToken?: string }
): Promise<SignedIn> {
  /* A phone number, or a name: a name is only known within one company, so it needs the computer's company. */
  let phone = mizanPhone(input.phone);
  const looksLikePhone = /^[\d\s+().-]+$/.test(input.phone.trim()) && phone.length >= 8;
  if (!looksLikePhone) {
    if (!input.businessId) return fail("use_phone", 400);
    const named = (await membersOf(admin, input.businessId)).filter(
      (one) => one.status === "active" && one.name.trim().toLocaleLowerCase() === input.phone.trim().toLocaleLowerCase()
    );
    if (named.length === 0) return fail("wrong_password", 401);
    if (named.length > 1) return fail("name_ambiguous", 409);
    phone = named[0].phone;
  }
  const email = loginForMizan(phone);

  if (input.create) {
    /* Only someone invited may make his account from Mizan; the owner makes his on the Mizan page. */
    const { data: invited } = await admin.from("mizan_members").select("id").eq("phone", phone).eq("status", "active").is("user_id", null).limit(1);
    if (!invited?.length) return fail("no_invitation", 404);
    if (input.password.length < 8) return fail("password_short", 400); // not-a-rule: SHORTEST_PASSWORD, as on the page
    const made = await admin.auth.admin.createUser({ email, password: input.password, email_confirm: true });
    if (made.error) return fail(/already|registered|exists/i.test(made.error.message) ? "account_exists" : "not_saved", made.error.status === 422 ? 409 : 502);
  }

  const userId = await checkPassword(email, input.password);
  if (!userId) return fail("wrong_password", 401);

  /* An invitation to this number becomes his the first time he signs in. */
  await admin.from("mizan_members").update({ user_id: userId }).eq("phone", phone).is("user_id", null);

  const { data: rows } = await admin.from("mizan_members").select(`${MEMBER_COLUMNS}, businesses!inner(name_latin, pack)`).eq("user_id", userId).eq("status", "active");
  const memberships = ((rows ?? []) as unknown as (Member & { businesses: { name_latin: string; pack: string } })[]).filter((row) => row.businesses.pack === MIZAN_PACK);
  if (memberships.length === 0) return fail("no_company", 404);

  const companies = await Promise.all(
    memberships.map(async (row) => {
      const { data: serial } = await admin.from("serials").select("serial_cipher").eq("business_id", row.business_id).maybeSingle();
      return {
        businessId: row.business_id,
        name: row.businesses.name_latin,
        role: row.role,
        serial: serial?.serial_cipher ? await decryptSerial(serial.serial_cipher) : null,
      };
    })
  );

  if (!input.businessId) return { ok: true, companies };

  const here = memberships.find((row) => row.business_id === input.businessId);
  if (!here) return fail("not_member", 403);
  if (!input.deviceToken || !(await deviceBelongs(admin, input.businessId, input.deviceId, input.deviceToken))) return fail("unknown_device", 403);

  const memberToken = newMemberToken();
  await admin.from("mizan_sessions").insert({ token_hash: await hashToken(memberToken), member_id: here.id, device_id: input.deviceId });
  await audit({ actorId: userId, subject: "business", subjectId: input.businessId, action: "mizan_sign_in", detail: { deviceId: input.deviceId } });
  return { ok: true, companies, member: shown(here), memberToken, members: (await membersOf(admin, input.businessId)).map(shown) };
}

export type MembersAnswer = { ok: true; members: ReturnType<typeof shown>[]; passwordKept?: boolean } | Fail;

/*
 * The password an administrateur gives someone he adds, or a new one later.
 * Only for an account this company alone uses: someone who also belongs to
 * another company, or owns one, keeps the password he chose, so an
 * administrateur here can never take over his account elsewhere.
 */
async function givePassword(admin: SupabaseClient, member: Member, password: string): Promise<"set" | "kept" | Fail> {
  if (member.user_id) {
    const { data: elsewhere } = await admin.from("mizan_members").select("business_id").eq("user_id", member.user_id).eq("status", "active");
    const { data: owns } = await admin.from("businesses").select("id").eq("owner_id", member.user_id);
    const others = (elsewhere ?? []).filter((row) => row.business_id !== member.business_id);
    if (others.length > 0 || (owns ?? []).length > 0) return "kept";
    const changed = await admin.auth.admin.updateUserById(member.user_id, { password });
    return changed.error ? fail("not_saved", 502) : "set";
  }
  const made = await admin.auth.admin.createUser({ email: loginForMizan(member.phone), password, email_confirm: true });
  if (made.error) {
    /* He already has a Mizan account: it stays his, with his password, and he is linked at his next sign-in. */
    if (/already|registered|exists/i.test(made.error.message)) return "kept";
    return fail("not_saved", 502);
  }
  if (made.data?.user?.id) await admin.from("mizan_members").update({ user_id: made.data.user.id }).eq("id", member.id);
  return "set";
}

export async function members(admin: SupabaseClient, input: MembersBody): Promise<MembersAnswer> {
  const { data: session } = await admin
    .from("mizan_sessions")
    .select("member_id, device_id")
    .eq("token_hash", await hashToken(input.memberToken))
    .maybeSingle();
  if (!session || session.device_id !== input.deviceId) return fail("signed_out", 401);

  const all = await membersOf(admin, input.businessId);
  const actor = all.find((one) => one.id === session.member_id);
  /* Removed, or a token from another company: he is signed out everywhere it is used. */
  if (!actor || actor.status !== "active") return fail("signed_out", 401);
  await admin.from("mizan_sessions").update({ last_used: new Date().toISOString() }).eq("token_hash", await hashToken(input.memberToken));

  if (input.action === "list") return { ok: true, members: all.map(shown) };

  const decision = decideChange(actor, all, input.action, input.member);
  if (!decision.ok) return decision;
  const { id, ...values } = decision.value;
  const written = id
    ? await admin.from("mizan_members").update(values).eq("id", id).eq("business_id", input.businessId)
    : await admin.from("mizan_members").insert({ ...values, invited_by: actor.id });
  if (written.error) {
    console.error("mizan: member not saved", written.error);
    return fail("not_saved", 502);
  }
  /* Someone removed is signed out of every computer at its next call. */
  if (input.action === "remove" && id) await admin.from("mizan_sessions").delete().eq("member_id", id);

  let passwordKept = false;
  if (input.member?.password && input.action !== "remove") {
    const now = await membersOf(admin, input.businessId);
    const target = id ? now.find((one) => one.id === id) : now.find((one) => one.phone === values.phone);
    if (target) {
      const given = await givePassword(admin, target, input.member.password);
      if (typeof given === "object") return given;
      passwordKept = given === "kept";
    }
  }
  await audit({ actorId: actor.user_id, subject: "business", subjectId: input.businessId, action: `mizan_member_${input.action}`, detail: { member: id ?? values.phone, role: values.role } });
  return { ok: true, members: (await membersOf(admin, input.businessId)).map(shown), ...(passwordKept ? { passwordKept } : {}) };
}
