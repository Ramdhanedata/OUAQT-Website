"use client";

import { useState } from "react";
import type { BuilderCopy } from "@/builder/copy";
import { browserClient } from "@/builder/db/client";
import { Button } from "./owner-button";
import { Container } from "@/components/ui/container";
import type { Locale } from "@/lib/i18n/config";
import { localisedHref } from "@/lib/i18n/routes";
import { OtherDevice } from "./other-device";
import type { LicenceStatus } from "@/builder/licence/status";
import type { PayTo } from "@/builder/payment/apps";
import type { Price } from "@/builder/payment/pricing";
import { fill } from "@/lib/utils";
import { Field, TextInput } from "./fields";
import { licenceLine, owes } from "./licence-line";
import { Pay, PaymentReceived, SendScreenshot, type Sent } from "./pay";
import { InstallHelp } from "./install-help";
import { PhoneApp } from "./phone-app";
import { loginFor, registerDownload } from "./step-account";
import { diwanPassword } from "./login-domain";

/*
 * Where an owner comes back to.
 *
 * Phone first, one column, in the order he cares about: his software and his
 * serial, then what he pays, then his computers, then what he has asked us
 * for. The parts that are not built yet say so in a sentence, rather than
 * showing an empty box he will wonder about.
 */

export type AccountState =
  | { kind: "signed_out" }
  | { kind: "no_business" }
  | {
      kind: "signed_in";
      businessName: string;
      pack: string;
      serial: string | null;
      requests: { text: string; status: string }[];
      installers: { windows: string | null; mac: string | null; macApple?: string | null };
      licence: {
        status: LicenceStatus;
        endsAt: string | null;
        daysLeft: number | null;
        graceDaysLeft: number | null;
      } | null;
      lastPaymentStatus: string | null;
      devices: {
        deviceId: string;
        name: string | null;
        role: "main" | "secondary";
        platform: "windows" | "mac" | "phone" | null;
        /** When it was first opened, to the minute: two phones added the same day still differ. */
        firstSeen: string;
        lastSeen: string;
        /** The version it last said it runs, or null for an app too old to say. */
        appVersion: string | null;
      }[];
      /* The lengths he may pay for, a month to a year, with their prices: the year first. */
      prices: Price[];
      payTo: PayTo[];
    };

export function AccountArea({
  copy,
  lang,
  state,
}: {
  copy: BuilderCopy;
  lang: Locale;
  state: AccountState;
}) {
  return (
    <section className="py-16 sm:py-20">
      <Container className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          {copy.myAccount.title}
        </h1>

        <div className="mt-10">
          {state.kind === "signed_out" ? (
            <>
              <SignIn copy={copy} />
              {/* Paying needs no account: the software's own "Payer" opens the page on his shop. */}
              <div className="mt-10 border-t border-border pt-6">
                <a
                  href={localisedHref(lang, "pay")}
                  className="inline-flex min-h-[48px] items-center text-base text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground"
                >
                  {copy.payBySerial.link}
                </a>
              </div>
            </>
          ) : state.kind === "no_business" ? (
            <div className="space-y-6">
              <p className="text-base leading-relaxed text-muted-foreground">
                {copy.myAccount.noBusiness}
              </p>
              <a
                href={localisedHref(lang, "builder")}
                className="inline-flex min-h-[48px] items-center rounded-full bg-foreground px-5 text-base font-medium text-background"
              >
                {copy.myAccount.start}
              </a>
            </div>
          ) : (
            <SignedIn copy={copy} lang={lang} state={state} />
          )}
        </div>
      </Container>
    </section>
  );
}

function SignIn({ copy }: { copy: BuilderCopy }) {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  async function open() {
    /* Any number and any password since 2026-12-01: Diwan no longer asks for eight digits or eight characters. */
    if (phone.replace(/\D/g, "") === "" || password === "") return setError(true);
    setBusy(true);
    setError(false);

    const supabase = await browserClient();
    if (!supabase) {
      setBusy(false);
      return setError(true);
    }

    const { error: failed } = await supabase.auth.signInWithPassword({
      email: loginFor(phone),
      password: diwanPassword(password),
    });

    if (failed) {
      setBusy(false);
      return setError(true);
    }
    // The page reads the session on the server, so it has to be asked again.
    window.location.reload();
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-foreground">
        {copy.myAccount.signInHeading}
      </h2>

      <Field label={copy.account.phone}>
        <TextInput dir="ltr" inputMode="tel" autoComplete="tel" value={phone} onChange={setPhone} />
      </Field>

      <Field label={copy.account.password}>
        <input
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="min-h-[48px] w-full rounded-lg border border-border bg-background px-4 text-base text-foreground outline-none focus:border-foreground"
        />
      </Field>

      {error ? (
        <p className="text-base text-destructive">{copy.myAccount.signInError}</p>
      ) : null}

      <Button type="button" variant="accent" onClick={() => void open()} disabled={busy}>
        {copy.myAccount.signIn}
      </Button>
    </div>
  );
}

function SignedIn({
  copy,
  lang,
  state,
}: {
  copy: BuilderCopy;
  lang: Locale;
  state: Extract<AccountState, { kind: "signed_in" }>;
}) {

  return (
    <div className="space-y-12">
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">
          {copy.myAccount.mySoftware}
        </h2>
        <p className="text-base text-foreground">{state.businessName}</p>

        <div className="flex flex-wrap gap-3">
          {state.installers.windows ? (
            <a
              href={state.installers.windows}
              onClick={() => registerDownload("windows")}
              className="inline-flex min-h-[48px] items-center rounded-lg border border-border px-5 text-base text-foreground"
            >
              {copy.serial.windows}
            </a>
          ) : null}
          {state.installers.macApple ? (
            <a
              href={state.installers.macApple}
              onClick={() => registerDownload("mac")}
              className="inline-flex min-h-[48px] items-center rounded-lg border border-border px-5 text-base text-foreground"
            >
              {copy.serial.macApple}
            </a>
          ) : null}
          {state.installers.mac ? (
            <a
              href={state.installers.mac}
              onClick={() => registerDownload("mac")}
              className="inline-flex min-h-[48px] items-center rounded-lg border border-border px-5 text-base text-foreground"
            >
              {state.installers.macApple ? copy.serial.macIntel : copy.serial.mac}
            </a>
          ) : null}
          <a
            href={localisedHref(lang, "builder")}
            className="inline-flex min-h-[48px] items-center rounded-lg border border-border px-5 text-base text-foreground"
          >
            {copy.myAccount.edit}
          </a>
        </div>
        {state.installers.windows || state.installers.mac ? <InstallHelp copy={copy} first="windows" /> : null}
      </section>

      {state.serial ? <PhoneApp copy={copy} serial={state.serial} /> : null}
      {state.serial ? <OtherDevice copy={copy} serial={state.serial} language={lang} /> : null}

      <Subscription copy={copy} lang={lang} state={state} />
      <MyDevices copy={copy} lang={lang} devices={state.devices} />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">
          {copy.myAccount.myRequests}
        </h2>
        {state.requests.length === 0 ? (
          <p className="text-base text-muted-foreground">
            {copy.myAccount.noRequests}
          </p>
        ) : (
          <ul className="divide-y divide-border">
            {state.requests.map((request, index) => (
              <li key={index} className="py-3 text-base leading-relaxed text-foreground">
                {request.text}
              </li>
            ))}
          </ul>
        )}
      </section>

      <SignOut copy={copy} />
    </div>
  );
}

function Subscription({
  copy,
  lang,
  state,
}: {
  copy: BuilderCopy;
  lang: Locale;
  state: Extract<AccountState, { kind: "signed_in" }>;
}) {
  /* Sent from this page just now, with what was read off the screenshot. */
  const [sent, setSent] = useState<Sent | null>(null);
  const licence = state.licence;

  const where = () => licenceLine(copy, lang, licence);

  const waiting =
    sent || state.lastPaymentStatus === "pending_confirmation";
  const due = owes(licence);

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold text-foreground">
        {copy.myAccount.mySubscription}
      </h2>
      <p className="text-base leading-relaxed text-foreground">{where()}</p>

      {waiting ? (
        <PaymentReceived
          copy={copy}
          language={lang}
          read={sent?.read ?? null}
          confirmed={sent?.confirmed ?? false}
          plan={sent?.plan ?? null}
          endsAt={sent?.endsAt ?? null}
          refundDue={sent?.refundDue ?? 0}
          serial={state.serial}
        />
      ) : due && state.prices.length > 0 ? (
        /*
         * The same as the page the software's code opens: the screenshot, and
         * the amount on it says how long, a month to a year, the rest refunded. One
         * rule wherever he pays (2026-10-03). Choosing the plan and the app is
         * left for an account whose serial cannot be read.
         */
        state.serial ? (
          <SendScreenshot copy={copy} language={lang} serial={state.serial} prices={state.prices} payTo={state.payTo} onSent={setSent} />
        ) : (
          <Pay
            copy={copy}
            language={lang}
            prices={state.prices}
            payTo={state.payTo}
            onSent={(read, confirmed) => setSent({ read, confirmed })}
          />
        )
      ) : null}
    </section>
  );
}

export function MyDevices({
  copy,
  lang,
  devices,
}: {
  copy: BuilderCopy;
  lang: Locale;
  devices: Extract<AccountState, { kind: "signed_in" }>["devices"];
}) {
  const [asking, setAsking] = useState<string | null>(null);
  const [done, setDone] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  async function release(deviceId: string) {
    setBusy(true);
    const response = await fetch("/api/builder/device", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ deviceId }),
    });
    const body = await response.json().catch(() => null);
    setBusy(false);
    setAsking(null);

    setDone((all) => ({
      ...all,
      [deviceId]: response.ok
        ? (copy.devices.released as string)
        : body?.error === "too_many_releases"
          ? (copy.devices.tooMany as string)
          : (copy.devices.failed as string),
    }));
  }

  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold text-foreground">
        {copy.myAccount.myDevices}
      </h2>

      {devices.length === 0 ? (
        <p className="text-base leading-relaxed text-muted-foreground">
          {copy.devices.none}
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {devices.map((device) => (
            <li key={device.deviceId} className="space-y-2 py-3">
              <p className="text-base text-foreground">
                {device.name ??
                  (device.platform
                    ? copy.devices.kinds[device.platform]
                    : device.role === "main"
                      ? copy.devices.main
                      : copy.devices.secondary)}
                {device.appVersion ? (
                  <span className="text-muted-foreground">
                    {" "}
                    · {fill(copy.devices.version as string, { version: device.appVersion.replace(/-phone$/, "") })}
                  </span>
                ) : null}
              </p>
              <p className="text-sm text-muted-foreground">
                {fill(copy.devices.added as string, { when: whenOf(device.firstSeen, lang) })}
                {" · "}
                {fill(copy.devices.lastSeen as string, { date: whenOf(device.lastSeen, lang) })}
              </p>

              {done[device.deviceId] ? (
                <p className="text-base leading-relaxed text-muted-foreground">
                  {done[device.deviceId]}
                </p>
              ) : asking === device.deviceId ? (
                /* Rule 9: anything that takes something away asks first. */
                <div className="space-y-2">
                  <p className="text-base leading-relaxed text-foreground">
                    {copy.devices.confirm}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button
                      type="button"
                      variant="accent"
                      disabled={busy}
                      onClick={() => void release(device.deviceId)}
                    >
                      {busy ? copy.devices.releasing : copy.devices.release}
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setAsking(null)}>
                      {copy.devices.cancel}
                    </Button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setAsking(device.deviceId)}
                  className="min-h-[48px] text-base text-muted-foreground underline decoration-border underline-offset-4"
                >
                  {copy.devices.release}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function SignOut({ copy }: { copy: BuilderCopy }) {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={async () => {
        const supabase = await browserClient();
        await supabase?.auth.signOut();
        window.location.reload();
      }}
    >
      {copy.myAccount.signOut}
    </Button>
  );
}

/*
 * A day and a time to the minute, in the owner's language: "18/11/2026 08:41".
 * In Nouakchott's time, so the server and the browser draw the same thing.
 */
const SHOP_TIME_ZONE = "Africa/Nouakchott"; // not-a-rule: where OUAQT's shops are
function whenOf(at: string, lang: Locale): string {
  const date = new Date(at);
  return `${date.toLocaleDateString(lang, { timeZone: SHOP_TIME_ZONE })} ${date.toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit", timeZone: SHOP_TIME_ZONE })}`;
}
