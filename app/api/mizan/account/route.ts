import { NextResponse } from "next/server";
import { adminClient, sessionClient } from "@/builder/db/server";
import { createMizanCompany, mizanCompany } from "@/builder/mizan/company";
import { serialSecretIsSet } from "@/builder/serial/cipher";
import { limitPerCaller } from "@/lib/rate-limit";

/*
 * The Mizan page's "Essayer gratuitement": the signed-in owner's company is
 * made (or found again) and its numéro de série comes back, for the page to
 * show beside the download. The account itself was made in the browser a
 * moment before, with his phone number and password, as at Diwan's step 4.
 */

const tooMany = limitPerCaller(10 * 60_000, 10); // not-a-rule: ten minutes, ten attempts

export async function POST(request: Request) {
  if (tooMany(request)) return NextResponse.json({ error: "slow_down" }, { status: 429 });
  const input = mizanCompany.safeParse(await request.json().catch(() => null));
  if (!input.success) return NextResponse.json({ error: "invalid" }, { status: 400 });

  const supabase = await sessionClient();
  const admin = adminClient();
  if (!supabase || !admin) return NextResponse.json({ error: "no_database" }, { status: 501 });

  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user || auth.user.is_anonymous) return NextResponse.json({ error: "not_signed_in" }, { status: 401 });
  if (!serialSecretIsSet()) return NextResponse.json({ error: "no_serial_secret" }, { status: 501 });

  const ownerPhone = auth.user.email?.match(/^(\d{8,15})\.mizan@/)?.[1] ?? null;
  const made = await createMizanCompany(admin, auth.user.id, input.data, ownerPhone);
  if (!made.ok) return NextResponse.json({ error: made.error }, { status: made.status });
  return NextResponse.json({ serial: made.serial, created: made.created }, { headers: { "cache-control": "no-store" } });
}
