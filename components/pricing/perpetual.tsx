import { Button } from "@/components/ui/button";
import { Price } from "@/components/pricing/price";
import { pricing, pricingTerms } from "@/lib/data/pricing";
import type { Dictionary } from "@/lib/i18n";
import { localeHref, type Locale } from "@/lib/i18n/config";
import { fill } from "@/lib/utils";

/*
 * The perpetual licence, as a card beside the bespoke one (bespoke.tsx): the
 * two offers that sit outside the yearly licence. Set in an outlined card,
 * lighter than the price book above it. The twelve-month service limit sits
 * directly under the price.
 */
export function PerpetualCard({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const p = dict.pricingPage;

  return (
    <div className="flex h-full flex-col rounded-3xl border border-border p-6 sm:p-8">
      <p className="eyebrow">{p.perpetual.eyebrow}</p>
      <h2 className="mt-4 text-balance text-2xl font-semibold tracking-tight text-foreground">
        {p.perpetual.heading}
      </h2>
      <div className="mt-5">
        <Price
          line={pricing.perpetualLicence}
          lang={lang}
          labels={{ standard: p.standardLabel, launch: p.launchLabel }}
        />
        <p className="mt-1 text-sm text-muted-foreground">
          {p.perpetual.cadence}
        </p>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
        {fill(p.perpetual.body, pricingTerms(lang))}
      </p>
      <div className="mt-auto pt-7">
        <Button href={localeHref(lang, "/contact")} variant="outline">
          {p.perpetual.cta}
        </Button>
      </div>
    </div>
  );
}
