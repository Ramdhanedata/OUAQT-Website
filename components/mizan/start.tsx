"use client";

import { useState } from "react";
import { browserClient } from "@/builder/db/client";
import { PHONE_DOMAIN } from "@/builder/ui/login-domain";
import type { MizanDownloads } from "@/lib/data/products";
import { MizanDownloadButtons, type DownloadsCopy } from "./downloads";

/*
 * Trying Mizan, the way Diwan is tried: a phone number and a password make
 * the company's account, the company's name makes its Mizan, and the
 * download that follows is marked for it, so the software opens by itself
 * on that computer the first time and the free trial starts then.
 *
 * A Mizan account is its own login, "<phone>.mizan@…", so an owner who also
 * runs a Diwan shop keeps the two apart (builder/mizan/company.ts). Someone
 * who already made his Mizan account signs in with the same two fields and
 * gets his serial and the download again.
 */

export type StartCopy = DownloadsCopy & {
  accountHeading: string;
  startIntro: string;
  companyName: string;
  phone: string;
  password: string;
  acceptTerms: string;
  termsLink: string;
  start: string;
  haveAccount: string;
  signIn: string;
  newAccount: string;
  errorPhone: string;
  errorPassword: string;
  errorName: string;
  errorTerms: string;
  errorTaken: string;
  errorSignIn: string;
  errorGeneric: string;
  readyHeading: string;
  readyIntro: string;
  serialLabel: string;
  serialNote: string;
  trialNote: string;
};

const SHORTEST_PASSWORD = 8; // not-a-rule: the same floor as Diwan's account

export function loginForMizan(phone: string): string {
  return `${phone.replace(/\D/g, "")}.mizan@${PHONE_DOMAIN}`;
}

function isPhone(input: string): boolean {
  const digits = input.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

export function MizanStart({ copy, files, termsHref, language }: { copy: StartCopy; files: MizanDownloads; termsHref: string; language: "fr" | "ar" | "en" }) {
  const [mode, setMode] = useState<"new" | "existing">("new");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [serial, setSerial] = useState<string | null>(null);

  async function submit() {
    if (!isPhone(phone)) return setError(copy.errorPhone);
    if (password.length < SHORTEST_PASSWORD) return setError(copy.errorPassword);
    if (mode === "new" && !name.trim()) return setError(copy.errorName);
    if (mode === "new" && !accepted) return setError(copy.errorTerms);
    setError(null);
    setBusy(true);
    try {
      const supabase = await browserClient();
      if (!supabase) return setError(copy.errorGeneric);
      const email = loginForMizan(phone);
      const signed =
        mode === "new" ? await supabase.auth.signUp({ email, password }) : await supabase.auth.signInWithPassword({ email, password });
      if (signed.error) {
        const message = signed.error.message.toLowerCase();
        const taken = message.includes("already") || message.includes("registered") || message.includes("in use") || signed.error.status === 422;
        return setError(mode === "new" ? (taken ? copy.errorTaken : copy.errorGeneric) : copy.errorSignIn);
      }
      const response = await fetch("/api/mizan/account", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: name.trim() || "Mizan", phone: phone.trim(), language }),
      });
      const answer = (await response.json().catch(() => null)) as { serial?: string } | null;
      if (!response.ok || !answer?.serial) return setError(copy.errorGeneric);
      setSerial(answer.serial);
    } finally {
      setBusy(false);
    }
  }

  /* The download marks this connection for the company, so the software opens by itself here (as Diwan's step 4). */
  function markDownload(platform: "windows" | "mac") {
    void fetch("/api/builder/activation-token", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ platform }),
      keepalive: true,
    }).catch(() => undefined);
  }

  if (serial) {
    return (
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">{copy.readyHeading}</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">{copy.readyIntro}</p>
        <MizanDownloadButtons files={files} copy={copy} onDownload={markDownload} />
        <div className="mt-6 rounded-xl border border-border px-4 py-3">
          <div className="text-xs uppercase tracking-wide text-muted-foreground">{copy.serialLabel}</div>
          <div className="mt-1 font-mono text-xl font-semibold tracking-widest text-foreground" dir="ltr">{serial}</div>
          <p className="mt-1 text-sm text-muted-foreground">{copy.serialNote}</p>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{copy.trialNote}</p>
      </div>
    );
  }

  const field = "mt-1.5 h-11 w-full rounded-xl border border-border bg-background px-3 text-foreground outline-none focus:border-foreground";
  return (
    <form onSubmit={(event) => (event.preventDefault(), void submit())}>
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">{copy.accountHeading}</h2>
      <p className="mt-3 leading-relaxed text-muted-foreground">{copy.startIntro}</p>
      <div className="mt-6 space-y-4">
        {mode === "new" ? (
          <label className="block text-sm font-medium text-foreground">
            {copy.companyName}
            <input className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="organization" />
          </label>
        ) : null}
        <label className="block text-sm font-medium text-foreground">
          {copy.phone}
          <input className={field} value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" dir="ltr" />
        </label>
        <label className="block text-sm font-medium text-foreground">
          {copy.password}
          <input className={field} type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "new" ? "new-password" : "current-password"} dir="ltr" />
        </label>
        {mode === "new" ? (
          <label className="flex items-start gap-3 text-sm text-muted-foreground">
            <input type="checkbox" className="mt-1 h-4 w-4" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} />
            <span>
              {copy.acceptTerms}{" "}
              <a href={termsHref} className="underline" target="_blank" rel="noopener noreferrer">
                {copy.termsLink}
              </a>
            </span>
          </label>
        ) : null}
      </div>
      {error ? <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}
      <button
        type="submit"
        disabled={busy}
        className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-foreground px-6 text-base font-medium text-background hover:opacity-90 disabled:opacity-50"
      >
        {mode === "new" ? copy.start : copy.signIn}
      </button>
      <button
        type="button"
        onClick={() => (setMode(mode === "new" ? "existing" : "new"), setError(null))}
        className="mt-3 w-full text-center text-sm text-muted-foreground underline"
      >
        {mode === "new" ? copy.haveAccount : copy.newAccount}
      </button>
    </form>
  );
}
