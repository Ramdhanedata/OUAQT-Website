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
import { localeHref, type Locale } from "@/lib/i18n/config";
import { fill } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

/*
 * Mizan's prices on the pricing page (2026-11-30): a free trial, no
 * activation fee, then a month or a longer length. Every figure comes from
 * settings, and a length nobody has priced is simply not listed.
 */
export function MizanPrices({ dict, lang, settings }: { dict: Dictionary; lang: Locale; settings: PublicSettings | null }) {
  const p = dict.pricingPage;
  const m = p.mizanTrack;
  const b = p.builderTrack;
  const lengths = mizanLengths(settings);
  const monthly = lengths.find((one) => one.plan === "monthly");
  const dir = lang === "ar" ? "rtl" : "ltr";
  const money = (amount: number) => formatPrice(toMajor(amount), lang);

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
            <div className="border-b border-border px-6 py-5 sm:px-8">
              <p className="text-base font-medium tracking-tight text-foreground">{m.licence}</p>
              <p className="mt-1 text-sm text-muted-foreground">{m.note}</p>
            </div>

            {lengths.length ? (
              <dl className="divide-y divide-border">
                {lengths.map((one) => {
                  const perMonth = perMonthOf(one.plan, one.amount);
                  return (
                    <div key={one.plan} className="flex items-baseline justify-between gap-6 px-6 py-5 sm:px-8">
                      <dt>
                        <span className="block text-base font-medium text-foreground">{b.lengths[one.plan].label}</span>
                        {perMonth !== null && perMonth !== one.amount ? (
                          <span className="mt-1 block text-sm text-muted-foreground">
                            {fill(b.monthly, { amount: money(perMonth) })}
                          </span>
                        ) : null}
                      </dt>
                      <dd className="shrink-0 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                        <bdi dir={dir}>{money(one.amount)}</bdi>
                      </dd>
                    </div>
                  );
                })}
              </dl>
            ) : (
              <p className="px-6 py-5 text-muted-foreground sm:px-8">{b.soon}</p>
            )}

            <div className="border-t border-border px-6 py-6 sm:px-8">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {fill(m.trial, { days: settings?.mizan_trial_days ?? 3 })}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {fill(m.devices, { devices: settings?.mizan_max_devices ?? 5, extra: formatPrice(mizanExtraComputer, lang) })}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.payment}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={`${localeHref(lang, "/mizan")}#telecharger`} variant="primary" className="min-h-[48px] justify-center">
                  {m.cta}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
