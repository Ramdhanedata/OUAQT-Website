import { NextResponse } from "next/server";
import { adminClient } from "@/builder/db/server";
import { registerShop, shopFromApp } from "@/builder/licence/app-accounts";
import { serialSecretIsSet } from "@/builder/serial/cipher";
import { limitPerCaller } from "@/lib/rate-limit";

/*
 * Diwan's first start: the shop is made from the app (2026-11-30), with the
 * same details the website used to ask, and its serial comes back for the
 * app to activate with. An owner who already has a shop signs in instead.
 */

const tooMany = limitPerCaller(10 * 60_000, 10); // not-a-rule: ten minutes, ten attempts

export async function POST(request: Request) {
  if (tooMany(request)) return NextResponse.json({ error: "slow_down" }, { status: 429 });
  const input = shopFromApp.safeParse(await request.json().catch(() => null));
  if (!input.success) return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  const admin = adminClient();
  if (!admin) return NextResponse.json({ error: "no_database" }, { status: 503 });
  if (!serialSecretIsSet()) return NextResponse.json({ error: "no_serial_secret" }, { status: 503 });
  const answer = await registerShop(admin, input.data);
  if (!answer.ok) return NextResponse.json({ error: answer.error }, { status: answer.status });
  return NextResponse.json({ serial: answer.serial, created: answer.created }, { headers: { "cache-control": "no-store" } });
}
