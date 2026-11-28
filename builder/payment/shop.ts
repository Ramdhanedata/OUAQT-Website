import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import type { Shop } from "./pricing";

/*
 * What a business pays for, as the prices need to know it: its pack (a
 * Mizan company pays Mizan's prices) and whether this is its first payment
 * (a Mizan company's first payment carries the activation). A licence still
 * on its trial has never been paid for. Read in one place, so the payment
 * page, the filing of a payment, the reading again and the admin's
 * confirmation all ask the same question the same way.
 */
export async function shopOf(admin: SupabaseClient, businessId: string): Promise<Shop> {
  const [{ data: business }, { data: licence }] = await Promise.all([
    admin.from("businesses").select("pack").eq("id", businessId).maybeSingle(),
    admin.from("licences").select("plan").eq("business_id", businessId).order("created_at", { ascending: false }).limit(1).maybeSingle(),
  ]);
  return { pack: (business?.pack as string | undefined) ?? null, firstPayment: !licence || licence.plan === "trial" };
}

/* The same, from a pack and a licence plan the caller already holds. */
export function shopFrom(pack: string | null | undefined, licencePlan: string | null | undefined): Shop {
  return { pack: pack ?? null, firstPayment: !licencePlan || licencePlan === "trial" };
}
