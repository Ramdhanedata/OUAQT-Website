import { NextResponse } from "next/server";
import { z } from "zod";
import { audit } from "@/builder/db/audit";
import { getPrivateSettings } from "@/builder/db/private-settings";
import { adminClient } from "@/builder/db/server";
import { getPublicSettings } from "@/builder/db/settings";
import { hashToken, newDeviceToken } from "@/builder/licence/devices";
import { issueLicence } from "@/builder/licence/issue";
import { signingKeyIsSet } from "@/builder/licence/sign";
import { payHelpFor } from "@/builder/payment/pay-help";
import { shopFrom } from "@/builder/payment/shop";
import { previewTestShop } from "@/builder/licence/preview-test-shop";
import { serialFor, setupFor } from "@/builder/licence/setup";
import { MIZAN_PACK } from "@/builder/payment/pricing";
import { claimTrial, testerDevices, tradesOfShopRow } from "@/builder/licence/trial-claim";
import { isTesterDevice, sameTrade } from "@/builder/licence/trial";
import { holderOf, passOf, rememberInstall } from "@/builder/licence/tester-pass";
import { claimActivationToken, claimNearbyToken, forgetDownloadsOf, forgetPlace, placeOfRequest, releaseActivationToken } from "@/builder/licence/activation-token";
import { trialEnd } from "@/builder/licence/status";
import { appVersionField, cleanAppVersion, withAppVersion } from "@/builder/licence/app-version";
import { hashSerial, normaliseSerial } from "@/builder/serial/serial";
import { sameMachine, type MachineMark } from "@/app-ui/licence-file";
import { attemptKeys, openByNumber, recordFailure, shopFor, waitingFor } from "@/builder/config-code/server";
import { limitPerCaller } from "@/lib/rate-limit";

/*
 * A shop computer coming to life for the first time.
 *
 * The software asks, on its first start, whether it was downloaded from the
 * connection it stands on (see 0024), and failing that the owner types his
 * serial. The app sends the number it uses to identify itself, and it gets back a signed licence it can check on its own from then
 * on. Nothing else is accepted: the schema is strict, so a body carrying a
 * day's sales is refused before anything looks at it.
 *
 * The trial starts here and not at account creation, because an owner who
 * builds his software on Friday and installs it on Monday should not lose the
 * weekend.
 */

const body = z
  .object({
    /*
     * One of these three, never two: typed by the owner, carried by the
     * link, or "was I downloaded from here?", asked by the software itself.
     */
    serial: z.string().min(8).max(20).optional(),
    token: z.string().min(20).max(200).optional(),
    nearby: z.literal(true).optional(),
    deviceId: z.string().min(8).max(200),
    deviceName: z.string().trim().max(60).optional(),
    /* "phone": the software in a phone's browser, installed from /app. */
    platform: z.enum(["windows", "mac", "phone"]),
    /*
     * The machine, in three salted hashes the app computes from its
     * motherboard, its system disk and the operating system's machine id. We
     * never receive the values behind them, and there is no field here that
     * could carry one.
     */
    fingerprint: z
      .object({
        board: z.string().min(16).max(128).nullish(),
        disk: z.string().min(16).max(128).nullish(),
        machine: z.string().min(16).max(128).nullish(),
      })
      .strict()
      .optional(),
    /*
     * The shop this computer's database already belongs to, when it has one.
     * An id we issued, not the shop's data. With it, a serial for a different
     * shop is refused here, before a trial starts or a device is registered,
     * so a PC full of one shop's year can never be turned into another shop's
     * trial.
     */
    expectBusinessId: z.string().uuid().optional(),
    /* The software's own version number (0041), so the admin area sees who runs an old build. */
    appVersion: appVersionField,
    /*
     * Which software is asking: Diwan, the shop software (absent, as from
     * every build before Mizan), or Mizan, the accounting one. A serial for
     * one never opens the other, so a Mizan company cannot be started as a
     * shop and the other way round.
     */
    product: z.enum(["diwan", "mizan"]).optional(),
  })
  .strict()
  .refine((value) => [value.serial, value.token, value.nearby].filter(Boolean).length === 1, {
    message: "a serial, a token or nearby, and only one of them",
  });

/* A shop activates a few computers; a loop guessing serials sends thousands. */
const tooMany = limitPerCaller(10 * 60_000, 30); // not-a-rule: ten minutes, thirty attempts

export async function POST(request: Request) {
  if (tooMany(request)) return NextResponse.json({ error: "slow_down" }, { status: 429 });
  const input = body.safeParse(await request.json().catch(() => null));
  if (!input.success) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  if (!signingKeyIsSet()) {
    return NextResponse.json({ error: "no_signing_key" }, { status: 503 });
  }

  /* Trying the phone app on a preview deployment, with no serial and no database. Never in production. */
  const testShop = await previewTestShop(input.data);
  if (testShop) return NextResponse.json(testShop);

  const supabase = adminClient();
  if (!supabase) return NextResponse.json({ error: "no_database" }, { status: 503 });

  /*
   * Which shop this is, from whichever proof came. A token is taken here, and
   * given back in the finally below if this activation does not succeed.
   */
  let tokenId: string | null = null;
  let found: { business_id: string } | null = null;

  /*
   * "Was I opened from here?", from a computer after its download, or from
   * an iPhone's home-screen icon, whose storage is not Safari's and so may
   * not have the link's serial: the link, opened in Safari, left a mark on
   * this connection for it (2026-11-17, no serial to type).
   */
  const computer = input.data.platform === "phone" ? null : input.data.platform;
  if (input.data.nearby) {
    /*
     * Never a guess between strangers: one shop downloaded from this
     * connection for this system, or the serial. A shop this computer
     * already runs is no stranger, and steps aside for the one downloaded
     * after it (builder/licence/nearby.ts).
     */
    const secrets = await getPrivateSettings();
    const place = await placeOfRequest(request, computer ? "any" : "phone");
    if (!secrets || !place) return NextResponse.json({ error: "no_nearby" }, { status: 404 });
    const mark: MachineMark | null = input.data.fingerprint
      ? { board: input.data.fingerprint.board ?? null, disk: input.data.fingerprint.disk ?? null, machine: input.data.fingerprint.machine ?? null }
      : null;
    const parts = secrets.trial_fingerprint_parts_to_match;
    const claim = await claimNearbyToken(supabase, place, computer ?? "phone", input.data.deviceId, secrets.activation_nearby_hours, new Date(), {
      open: input.data.expectBusinessId ?? null,
      held: async (shops) => {
        const { data: theirs } = await supabase.from("devices").select("business_id, device_id, fingerprint").in("business_id", shops).eq("status", "active");
        return (theirs ?? [])
          .filter((one) => {
            if (one.device_id === input.data.deviceId) return true;
            const known = one.fingerprint as MachineMark | null;
            /* Only parts both report can match: two empty marks are not the same machine. */
            const shared = known && mark ? (["board", "disk", "machine"] as const).filter((part) => known[part] && mark[part]).length : 0;
            return shared > 0 && sameMachine(known as MachineMark, mark as MachineMark, parts);
          })
          .map((one) => one.business_id as string);
      },
      /*
       * OUAQT's own test devices download shop after shop: the last one built
       * is the one meant. So does a phone: its marks are only ever its own
       * links opened in its own browser, and the last one opened is the one
       * the owner has just come back from.
       */
      newestWins: async () => !computer || isTesterDevice({ deviceId: input.data.deviceId, fingerprint: mark }, await testerDevices(supabase), parts),
    });
    if (!claim.ok) {
      return NextResponse.json({ error: claim.reason === "ambiguous" ? "nearby_ambiguous" : "no_nearby" }, { status: claim.reason === "ambiguous" ? 409 : 404 });
    }
    tokenId = claim.id;
    found = { business_id: claim.businessId };
  } else if (input.data.token) {
    const claim = await claimActivationToken(supabase, input.data.token, input.data.deviceId);
    if (!claim.ok) return NextResponse.json({ error: "bad_token" }, { status: 403 });
    tokenId = claim.id;
    found = { business_id: claim.businessId };
  } else {
    /*
     * Wrong serials from one address make it wait longer each time, the
     * same counter the payment page and the code page use: guessing a
     * number is slower than anyone would bother with.
     */
    const keys = await attemptKeys(request, null, "activate");
    if ((await waitingFor(supabase, keys)) > 0) return NextResponse.json({ error: "slow_down" }, { status: 429 });
    const serial = normaliseSerial(input.data.serial ?? "");
    if (!serial) {
      await recordFailure(supabase, keys);
      return NextResponse.json({ error: "unknown_serial" }, { status: 404 });
    }

    const { data } = await supabase
      .from("serials")
      .select("business_id")
      .eq("serial_hash", await hashSerial(serial))
      .maybeSingle();
    found = data;

    /*
     * A number given on the phone whose shop is not made yet: typed straight
     * into the software, it makes the shop now, the same way the website's
     * download does. One number works everywhere.
     */
    if (!found) {
      const reserved = await openByNumber(supabase, serial);
      if (reserved.kind === "draft") {
        const shop = await shopFor(supabase, reserved, { tester: false });
        if (shop.ok) found = { business_id: shop.businessId };
      }
    }
  }

  if (!found) {
    if (input.data.serial) await recordFailure(supabase, await attemptKeys(request, null, "activate"));
    return NextResponse.json({ error: "unknown_serial" }, { status: 404 });
  }

  let succeeded = false;
  try {

  const [{ data: business }, settings, secrets] = await Promise.all([
    supabase
      .from("businesses")
      .select("id, owner_id, name_latin, name_arabic, pack, receipt_address, banned_at, launch_client")
      .eq("id", found.business_id)
      .maybeSingle(),
    getPublicSettings(),
    getPrivateSettings(),
  ]);

  if (!business || !settings || !secrets) {
    return NextResponse.json({ error: "not_available" }, { status: 503 });
  }

  /*
   * This computer runs another shop. Refused as before, but the app is told
   * which shop the proof is for, its name and trade, so it can ask the owner
   * whether to open that one instead: he just downloaded it, and a software
   * that keeps opening the old shop without a word is the one he did not ask
   * for. Whoever holds the proof may already activate this shop, so naming
   * it tells him nothing more than that would.
   */
  if (input.data.expectBusinessId && input.data.expectBusinessId !== business.id) {
    return NextResponse.json(
      {
        error: "different_business",
        shop: { id: business.id, name: business.name_latin, nameArabic: business.name_arabic ?? null, pack: business.pack },
      },
      { status: 409 }
    );
  }

  /*
   * Banned by staff (0031): the decision is about the person, not one serial.
   * The shop activates no computer, and a computer that ran a banned shop
   * starts no other shop. Its own computers keep their suspended licence.
   */
  if ((business.pack === MIZAN_PACK) !== (input.data.product === "mizan")) {
    return NextResponse.json(
      { error: "other_product", product: business.pack === MIZAN_PACK ? "mizan" : "diwan" },
      { status: 409 }
    );
  }

  if (business.banned_at) return NextResponse.json({ error: "banned" }, { status: 403 });
  /* A Mizan company's people each have a computer (0045): its own limit, apart from a shop's. */
  const maxDevices = business.pack === MIZAN_PACK ? settings.mizan_max_devices : settings.max_devices;
  const machine: MachineMark | null = input.data.fingerprint
    ? { board: input.data.fingerprint.board ?? null, disk: input.data.fingerprint.disk ?? null, machine: input.data.fingerprint.machine ?? null }
    : null;
  /*
   * One of OUAQT's own test devices (0040): Adel's Mac and iPhone, installing
   * shop after shop to try the software as it is built. A computer is known
   * by its marks; an iPhone by the pass its Safari was given from a QR code
   * in the admin area, which each shop added to its home screen inherits.
   * The rules below that guard a free thing (one trial per device and trade,
   * two devices per shop, a machine that ran a banned shop) do not apply to
   * it. A shop banned by staff stays banned.
   */
  const [testers, holder] = await Promise.all([testerDevices(supabase), holderOf(supabase, passOf(request))]);
  const parts = secrets.trial_fingerprint_parts_to_match;
  const tester = Boolean(holder) || isTesterDevice({ deviceId: input.data.deviceId, fingerprint: machine }, testers, parts);
  if (holder) await rememberInstall(supabase, holder, { deviceId: input.data.deviceId, fingerprint: machine });

  if (machine && !tester) {
    const { data: banned } = await supabase.from("businesses").select("id").not("banned_at", "is", null).limit(1000);
    const bannedIds = (banned ?? []).map((one) => one.id as string);
    if (bannedIds.length) {
      const { data: theirs } = await supabase.from("devices").select("fingerprint").in("business_id", bannedIds).limit(5000);
      const ran = (theirs ?? []).some(
        (one) => {
          /* Only parts both computers report can match: two empty marks are not the same machine. */
          const mark = one.fingerprint as MachineMark | null;
          const shared = mark ? (["board", "disk", "machine"] as const).filter((part) => mark[part] && machine[part]).length : 0;
          return shared > 0 && sameMachine(mark as MachineMark, machine, secrets.trial_fingerprint_parts_to_match);
        }
      );
      if (ran) return NextResponse.json({ error: "banned" }, { status: 403 });
    }
  }

  const { data: devices } = await supabase
    .from("devices")
    .select("id, device_id, role, status, fingerprint")
    .eq("business_id", business.id);

  const active = (devices ?? []).filter((device) => device.status === "active");
  const already = active.find((device) => device.device_id === input.data.deviceId);

  /*
   * The same computer activating again is not a second computer. A reinstall,
   * a crash, a licence file deleted by a cleanup tool: all of them look like
   * this, and none of them should cost an owner one of his two machines.
   */
  const token = newDeviceToken();
  const tokenHash = await hashToken(token);

  /*
   * A full shop is told so now, before anything is decided or written. Test
   * devices take no place: a phone reinstalled for a test comes back as a
   * new device each time, and must not push the shop's own out.
   */
  const counted = active.filter(
    (device) =>
      !isTesterDevice(
        { deviceId: device.device_id as string, fingerprint: (device.fingerprint as MachineMark | null) ?? null },
        testers,
        parts
      )
  );
  if (!already && !tester && counted.length >= maxDevices) {
    return NextResponse.json(
      { error: "device_limit", maxDevices },
      { status: 409 }
    );
  }

  const { data: licence } = await supabase
    .from("licences")
    .select("id, plan, status, starts_at, ends_at, updates_until, renewal_secret, grace_days")
    .eq("business_id", business.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  let current = licence;
  let startsTrial = false;

  /* The trial begins the first time a computer runs the software. */
  if (current && current.plan === "trial" && !current.starts_at) {
    const fingerprint = {
      board: input.data.fingerprint?.board ?? null,
      disk: input.data.fingerprint?.disk ?? null,
      machine: input.data.fingerprint?.machine ?? null,
    };

    /*
     * This exact computer under another shop of the same trade is the
     * plainest case of all, and it does not need a fingerprint to see. Under
     * a shop of another trade it is no reason at all: each trade has its own
     * free trial on a device.
     */
    const { data: elsewhere } = tester
      ? { data: [] }
      : await supabase
          .from("devices")
          .select("business_id, businesses(pack, trial_claims(packs))")
          .eq("device_id", input.data.deviceId)
          .neq("business_id", business.id)
          .limit(50);
    const seenElsewhere = (elsewhere ?? []).some((row) => sameTrade({ packs: tradesOfShopRow(row) }, { packs: [business.pack] }));

    const outcome = seenElsewhere
      ? ({ kind: "refused", decision: { allowed: false, because: "same_machine" } } as const)
      : await claimTrial(supabase, business, fingerprint, secrets, true, { tester });

    if (outcome.kind === "refused") {
      await audit({
        actorId: null,
        subject: "licence",
        subjectId: current.id,
        action: "trial_refused",
        detail: { deviceId: input.data.deviceId, because: outcome.decision.because },
      });

      /*
       * A refusal is a door, not a verdict. The app has no configuration yet,
       * so the number to call travels with the error: whoever this is, a
       * second-hand PC or a man on his brother's phone, there is a person at
       * the other end of it.
       */
      return NextResponse.json(
        {
          error: "trial_not_available",
          because: outcome.decision.because,
          supportWhatsapp: settings.support_whatsapp,
        },
        { status: 403 }
      );
    }

    startsTrial = true;
  }

  /*
   * Only now is the computer registered: after the trial has been allowed.
   * Registering it first meant a refused attempt still took one of the shop's
   * device slots, so an owner refused twice on a second-hand PC and then
   * granted a trial by hand was told his licence had no room left.
   */
  const here: MachineMark | null = input.data.fingerprint
    ? { board: input.data.fingerprint.board ?? null, disk: input.data.fingerprint.disk ?? null, machine: input.data.fingerprint.machine ?? null }
    : null;
  /* Only written when the app sent one: an old app leaves the column as it was. */
  const appVersion = cleanAppVersion(input.data.appVersion);

  if (already) {
    /*
     * The same device id from another computer: the shop's data folder was
     * moved, or copied. A move is allowed as often as a device release is
     * (device_releases_per_year), and is counted as one; the copy left
     * behind stops at its next check, since its licence now names this
     * computer. Past that, it is refused, and the owner talks to us.
     */
    const before = (already as { fingerprint?: MachineMark | null }).fingerprint ?? null;
    if (before && here && !sameMachine(before, here, secrets.trial_fingerprint_parts_to_match)) {
      const yearAgo = new Date(Date.now() - 365 * 86_400_000).toISOString(); // not-a-rule: a year
      const { count } = await supabase
        .from("device_releases")
        .select("id", { count: "exact", head: true })
        .eq("business_id", business.id)
        .gt("released_at", yearAgo);
      if ((count ?? 0) >= secrets.device_releases_per_year) {
        await audit({ actorId: null, subject: "device", subjectId: input.data.deviceId, action: "move_refused", detail: { businessId: business.id } });
        return NextResponse.json({ error: "moved_too_often", supportWhatsapp: settings.support_whatsapp }, { status: 409 });
      }
      await supabase.from("device_releases").insert({ business_id: business.id, device_id: input.data.deviceId, released_by: null });
      await audit({ actorId: null, subject: "device", subjectId: input.data.deviceId, action: "moved", detail: { businessId: business.id } });
    }
    await withAppVersion(appVersion, (version) =>
      supabase
        .from("devices")
        .update({ last_seen: new Date().toISOString(), token_hash: tokenHash, ...(here ? { fingerprint: here } : {}), ...version })
        .eq("id", already.id)
    );
  } else {
    const { error } = await withAppVersion(appVersion, (version) =>
      supabase.from("devices").insert({
        business_id: business.id,
        device_id: input.data.deviceId,
        name: input.data.deviceName ?? null,
        platform: input.data.platform,
        role: active.length === 0 ? "main" : "secondary",
        token_hash: tokenHash,
        ...(here ? { fingerprint: here } : {}),
        ...version,
      })
    );

    if (error) {
      return NextResponse.json({ error: "not_activated" }, { status: 502 });
    }
  }

  if (startsTrial && current) {
    const now = new Date();
    const starts = now.toISOString();
    /* Diwan and Mizan each have their own trial length (trial_days, mizan_trial_days), both 3 days since 2026-12-02 (0049). */
    const ends = trialEnd(now, business.pack === MIZAN_PACK ? settings.mizan_trial_days : settings.trial_days).toISOString();

    await supabase
      .from("licences")
      .update({ starts_at: starts, ends_at: ends })
      .eq("id", current.id);

    current = { ...current, starts_at: starts, ends_at: ends };

    await audit({
      actorId: null,
      subject: "licence",
      subjectId: current.id,
      action: "trial_started",
      detail: { deviceId: input.data.deviceId, ...(tester ? { testerDevice: true } : {}) },
    });
  }

  const { data: fresh } = await supabase
    .from("devices")
    .select("device_id, role, fingerprint")
    .eq("business_id", business.id)
    .eq("status", "active");

  const signed = await issueLicence({
    businessId: business.id,
    businessName: business.name_latin,
    licence: {
      plan: (current?.plan ?? "trial") as "trial" | "annual" | "perpetual" | "extra_device",
      status: current?.status ?? "trial",
      startsAt: current?.starts_at ?? null,
      endsAt: current?.ends_at ?? null,
      updatesUntil: current?.updates_until ?? null,
      renewalSecret: current?.renewal_secret ?? "",
    },
    devices: fresh ?? [],
    rules: {
      maxDevices,
      /* A licence staff cancelled carries no grace (0031): read-only at once. */
      renewalGraceDays: current?.grace_days ?? settings.renewal_grace_days,
      clockGraceDays: secrets.clock_grace_days,
      deviceReleasesPerYear: secrets.device_releases_per_year,
      machinePartsToMatch: secrets.trial_fingerprint_parts_to_match,
      trialSummaryDays: secrets.trial_summary_days,
    },
  });

  await audit({
    actorId: null,
    subject: "device",
    subjectId: input.data.deviceId,
    action: already ? "reactivated" : "activated",
    detail: { businessId: business.id, platform: input.data.platform },
  });

  /*
   * The configuration and the shop's own lists travel with the licence, so a
   * computer that is online for one call has everything it needs afterwards.
   */
  const setup = await setupFor(supabase, business.id);
  const serial = await serialFor(supabase, business.id);

  succeeded = true;
  return NextResponse.json({
    licence: signed,
    serial,
    deviceToken: token,
    configuration: setup.configuration,
    configurationVersion: setup.configurationVersion,
    products: setup.products,
    staff: setup.staff,
    logo: setup.logo,
    /* Where the app sends the owner who needs us: its "contact OUAQT" button. */
    supportWhatsapp: settings.support_whatsapp,
    /* Where to send the money and how much, for its end-of-licence window. */
    ...payHelpFor(settings, secrets, Boolean(business.launch_client), shopFrom(business.pack, current?.plan)),
  });
  } finally {
    /*
     * A refused or failed activation hands the token back, so the owner's
     * link still works for his next try. Only a success spends it.
     */
    if (tokenId && !succeeded) await releaseActivationToken(supabase, tokenId);
    if (tokenId && succeeded) await forgetPlace(supabase, tokenId);
    /* Opened by serial or link on the connection it was downloaded from: that download has done its work too. */
    if (succeeded && computer && found) {
      const place = await placeOfRequest(request);
      if (place) await forgetDownloadsOf(supabase, found.business_id, place, computer);
    }
  }
}
