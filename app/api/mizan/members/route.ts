import { NextResponse } from "next/server";
import { adminClient } from "@/builder/db/server";
import { members } from "@/builder/mizan/members";
import { membersBody } from "@/builder/mizan/members-rules";
import { limitPerCaller } from "@/lib/rate-limit";

/*
 * A Mizan company's people: listed for any member signed in on one of its
 * computers, invited, changed or removed by an administrateur. The answer is
 * always the whole list as it now stands.
 */

const tooMany = limitPerCaller(60_000, 60); // not-a-rule: a minute, sixty calls

export async function POST(request: Request) {
  if (tooMany(request)) return NextResponse.json({ error: "slow_down" }, { status: 429 });
  const input = membersBody.safeParse(await request.json().catch(() => null));
  if (!input.success) return NextResponse.json({ error: "invalid_request" }, { status: 400 });

  const admin = adminClient();
  if (!admin) return NextResponse.json({ error: "no_database" }, { status: 503 });

  const answer = await members(admin, input.data);
  if (!answer.ok) return NextResponse.json({ error: answer.error }, { status: answer.status });
  return NextResponse.json({ members: answer.members, ...(answer.passwordKept ? { passwordKept: true } : {}) }, { headers: { "cache-control": "no-store" } });
}
