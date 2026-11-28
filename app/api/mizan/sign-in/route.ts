import { NextResponse } from "next/server";
import { adminClient } from "@/builder/db/server";
import { signIn } from "@/builder/mizan/members";
import { signInBody } from "@/builder/mizan/members-rules";
import { limitPerCaller } from "@/lib/rate-limit";

/*
 * Someone signing in to Mizan with his own phone number and password.
 *
 * On a computer that is not activated yet, the answer lists his companies
 * with their serials, so Mizan can activate and join one. On an activated
 * computer (businessId and its device token sent), it also says who he is
 * there, his role, and gives a token for what only he may do there. The
 * first sign-in of someone invited sets his password (create).
 */

const tooMany = limitPerCaller(10 * 60_000, 20); // not-a-rule: ten minutes, twenty attempts

export async function POST(request: Request) {
  if (tooMany(request)) return NextResponse.json({ error: "slow_down" }, { status: 429 });
  const input = signInBody.safeParse(await request.json().catch(() => null));
  if (!input.success) return NextResponse.json({ error: "invalid_request" }, { status: 400 });

  const admin = adminClient();
  if (!admin) return NextResponse.json({ error: "no_database" }, { status: 503 });

  const answer = await signIn(admin, input.data);
  if (!answer.ok) return NextResponse.json({ error: answer.error }, { status: answer.status });
  const { ok: _ok, ...body } = answer;
  return NextResponse.json(body, { headers: { "cache-control": "no-store" } });
}
