import "server-only";

import { createHash, randomBytes, randomUUID } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { appLanguages } from "@/app-ui/config";
import { packs } from "@/app-ui/packs";
import { audit } from "@/builder/db/audit";
import { supabaseAnonKey, supabaseUrl } from "@/builder/db/env";
import { createShop } from "@/builder/licence/create-shop";
import { createMizanCompany } from "@/builder/mizan/company";
import { loginForMizan, mizanPhone } from "@/builder/mizan/members-rules";
import { MIZAN_PACK } from "@/builder/payment/pricing";
import { decryptSerial } from "@/builder/serial/cipher";
import { PHONE_DOMAIN, diwanPassword } from "@/builder/ui/login-domain";

/*
 * Accounts made from inside the apps (2026-11-30). The website no longer asks
 * for a shop's or a company's details: Diwan and Mizan ask them on first
 * start and call here. The answer is the serial the app then activates with,
 * exactly as if the owner had typed it, so everything after (the trial, the
 * licence, the devices) is the path every shop already takes.
 *
 * The same phone and password as on the website: Diwan's login is
 * <digits>@<domain> (builder/ui/step-account.tsx), Mizan's is
 * <digits>.mizan@<domain>. Someone who already has an account signs in with
 * it here (create: false) and gets his own serial back; nothing he typed for
 * the shop overwrites what he has.
 */

type Fail = { ok: false; error: string; status: number };
const fail = (error: string, status: number): Fail => ({ ok: false, error, status });

const SHORTEST_PASSWORD = 8; // not-a-rule: the same floor as the website's sign-up
const phoneOk = (value: string) => /^[\d\s+().-]+$/.test(value.trim()) && value.replace(/\D/g, "").length >= 8 && value.replace(/\D/g, "").length <= 15;

const account = z
  .object({
    phone: z.string().trim().min(8).max(30).refine(phoneOk, "phone"),
    password: z.string().min(1).max(200),
    /* A new account (true), or the one he already has (false). */
    create: z.boolean(),
  })
  .strict();

const dataUrl = z.string().max(1_400_000); // not-a-rule: a 1 MB picture in base64, the logos bucket's ceiling

/*
 * Diwan asks for nothing (2026-12-01, Adel's decision): the owner fills what
 * he wants, and the shop opens whatever he left empty. A phone and a
 * password together make the account he can sign in with again; anything
 * less, and the shop gets a login of its own he never sees, and his serial
 * is what keeps it his (reinstalling, paying, a second computer).
 */
const diwanAccount = z
  .object({
    phone: z.string().trim().max(30).default(""),
    password: z.string().max(200).default(""),
    create: z.boolean(),
  })
  .strict();

export const shopFromApp = z
  .object({
    account: diwanAccount,
    /* A shop's trade: Mizan is not one of them, it has its own route. */
    pack: z.enum(packs),
    language: z.enum(appLanguages),
    business: z
      .object({
        nameLatin: z.string().trim().max(60).default(""),
        nameArabic: z.string().trim().max(60).optional(),
        phone: z.string().trim().max(30).optional(),
        address: z.string().trim().max(120).optional(),
      })
      .strict(),
    /* The receipt's logo, in colour and in black, as the app drew them. */
    logo: z.object({ colour: dataUrl, mono: dataUrl }).strict().optional(),
  })
  .strict();

export const companyFromApp = z
  .object({
    account,
    name: z.string().trim().min(1).max(60),
    language: z.enum(["fr", "ar", "en"]).default("fr"),
  })
  .strict();

/* The password checked by Supabase itself, with a client that keeps no session. */
async function passwordOwner(email: string, password: string): Promise<string | null> {
  const client = createClient(supabaseUrl, supabaseAnonKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  return error || !data.user ? null : data.user.id;
}

/* The account: made now, or the one he already has, his password checked either way. */
async function theAccount(
  admin: SupabaseClient,
  email: string,
  input: { phone: string; password: string; create: boolean },
  shortest = SHORTEST_PASSWORD
): Promise<{ ok: true; userId: string } | Fail> {
  if (input.create) {
    if (input.password.length < shortest) return fail("password_short", 400);
    const made = await admin.auth.admin.createUser({ email, password: input.password, email_confirm: true });
    if (made.error) {
      /* Already his: the same password signs him in, and he keeps what he has. */
      if (!/already|registered|exists/i.test(made.error.message)) return fail("not_saved", 502);
      const userId = await passwordOwner(email, input.password);
      return userId ? { ok: true, userId } : fail("account_exists", 409);
    }
    if (made.data?.user?.id) return { ok: true, userId: made.data.user.id };
  }
  const userId = await passwordOwner(email, input.password);
  return userId ? { ok: true, userId } : fail("wrong_password", 401);
}

const LOGO_DATA = /^data:(image\/(?:png|jpeg));base64,([A-Za-z0-9+/=]+)$/;
const LOGO_BYTES = 1_000_000; // not-a-rule: the logos bucket's own ceiling, see 0005

async function keepLogo(admin: SupabaseClient, owner: string, logo: { colour: string; mono: string } | undefined) {
  if (!logo) return null;
  const parse = (value: string) => {
    const match = value.match(LOGO_DATA);
    if (!match) return null;
    const bytes = Buffer.from(match[2], "base64");
    return bytes.length > 0 && bytes.length <= LOGO_BYTES ? { type: match[1], bytes } : null;
  };
  const one = parse(logo.colour);
  const two = parse(logo.mono);
  if (!one || !two) return null;
  const name = (kind: string, file: { type: string; bytes: Buffer }) =>
    `${owner}/app-${kind}-${createHash("sha256").update(file.bytes).digest("hex").slice(0, 12)}.${file.type === "image/png" ? "png" : "jpg"}`;
  const colourPath = name("colour", one);
  const monoPath = name("mono", two);
  const up1 = await admin.storage.from("logos").upload(colourPath, one.bytes, { contentType: one.type, upsert: true });
  const up2 = await admin.storage.from("logos").upload(monoPath, two.bytes, { contentType: two.type, upsert: true });
  return up1.error || up2.error ? null : { colourPath, monoPath };
}

async function serialOf(admin: SupabaseClient, businessId: string): Promise<string | null> {
  const { data } = await admin.from("serials").select("serial_cipher").eq("business_id", businessId).maybeSingle();
  return data?.serial_cipher ? decryptSerial(data.serial_cipher) : null;
}

const UNNAMED: Record<string, string> = { fr: "Mon commerce", ar: "محلي", en: "My business" };

export type Registered = { ok: true; serial: string; created: boolean } | Fail;

/* A shop's own login, for an owner who gave no phone or no password: never shown, never typed. */
async function shopOwnLogin(admin: SupabaseClient): Promise<{ ok: true; userId: string } | Fail> {
  const made = await admin.auth.admin.createUser({
    email: `shop-${randomUUID()}@${PHONE_DOMAIN}`,
    password: randomBytes(24).toString("base64url"),
    email_confirm: true,
  });
  return made.data?.user?.id && !made.error ? { ok: true, userId: made.data.user.id } : fail("not_saved", 502);
}

/** Diwan: the shop made from the app's first screen, or the shop he already has. */
export async function registerShop(admin: SupabaseClient, input: z.infer<typeof shopFromApp>): Promise<Registered> {
  const digits = input.account.phone.replace(/\D/g, "");
  const signsIn = digits.length > 0 && input.account.password.length > 0;
  /* Signing in to a shop he already has needs both, of course. */
  if (!input.account.create && !signsIn) return fail("invalid_request", 400);
  const who = signsIn
    ? await theAccount(admin, `${digits}@${PHONE_DOMAIN}`, { ...input.account, password: diwanPassword(input.account.password) }, 0)
    : await shopOwnLogin(admin);
  if (!who.ok) return who;

  const { data: existing } = await admin.from("businesses").select("id, pack").eq("owner_id", who.userId).limit(1).maybeSingle();
  if (existing) {
    if (existing.pack === MIZAN_PACK) return fail("other_product", 409);
    const serial = await serialOf(admin, existing.id);
    return serial ? { ok: true, serial, created: false } : fail("no_serial", 502);
  }
  if (!input.account.create) return fail("no_shop", 404);

  /* A name left empty: the Arabic one if he gave it, or his trade's, so his receipts still say something. */
  const business = {
    ...input.business,
    nameLatin: input.business.nameLatin || input.business.nameArabic || UNNAMED[input.language] || UNNAMED.fr,
    ...(input.business.phone?.trim() ? { phone: input.business.phone.trim() } : { phone: undefined }),
  };
  const made = await createShop(
    admin,
    who.userId,
    { pack: input.pack, language: input.language, business, answers: {}, staff: [], products: [] },
    { tester: false, logo: await keepLogo(admin, who.userId, input.logo) }
  );
  if (!made.ok) return made;
  await audit({ actorId: who.userId, subject: "business", subjectId: made.businessId, action: "shop_created_in_app", detail: { pack: input.pack } });
  return { ok: true, serial: made.serial, created: made.created };
}

/** Mizan: the company made from the app's first screen, or the company he already has. */
export async function registerCompany(admin: SupabaseClient, input: z.infer<typeof companyFromApp>): Promise<Registered> {
  const phone = mizanPhone(input.account.phone);
  const who = await theAccount(admin, loginForMizan(phone), input.account);
  if (!who.ok) return who;

  const { data: existing } = await admin.from("businesses").select("id, pack").eq("owner_id", who.userId).limit(1).maybeSingle();
  if (existing) {
    if (existing.pack !== MIZAN_PACK) return fail("other_product", 409);
    const serial = await serialOf(admin, existing.id);
    return serial ? { ok: true, serial, created: false } : fail("no_serial", 502);
  }
  /*
   * Someone invited to another company signs in from the app's "Mon compte"
   * (/api/mizan/sign-in), not here: an account with no company of its own
   * that only meant to sign in gets no company made for it.
   */
  if (!input.account.create) return fail("no_company", 404);

  const made = await createMizanCompany(admin, who.userId, { name: input.name, language: input.language }, phone);
  if (!made.ok) return fail(made.error, made.status);
  await audit({ actorId: who.userId, subject: "business", subjectId: made.businessId, action: "mizan_company_created_in_app", detail: {} });
  return { ok: true, serial: made.serial, created: made.created };
}
