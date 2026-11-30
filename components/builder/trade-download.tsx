"use client";

import { useEffect, useState } from "react";
import { packs as allPacks, type Pack } from "@/app-ui/packs";
import type { BuilderCopy } from "@/builder/copy";
import type { Installers } from "@/builder/db/settings";
import { machineOf } from "@/builder/ui/machine";
import { MizanDownloadButtons, type DownloadsCopy } from "@/components/mizan/downloads";
import { packIcons } from "@/components/packs/pack-icons";
import type { Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

/*
 * Diwan's download page (2026-11-30). The owner says what his business is,
 * and the download for that trade is right there: the shop's details, the
 * phone and the password are asked by Diwan itself, on first start.
 *
 * As the download starts, the website notes the trade against the
 * connection (/api/builder/download-intent, nothing personal), so Diwan
 * opens its first screen on the trade chosen here. On a phone, the phone app
 * opens instead, with the trade in its address.
 */

const WORDS = {
  fr: {
    title: "Téléchargez Diwan pour votre commerce",
    intro: "Choisissez votre activité : le logiciel qui lui correspond se télécharge tout de suite. Vous créez votre compte dans Diwan, au premier lancement.",
    ready: "Diwan pour",
    afterTitle: "Ensuite",
    after: [
      "Installez Diwan et ouvrez-le.",
      "Créez votre compte : le nom de votre commerce, votre téléphone, un mot de passe, et votre logo si vous voulez.",
      "L'essai gratuit de {days} jours commence. À la fin, Diwan vous montre comment payer par Bankily ou une autre application.",
    ],
    phone: "Ouvrir Diwan sur ce téléphone",
    phoneHint: "Diwan marche aussi sur téléphone. Il s'ouvre dans votre navigateur et vous y créez votre compte.",
    otherWhatsapp: "Écrivez-nous sur WhatsApp",
    change: "Changer d'activité",
    soonWhatsapp: "Ce métier arrive bientôt. Écrivez-nous sur WhatsApp et nous vous préviendrons.",
  },
  ar: {
    title: "تنزيل ديوان لمحلّك",
    intro: "اختر نشاطك: يُنزَّل البرنامج المناسب له فورا. تنشئ حسابك داخل ديوان عند أول تشغيل.",
    ready: "ديوان لـ",
    afterTitle: "بعد ذلك",
    after: [
      "ثبّت ديوان وافتحه.",
      "أنشئ حسابك: اسم محلّك ورقم هاتفك وكلمة مرور، وشعارك إن أردت.",
      "يبدأ التجريب المجاني لمدة {days} يوما. عند نهايته يريك ديوان كيف تدفع عبر بنكيلي أو تطبيق آخر.",
    ],
    phone: "افتح ديوان على هذا الهاتف",
    phoneHint: "يعمل ديوان أيضا على الهاتف. يفتح في متصفحك وتنشئ حسابك فيه.",
    otherWhatsapp: "راسلنا على واتساب",
    change: "تغيير النشاط",
    soonWhatsapp: "هذا النشاط قادم قريبا. راسلنا على واتساب وسنخبرك.",
  },
  en: {
    title: "Download Diwan for your business",
    intro: "Choose your trade: the software made for it downloads straight away. You create your account in Diwan, the first time it opens.",
    ready: "Diwan for",
    afterTitle: "Next",
    after: [
      "Install Diwan and open it.",
      "Create your account: your business's name, your phone, a password, and your logo if you like.",
      "The {days}-day free trial starts. When it ends, Diwan shows you how to pay by Bankily or another app.",
    ],
    phone: "Open Diwan on this phone",
    phoneHint: "Diwan works on a phone too. It opens in your browser and you create your account there.",
    otherWhatsapp: "Write to us on WhatsApp",
    change: "Change trade",
    soonWhatsapp: "This trade is coming soon. Write to us on WhatsApp and we will let you know.",
  },
} as const;

export function TradeDownload({
  lang,
  copy,
  downloads,
  enabledPacks,
  startPack,
  installers,
  trialDays,
  whatsapp,
}: {
  lang: Locale;
  copy: BuilderCopy;
  downloads: DownloadsCopy;
  enabledPacks: Pack[];
  startPack: Pack | null;
  installers: Record<Pack, Installers>;
  trialDays: number;
  whatsapp: string;
}) {
  const w = WORDS[lang];
  const [pack, setPack] = useState<Pack | null>(startPack);
  const [onPhone, setOnPhone] = useState(false);
  useEffect(() => setOnPhone(machineOf() === "phone"), []);

  const note = (platform: "windows" | "mac" | null) => {
    if (!pack) return;
    void fetch("/api/builder/download-intent", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ pack, platform }),
      keepalive: true,
    }).catch(() => undefined);
  };

  if (!pack) {
    return (
      <section>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{w.title}</h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{w.intro}</p>
        <h2 className="mt-10 text-xl font-semibold text-foreground">{copy.packs.heading}</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {allPacks.map((one) => {
            const open = enabledPacks.includes(one);
            const Icon = packIcons[one];
            return (
              <button
                key={one}
                type="button"
                onClick={() => (open ? setPack(one) : window.open(`${whatsapp}?text=${encodeURIComponent(copy.packs[one])}`, "_blank"))}
                className={cn(
                  "flex min-h-[72px] flex-col items-start gap-2 rounded-xl border p-3 text-start text-base leading-snug transition-colors sm:flex-row sm:items-center sm:gap-3",
                  "border-border hover:border-foreground/40"
                )}
              >
                <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span className="min-w-0">
                  <span className="block">{copy.packs[one]}</span>
                  {open ? null : <span className="block text-sm text-muted-foreground">{copy.packs.soon}</span>}
                </span>
              </button>
            );
          })}
        </div>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-[48px] items-center text-base text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground">
          {copy.packs.other} · {w.otherWhatsapp}
        </a>
      </section>
    );
  }

  const files = installers[pack];
  const Icon = packIcons[pack];
  const anyFile = Boolean(files.windows || files.mac || files.macApple);
  return (
    <section>
      <div className="flex flex-wrap items-center gap-4">
        <span aria-hidden className="flex h-12 w-12 items-center justify-center rounded-xl bg-foreground text-background">
          <Icon className="h-6 w-6" strokeWidth={1.75} />
        </span>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          {w.ready} {copy.packs[pack]}
        </h1>
        <button type="button" onClick={() => setPack(null)} className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">
          {w.change}
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-border bg-surface p-6 shadow-card sm:p-8">
          {onPhone ? (
            <>
              <p className="leading-relaxed text-muted-foreground">{w.phoneHint}</p>
              <a
                href={`/app#pack=${encodeURIComponent(pack)}&lang=${lang}`}
                onClick={() => note(null)}
                className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-foreground px-6 text-base font-semibold text-background"
              >
                {w.phone}
              </a>
            </>
          ) : anyFile ? (
            <MizanDownloadButtons
              files={{ windows: files.windows, macApple: files.macApple, macIntel: files.mac }}
              copy={downloads}
              onDownload={(platform) => note(platform)}
            />
          ) : (
            <p className="leading-relaxed text-muted-foreground">{w.soonWhatsapp}</p>
          )}
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">{w.afterTitle}</h2>
          <ol className="mt-3 list-decimal space-y-2 ps-5 leading-relaxed text-muted-foreground">
            {w.after.map((step) => (
              <li key={step}>{step.replace("{days}", String(trialDays))}</li>
            ))}
          </ol>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-[44px] items-center rounded-full border border-border px-6 text-sm font-medium text-foreground hover:border-foreground">
            {w.otherWhatsapp}
          </a>
        </div>
      </div>
    </section>
  );
}
