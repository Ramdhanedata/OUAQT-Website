import type { SupabaseClient } from "@supabase/supabase-js";
import { getPublicSettings } from "@/builder/db/settings";
import { MIZAN_PACK } from "@/builder/payment/pricing";
import { groupOf, latestLicences, shopStatus, statusGroups, type LicenceRow, type StatusGroup } from "./overview-math";

/*
 * Mizan on its own: the companies that run it, what they paid, who works in
 * them and how often it is downloaded. Diwan's figures stay on the overview
 * and the statistics; this is the second product seen apart (Elboumby,
 * 2026-12-01).
 *
 * A Mizan company is a business whose pack is "mizan". Amounts are in the
 * smallest unit, as payments store them.
 */

const MANY = 5000; // not-a-rule: enough rows for every company for a long while
const DAY = 86_400_000;
const LATEST = 10; // not-a-rule: rows shown in each "latest" list

export type MizanCompany = { id: string; name: string; nameArabic: string | null; createdAt: string; status: StatusGroup | null; members: number };
export type MizanPayment = { id: string; businessId: string; businessName: string; plan: string; amount: number; status: string; createdAt: string };

export type MizanData = {
  figures: {
    companies: number;
    newWeek: number;
    newMonth: number;
    paying: number;
    revenueMonth: number;
    revenueTotal: number;
    pending: number;
    users: number;
    computers: number;
    downloads30: number;
    downloadsTotal: number;
  };
  statuses: Record<StatusGroup | "none", number>;
  roles: Record<string, number>;
  plans: Record<string, number>;
  latest: MizanCompany[];
  payments: MizanPayment[];
};

export async function loadMizan(supabase: SupabaseClient, now: Date): Promise<MizanData> {
  const settings = await getPublicSettings();
  const rules = { renewalGraceDays: settings?.renewal_grace_days ?? 0 };
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
  const since = (days: number) => new Date(now.getTime() - days * DAY).toISOString();

  const { data: companies } = await supabase
    .from("businesses")
    .select("id, name_latin, name_arabic, created_at")
    .eq("pack", MIZAN_PACK)
    .order("created_at", { ascending: false })
    .limit(MANY);
  const ids = (companies ?? []).map((one) => one.id as string);
  const names = new Map((companies ?? []).map((one) => [one.id as string, one.name_latin as string]));

  /* `.in` with nothing in it matches nothing on some versions: ask only when there is something to ask about. */
  const none = { data: [] as never[] };
  const [{ data: licenceRows }, { data: payments }, { data: members }, { count: computers }, { count: downloads30 }, { count: downloadsTotal }] = await Promise.all([
    ids.length
      ? supabase.from("licences").select("id, business_id, plan, status, starts_at, ends_at, created_at, grace_days, gift").in("business_id", ids).limit(MANY)
      : none,
    ids.length
      ? supabase.from("payments").select("id, business_id, plan, expected_amount, status, created_at").in("business_id", ids).order("created_at", { ascending: false }).limit(MANY)
      : none,
    ids.length ? supabase.from("mizan_members").select("business_id, role, status").in("business_id", ids).limit(MANY) : none,
    ids.length
      ? supabase.from("devices").select("device_id", { count: "exact", head: true }).in("business_id", ids).eq("status", "active")
      : Promise.resolve({ count: 0 }),
    supabase.from("site_events").select("id", { count: "exact", head: true }).eq("kind", "download").eq("pack", MIZAN_PACK).gte("created_at", since(30)),
    supabase.from("site_events").select("id", { count: "exact", head: true }).eq("kind", "download").eq("pack", MIZAN_PACK),
  ]);

  const licences = latestLicences((licenceRows ?? []) as LicenceRow[]);
  const groupFor = (id: string) => groupOf(shopStatus(licences.get(id), now, rules));

  const statuses = Object.fromEntries([...statusGroups, "none"].map((group) => [group, 0])) as Record<StatusGroup | "none", number>;
  for (const id of ids) statuses[groupFor(id) ?? "none"] += 1;

  const activeMembers = (members ?? []).filter((one) => one.status === "active");
  const roles: Record<string, number> = {};
  const membersOf = new Map<string, number>();
  for (const member of activeMembers) {
    roles[member.role as string] = (roles[member.role as string] ?? 0) + 1;
    membersOf.set(member.business_id as string, (membersOf.get(member.business_id as string) ?? 0) + 1);
  }

  const confirmed = (payments ?? []).filter((one) => one.status === "confirmed");
  const plans: Record<string, number> = {};
  for (const payment of confirmed) plans[payment.plan as string] = (plans[payment.plan as string] ?? 0) + 1;
  const sum = (rows: typeof confirmed) => rows.reduce((total, one) => total + Number(one.expected_amount), 0);

  return {
    figures: {
      companies: ids.length,
      newWeek: (companies ?? []).filter((one) => (one.created_at as string) >= since(7)).length,
      newMonth: (companies ?? []).filter((one) => (one.created_at as string) >= since(30)).length,
      paying: statuses.active + statuses.renewal_due,
      revenueMonth: sum(confirmed.filter((one) => (one.created_at as string) >= monthStart)),
      revenueTotal: sum(confirmed),
      pending: (payments ?? []).filter((one) => one.status === "submitted" || one.status === "pending_confirmation").length,
      users: activeMembers.length,
      computers: computers ?? 0,
      downloads30: downloads30 ?? 0,
      downloadsTotal: downloadsTotal ?? 0,
    },
    statuses,
    roles,
    plans,
    latest: (companies ?? []).slice(0, LATEST).map((one) => ({
      id: one.id as string,
      name: one.name_latin as string,
      nameArabic: (one.name_arabic as string | null) ?? null,
      createdAt: one.created_at as string,
      status: groupFor(one.id as string),
      members: membersOf.get(one.id as string) ?? 0,
    })),
    payments: (payments ?? []).slice(0, LATEST).map((one) => ({
      id: one.id as string,
      businessId: one.business_id as string,
      businessName: names.get(one.business_id as string) ?? "",
      plan: one.plan as string,
      amount: Number(one.expected_amount),
      status: one.status as string,
      createdAt: one.created_at as string,
    })),
  };
}
