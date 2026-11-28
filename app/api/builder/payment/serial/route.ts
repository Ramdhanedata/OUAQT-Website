import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";
import { isTester, TESTER_COOKIE } from "@/builder/admin/tester";
import { attemptKeys, openByNumber, recordFailure, shopFor, waitingFor } from "@/builder/config-code/server";
import { adminClient } from "@/builder/db/server";
import { PAYMENT_APPS } from "@/builder/payment/apps";
import { filePayment } from "@/builder/payment/file";
import { shopOf } from "@/builder/payment/shop";
import { LICENCE_PLANS } from "@/builder/payment/pricing";
import { limitPerCaller } from "@/lib/rate-limit";

/*
 * Paying with nothing but the numéro de série.
 *
 * An owner who built his software from the phone never made an account and
 * never will, so this asks for none: the number says which shop, and the
 * screenshot of the transfer comes with it. He chooses nothing else. The
 * amount on the screenshot says how long he paid for: a month, two, three,
 * six or a year (the longest it covers; anything beyond its price is owed back to him),
 * and the number it went to says which app (2026-10-03); a page that still
 * sends a plan and an app is taken at its word. When every check passes the
 * licence opens at once (see file.ts); otherwise a person decides.
 *
 * The screenshot is put in the payments bucket by the server, under the
 * shop's own folder, since there is no session for the browser to upload
 * with. A wrong number counts towards the same slow-down as the code box.
 */

const MAX_BYTES = 2_000_000; // not-a-rule: a prepared screenshot is well under this

/* Reading the screenshot can take a while, and he is on the page waiting. */
export const maxDuration = 30; // not-a-rule: seconds a request may run

const fields = z.object({
  number: z.string().max(400),
  plan: z.enum([...LICENCE_PLANS, "perpetual"]).optional(),
  app: z.enum(PAYMENT_APPS).optional(),
  /* The length shown picked on the page: only for when the amount cannot be read (Adel, 2026-11-24). */
  picked: z.enum(LICENCE_PLANS).optional(),
});

/* Every screenshot is read by the AI, whose day is counted: a loop would spend it for everyone. */
const tooMany = limitPerCaller(10 * 60_000, 12); // not-a-rule: ten minutes, twelve screenshots

/* A JPEG starts FF D8 FF whatever the browser says it is. */
function looksLikeJpeg(bytes: ArrayBuffer): boolean {
  const head = new Uint8Array(bytes, 0, Math.min(3, bytes.byteLength));
  return head.length === 3 && head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
}

export async function POST(request: Request) {
  if (tooMany(request)) return NextResponse.json({ error: "slow_down" }, { status: 429 });
  const form = await request.formData().catch(() => null);
  if (!form) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const input = fields.safeParse({
    number: form.get("number"),
    plan: form.get("plan") ?? undefined,
    app: form.get("app") ?? undefined,
    picked: form.get("picked") ?? undefined,
  });
  const image = form.get("image");
  if (!input.success || !(image instanceof Blob)) return NextResponse.json({ error: "invalid" }, { status: 400 });
  if (image.size === 0 || image.size > MAX_BYTES || image.type !== "image/jpeg") {
    return NextResponse.json({ error: "bad_image" }, { status: 400 });
  }
  const bytes = await image.arrayBuffer();
  if (!looksLikeJpeg(bytes)) return NextResponse.json({ error: "bad_image" }, { status: 400 });

  const admin = adminClient();
  if (!admin) return NextResponse.json({ error: "no_database" }, { status: 503 });

  const keys = await attemptKeys(request, null, "pay");
  const wait = await waitingFor(admin, keys);
  if (wait > 0) return NextResponse.json({ error: "slow_down", wait }, { status: 429 });

  const found = await openByNumber(admin, input.data.number);
  if (found.kind === "unknown") {
    await recordFailure(admin, keys);
    return NextResponse.json({ error: "unknown" }, { status: 404 });
  }
  if (found.kind === "expired") return NextResponse.json({ error: "expired" }, { status: 410 });

  /* Paying before the first download is allowed: the shop is made now. */
  const shop = await shopFor(admin, found, { tester: isTester((await cookies()).get(TESTER_COOKIE)?.value) });
  if (!shop.ok) return NextResponse.json({ error: shop.error }, { status: shop.status });

  const { data: business } = await admin.from("businesses").select("id, launch_client").eq("id", shop.businessId).single();
  if (!business) return NextResponse.json({ error: "no_business" }, { status: 404 });

  const path = `serial/${business.id}/${crypto.randomUUID()}.jpg`;
  const upload = await admin.storage.from("payments").upload(path, bytes, { contentType: "image/jpeg" });
  if (upload.error) return NextResponse.json({ error: "not_saved" }, { status: 502 });

  const filed = await filePayment(admin, {
    businessId: business.id,
    launchClient: business.launch_client,
    shop: await shopOf(admin, business.id),
    plan: input.data.plan ?? null,
    picked: input.data.picked ?? null,
    path,
    bytes,
    app: input.data.app ?? null,
    actorId: null,
  });
  if (!filed.ok) return NextResponse.json({ error: filed.error }, { status: filed.status });

  return NextResponse.json({
    decision: filed.decision,
    failures: filed.failures,
    expected: filed.expected,
    read: filed.read,
    /* What it paid for, and until when, for the page to say so. */
    plan: filed.plan,
    endsAt: filed.endsAt,
    /* Sent beyond the price of what it bought: the page tells him to ask for it back. */
    refundDue: filed.refundDue,
  });
}
