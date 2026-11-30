import { NextResponse } from "next/server";
import { z } from "zod";
import { packs } from "@/app-ui/packs";
import { adminClient } from "@/builder/db/server";
import { placeOfRequest } from "@/builder/licence/activation-token";
import { lastDownload, noteDownload } from "@/builder/licence/download-intent";
import { limitPerCaller } from "@/lib/rate-limit";

/*
 * POST: the website notes which trade was just downloaded from this
 * connection. GET: Diwan, on first start, asks which trade that was, to open
 * its account screen on it. Neither carries anything about the person.
 */

const tooMany = limitPerCaller(60_000, 30); // not-a-rule: a minute, thirty calls
const note = z.object({ pack: z.enum(packs), platform: z.enum(["windows", "mac"]).nullable().optional() }).strict();

export async function POST(request: Request) {
  if (tooMany(request)) return NextResponse.json({ error: "slow_down" }, { status: 429 });
  const input = note.safeParse(await request.json().catch(() => null));
  if (!input.success) return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  const admin = adminClient();
  const place = await placeOfRequest(request);
  if (!admin || !place) return NextResponse.json({ ok: false }, { status: 202 });
  await noteDownload(admin, place, input.data.pack, input.data.platform ?? null);
  return NextResponse.json({ ok: true });
}

export async function GET(request: Request) {
  if (tooMany(request)) return NextResponse.json({ error: "slow_down" }, { status: 429 });
  const admin = adminClient();
  const place = await placeOfRequest(request);
  const platform = new URL(request.url).searchParams.get("platform");
  const pack = admin && place ? await lastDownload(admin, place, platform === "windows" || platform === "mac" ? platform : null) : null;
  return NextResponse.json({ pack }, { headers: { "cache-control": "no-store" } });
}
