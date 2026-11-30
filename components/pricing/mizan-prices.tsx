import { toMajor } from "@/app-ui/money";
import { perMonthOf } from "@/builder/payment/pricing";
import type { PublicSettings } from "@/builder/db/settings";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { formatPrice, mizanExtraComputer } from "@/lib/data/pricing";
import { mizanLengths } from "@/lib/data/products";
import type { Dictionary } from "@/lib/i18n";
import { isRtl, localeHref, type Locale } from "@/lib/i18n/config";
import { localisedHref } from "@/lib/i18n/routes";
import { fill } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { LicenceLengths, type LengthOption } from "./licence-lengths";

/*
 * Mizan's prices on the pricing page, laid out exactly like Diwan's block
 * above it (builder-prices.tsx): the subscription with a length picker,
 * then the other lines, then the terms and the two ways on. Every figure is
 * Mizan's own: the lengths come from settings (a length nobody has priced is
 * left out), the extra computer from lib/data/pricing.ts.
 */
export function MizanPrices({ dict, lang, settings }: { dict: Dictionary; lang: Locale; settings: PublicSettings | null }) {
  const p = dict.pricingPage;
  const m = p.mizanTrack;
  const b = p.builderTrack;
  const lengths = mizanLengths(settings);
  const monthly = lengths.find((one) => one.plan === "monthly");
  const dir = isRtl(lang) ? "rtl" : "ltr";
  const money = (amount: number) => formatPrice(toMajor(amount), lang);

  const options: LengthOption[] = lengths.map((one) => {
    const perMonth = perMonthOf(one.plan, one.amount);
    return {
      plan: one.plan,
      label: b.lengths[one.plan].label,
      cadence: b.lengths[one.plan].cadence,
      current: money(one.amount),
      struck: null,
      monthly: perMonth !== null && perMonth !== one.amount ? fill(b.monthly, { amount: money(perMonth) }) : null,
    };
  });

  return (
    <Section id="mizan" className="scroll-mt-24 border-t border-border">
      <Container>
        <FadeIn>
          <p className="eyebrow">{m.eyebrow}</p>
          <h2 className="section-title mt-4 max-w-3xl">
            {monthly ? fill(m.heading, { monthly: money(monthly.amount) }) : m.headingNoPrice}
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{m.intro}</p>
        </FadeIn>

        <FadeIn>
          <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-surface">
            {options.length ? (
              <LicenceLengths
                options={options}
                start="monthly"
                label={m.licence}
                note={m.note}
                choose={b.licence.choose}
                soon={b.soon}
                labels={{ standard: p.standardLabel, launch: p.launchLabel }}
                dir={dir}
              />
            ) : (
              <p className="px-6 py-6 text-muted-foreground sm:px-8">{b.soon}</p>
            )}

            <dl className="divide-y divide-border border-t border-border">
              <div className="flex flex-col gap-3 px-6 py-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8 sm:px-8">
                <dt className="max-w-md">
                  <span className="block text-base font-medium tracking-tight text-foreground">{m.extraComputer}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{m.extraComputerCadence}</span>
                </dt>
                <dd className="shrink-0 sm:text-end">
                  <span className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                    <bdi dir={dir}>{formatPrice(mizanExtraComputer, lang)}</bdi>
                  </span>
                </dd>
              </div>
            </dl>

            <div className="border-t border-border px-6 py-6 sm:px-8">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {fill(m.trial, { days: settings?.mizan_trial_days ?? 3 })}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {fill(m.devices, { devices: settings?.mizan_max_devices ?? 5, extra: formatPrice(mizanExtraComputer, lang) })}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.payment}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={`${localeHref(lang, "/mizan")}#telecharger`} variant="primary" className="justify-center">
                  {m.cta}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Button>
                <Button href={localisedHref(lang, "pay")} variant="outline" className="justify-center">
                  {b.pay}
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
