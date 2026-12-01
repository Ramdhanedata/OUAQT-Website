import { NextResponse } from "next/server";
import { accountAttemptKey, attemptKeys, clearFailures, recordFailure, waitingFor } from "@/builder/config-code/server";
import { adminClient } from "@/builder/db/server";
import { signIn } from "@/builder/mizan/members";
import { isMizanPhone, mizanPhone, signInBody } from "@/builder/mizan/members-rules";
import { limitPerCaller } from "@/lib/rate-limit";

/*
 * Someone signing in to Mizan with his own phone number and password.
 *
 * On a computer that is not activated yet, the answer lists his companies
 * with their serials, so Mizan can activate and join one. On an activated
 * computer (businessId and its device token sent), it also says who he is
 * there, his role, and gives a token for what only he may do there. The
 * first sign-in of someone invited sets his password (create).
 *
 * Wrong passwords are counted in the database, per address and per phone
 * number, with the same growing waits as a wrong serial (config-code). The
 * memory limit below only slows one address on one server; the count per
 * number is what stops somebody guessing one accountant's password from
 * many addresses at once, since every guess reaches Supabase from this
 * server and its own per-address limit would never see them apart.
 */

const tooMany = limitPerCaller(10 * 60_000, 20); // not-a-rule: ten minutes, twenty attempts
const PURPOSE = "mizan_sign_in";

export async function POST(request: Request) {
  if (tooMany(request)) return NextResponse.json({ error: "slow_down" }, { status: 429 });
  const input = signInBody.safeParse(await request.json().catch(() => null));
  if (!input.success) return NextResponse.json({ error: "invalid_request" }, { status: 400 });

  const admin = adminClient();
  if (!admin) return NextResponse.json({ error: "no_database" }, { status: 503 });

  /* A name typed in place of a number is counted by the company and the name. */
  const digits = mizanPhone(input.data.phone);
  const account = isMizanPhone(digits)
    ? digits.slice(-8) // not-a-rule: a Mauritanian number is its last eight digits, as phoneKey
    : `${input.data.businessId ?? ""}:${input.data.phone.trim().toLocaleLowerCase()}`;
  const accountKey = await accountAttemptKey(PURPOSE, account);
  const keys = [...(await attemptKeys(request, null, PURPOSE)), accountKey];

  const wait = await waitingFor(admin, keys);
  if (wait > 0) {
    return NextResponse.json({ error: "slow_down", retryAfter: wait }, { status: 429, headers: { "retry-after": String(wait) } });
  }

  const answer = await signIn(admin, input.data);
  if (!answer.ok) {
    if (answer.error === "wrong_password") await recordFailure(admin, keys);
    return NextResponse.json({ error: answer.error }, { status: answer.status });
  }
  /* The right password lifts the wait on this number; the address keeps its count. */
  await clearFailures(admin, [accountKey]);
  const { ok: _ok, ...body } = answer;
  return NextResponse.json(body, { headers: { "cache-control": "no-store" } });
}
