import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { audit } from "@/builder/db/audit";
import { MIZAN_PACK } from "@/builder/payment/pricing";
import { decryptSerial, encryptSerial } from "@/builder/serial/cipher";
import { hashSerial, makeUniqueSerial } from "@/builder/serial/serial";

/*
 * A Mizan company, made from the Mizan page: the business, its numéro de
 * série and its free trial, the same three things a Diwan shop gets at step 4
 * (create-shop.ts), without a configuration, since Mizan sets itself up in
 * the software. Its pack is "mizan", which is what gives it Mizan's prices
 * (builder/payment/pricing.ts) and its own trial: a machine or a number that
 * tried a Diwan trade may still try Mizan once, the way trades already count.
 *
 * The trial licence has no dates yet. It starts when the software first
 * opens on a computer (/api/licence/activate), as for every shop.
 *
 * A Mizan account is its own login (loginForMizan), so an owner who also has
 * a Diwan shop keeps one business per account, which the account page, the
 * download token and the payment page all rely on.
 */

export const mizanCompany = z
  .object({
    name: z.string().trim().min(1).max(60),
    phone: z.string().trim().max(30).optional(),
    address: z.string().trim().max(120).optional(),
    language: z.enum(["fr", "ar", "en"]).default("fr"),
  })
  .strict();

export type MizanCompany = z.infer<typeof mizanCompany>;

export type MadeCompany =
  | { ok: true; businessId: string; serial: string; created: boolean }
  | { ok: false; error: "not_saved" | "no_serial" | "not_mizan"; status: number };

/*
 * The owner is the company's first member, an administrateur (0045). Kept
 * here so a company made before members existed gets him the next time he
 * comes back to the page.
 */
async function ownerMember(admin: SupabaseClient, businessId: string, ownerId: string, phone: string | null, name: string) {
  if (!phone) return;
  const { error } = await admin
    .from("mizan_members")
    .upsert({ business_id: businessId, user_id: ownerId, phone, name, role: "admin", status: "active" }, { onConflict: "business_id,phone", ignoreDuplicates: true });
  if (error) console.error("mizan: owner member not saved", error);
}

export async function createMizanCompany(
  admin: SupabaseClient,
  ownerId: string,
  data: MizanCompany,
  /* The digits his Mizan login was made from. */
  ownerPhone: string | null = null
): Promise<MadeCompany> {
  /* Pressing Create twice, or coming back later, finds the company he already has. */
  const { data: existing } = await admin.from("businesses").select("id, pack").eq("owner_id", ownerId).limit(1).maybeSingle();
  if (existing) {
    if (existing.pack !== MIZAN_PACK) return { ok: false, error: "not_mizan", status: 409 };
    const { data: already } = await admin.from("serials").select("serial_cipher").eq("business_id", existing.id).maybeSingle();
    const serial = already?.serial_cipher ? await decryptSerial(already.serial_cipher) : null;
    if (serial) {
      await admin
        .from("businesses")
        .update({ name_latin: data.name, receipt_phone: data.phone ?? null, receipt_address: data.address ?? null })
        .eq("id", existing.id);
      await ownerMember(admin, existing.id, ownerId, ownerPhone, data.name);
      return { ok: true, businessId: existing.id, serial, created: false };
    }
  }

  const { data: business, error: businessError } = await admin
    .from("businesses")
    .insert({
      owner_id: ownerId,
      /* Mizan has one price for everyone: no launch offer to fall on either side of. */
      launch_client: false,
      name_latin: data.name,
      pack: MIZAN_PACK,
      app_language: data.language,
      receipt_phone: data.phone ?? null,
      receipt_address: data.address ?? null,
    })
    .select("id")
    .single();
  if (businessError || !business) {
    console.error("mizan: company not saved", businessError);
    return { ok: false, error: "not_saved", status: 502 };
  }

  const serial = await makeUniqueSerial(async (candidate) => {
    const { data: clash } = await admin.from("serials").select("business_id").eq("serial_hash", await hashSerial(candidate)).maybeSingle();
    return Boolean(clash);
  });
  const { error: serialError } = await admin.from("serials").insert({
    business_id: business.id,
    serial_hash: await hashSerial(serial),
    serial_cipher: await encryptSerial(serial),
  });
  if (serialError) {
    console.error("mizan: serial not saved", serialError);
    await admin.from("businesses").delete().eq("id", business.id);
    return { ok: false, error: "no_serial", status: 502 };
  }

  await admin.from("licences").insert({
    business_id: business.id,
    plan: "trial",
    status: "trial",
    starts_at: null,
    ends_at: null,
    renewal_secret: crypto.randomUUID(),
  });
  await ownerMember(admin, business.id, ownerId, ownerPhone, data.name);
  await audit({ actorId: ownerId, subject: "business", subjectId: business.id, action: "mizan_company_created", detail: {} });
  return { ok: true, businessId: business.id, serial, created: true };
}
