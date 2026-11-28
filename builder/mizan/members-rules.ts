import { z } from "zod";
import { PHONE_DOMAIN } from "@/builder/ui/login-domain";

/*
 * The rules for a Mizan company's people, kept apart from the database so
 * they can be checked on their own (members-rules.test.ts).
 *
 * Everyone signs in with his own phone number and password. The owner is
 * the first administrateur; he invites the others and gives each a role.
 * There is always at least one administrateur, so a company can never be
 * left with nobody able to manage it.
 */

export const MIZAN_ROLES = ["admin", "comptable", "commercial", "caissier"] as const;
export type MizanRole = (typeof MIZAN_ROLES)[number];

export type Member = {
  id: string;
  business_id: string;
  user_id: string | null;
  phone: string;
  name: string;
  role: MizanRole;
  status: "active" | "removed";
};

/** The number as Mizan keeps it: digits only, what was typed, no country code added or taken off. */
export function mizanPhone(input: string): string {
  return String(input ?? "").replace(/\D/g, "");
}

export const isMizanPhone = (digits: string) => digits.length >= 8 && digits.length <= 15;

/** The login a Mizan account is made under. The same as the Mizan page's sign-up. */
export function loginForMizan(phone: string): string {
  return `${mizanPhone(phone)}.mizan@${PHONE_DOMAIN}`;
}

export const SHORTEST_PASSWORD = 8; // not-a-rule: the same floor as the Mizan page's sign-up

export const signInBody = z
  .object({
    /* His phone number, or, on one of the company's computers, his name as the company knows him. */
    phone: z.string().trim().min(1).max(60),
    password: z.string().min(1).max(200),
    /* First sign-in of someone invited: his password is set now. */
    create: z.boolean().optional(),
    deviceId: z.string().min(8).max(200),
    /* An activated computer signing someone in to its company. */
    businessId: z.string().uuid().optional(),
    deviceToken: z.string().min(20).max(200).optional(),
  })
  .strict();

const memberInput = z
  .object({
    id: z.string().uuid().optional(),
    name: z.string().trim().min(1).max(60).optional(),
    phone: z.string().trim().min(8).max(30).optional(),
    role: z.enum(MIZAN_ROLES).optional(),
    /* Set by the administrateur when he adds someone, or changed later: the person signs in with it. */
    password: z.string().min(SHORTEST_PASSWORD).max(200).optional(),
  })
  .strict();

export const membersBody = z
  .object({
    businessId: z.string().uuid(),
    deviceId: z.string().min(8).max(200),
    memberToken: z.string().min(20).max(200),
    action: z.enum(["list", "invite", "update", "remove"]),
    member: memberInput.optional(),
  })
  .strict();

export type MembersBody = z.infer<typeof membersBody>;

export type Decision<T> = { ok: true; value: T } | { ok: false; error: string; status: number };

const refuse = (error: string, status = 409): { ok: false; error: string; status: number } => ({ ok: false, error, status });

const activeAdmins = (members: Member[]) => members.filter((one) => one.status === "active" && one.role === "admin");

/*
 * What a change to the members becomes, decided from the members as they are
 * and who is asking. Returns the rows to write: one new or changed member.
 */
export function decideChange(
  actor: Member,
  members: Member[],
  action: "invite" | "update" | "remove",
  input: z.infer<typeof memberInput> | undefined
): Decision<Partial<Member> & { business_id: string }> {
  if (actor.status !== "active" || actor.role !== "admin") return refuse("not_admin", 403);
  if (!input) return refuse("invalid", 400);

  if (action === "invite") {
    const phone = mizanPhone(input.phone ?? "");
    if (!isMizanPhone(phone) || !input.name || !input.role) return refuse("invalid", 400);
    const already = members.find((one) => one.phone === phone);
    if (already?.status === "active") return refuse("already_member");
    /* Someone removed and invited again comes back with his account and the new role. */
    if (already) return { ok: true, value: { id: already.id, business_id: actor.business_id, name: input.name, role: input.role, status: "active" } };
    return { ok: true, value: { business_id: actor.business_id, phone, name: input.name, role: input.role, status: "active", user_id: null } };
  }

  const target = members.find((one) => one.id === input.id);
  if (!target) return refuse("unknown_member", 404);

  if (action === "remove") {
    if (target.role === "admin" && target.status === "active" && activeAdmins(members).length <= 1) return refuse("last_admin");
    return { ok: true, value: { id: target.id, business_id: actor.business_id, status: "removed" } };
  }

  const role = input.role ?? target.role;
  if (target.role === "admin" && role !== "admin" && activeAdmins(members).length <= 1) return refuse("last_admin");
  return { ok: true, value: { id: target.id, business_id: actor.business_id, name: input.name ?? target.name, role } };
}

/** What the app is told about a member: never his account's id. */
export function shown(member: Member) {
  return {
    id: member.id,
    name: member.name,
    phone: member.phone,
    role: member.role,
    active: member.status === "active",
    joined: member.user_id !== null,
  };
}

export function newMemberToken(): string {
  return Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString("base64url");
}
