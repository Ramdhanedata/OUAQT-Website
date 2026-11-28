import { NextResponse } from "next/server";
import { z } from "zod";
import { attemptKeys, clearFailures, describe, openByNumber, recordFailure, waitingFor } from "@/builder/config-code/server";
import { getPrivateSettings } from "@/builder/db/private-settings";
import { adminClient } from "@/builder/db/server";
import { getPublicSettings } from "@/builder/db/settings";
import { daysLeft, graceDaysLeft, statusOf, type LicencePlan } from "@/builder/licence/status";
import { payToFrom } from "@/builder/payment/apps";
import { licenceChoices, type Shop } from "@/builder/payment/pricing";
import { shopFrom } from "@/builder/payment/shop";

/*
 * Before paying with a numéro de série: which shop it is, where its licence
 * stands, and what there is to pay, worked out the same way as the account
 * page. Only what the payment screen shows goes back.
 */

const body = z.object({ number: z.string().max(400) }).strict();

export async function POST(request: Request) {
  const input = body.safeParse(await request.json().catch(() => null));
  if (!input.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const admin = adminClient();
  if (!admin) return NextResponse.json({ error: "no_database" }, { status: 503 });

  const keys = await attemptKeys(request, null, "pay");
  const wait = await waitingFor(admin, keys);
  if (wait > 0) return NextResponse.json({ error: "slow_down", wait }, { status: 429 });

  const found = await openByNumber(admin, input.data.number);
  if (found.kind === "unknown") {
    const next = await recordFailure(admin, keys);
    return NextResponse.json({ error: "unknown", wait: next }, { status: 404 });
  }
  await clearFailures(admin, keys);
  if (found.kind === "expired") return NextResponse.json({ error: "expired" }, { status: 410 });

  const [settings, secrets] = await Promise.all([getPublicSettings(), getPrivateSettings()]);
  const shown = describe(found);

  let licence = null;
  let pending = false;
  let launchClient = false;
  let shop: Shop | null = null;
  if (found.kind === "shop") {
    const [{ data: row }, { data: lastPayment }, { data: business }] = await Promise.all([
      admin.from("licences").select("plan, status, starts_at, ends_at, grace_days").eq("business_id", found.businessId).order("created_at", { ascending: false }).limit(1).maybeSingle(),
      admin.from("payments").select("status").eq("business_id", found.businessId).order("created_at", { ascending: false }).limit(1).maybeSingle(),
      admin.from("businesses").select("launch_client, pack").eq("id", found.businessId).single(),
    ]);
    launchClient = Boolean(business?.launch_client);
    shop = shopFrom(business?.pack, row?.plan);
    pending = lastPayment?.status === "pending_confirmation";
    if (row) {
      const shape = {
        plan: row.plan as LicencePlan,
        startsAt: row.starts_at ? new Date(row.starts_at) : null,
        endsAt: row.ends_at ? new Date(row.ends_at) : null,
        suspended: row.status === "suspended",
      };
      const now = new Date();
      /* A licence staff cancelled has no grace of its own (0031). */
      const rules = { renewalGraceDays: row.grace_days ?? settings?.renewal_grace_days ?? 0 };
      licence = {
        status: statusOf(shape, now, rules),
        endsAt: shape.endsAt ? shape.endsAt.toISOString() : null,
        daysLeft: daysLeft(shape, now),
        graceDaysLeft: graceDaysLeft(shape, now, rules),
      };
    }
  }

  return NextResponse.json(
    {
      serial: shown.serial,
      pack: shown.pack,
      nameLatin: shown.nameLatin,
      nameArabic: shown.nameArabic,
      licence,
      pending,
      prices: settings ? licenceChoices(settings, launchClient, shop) : [],
      payTo: secrets ? payToFrom(secrets) : [],
    },
    { headers: { "cache-control": "no-store" } }
  );
}
