import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";
import { pricingTerms } from "@/lib/data/pricing";
import type { Dictionary } from "@/lib/i18n";
import { localeHref, type Locale } from "@/lib/i18n/config";
import { fill } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { PerpetualCard } from "@/components/pricing/perpetual";

/*
 * The two offers outside the yearly licence, side by side: built-to-order
 * systems, quoted on days of work so no figure is printed, and the
 * perpetual licence for those who would rather pay once.
 */
export function Bespoke({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const b = dict.pricingPage.bespoke;

  return (
    <Section className="border-t border-border">
      <Container className="grid gap-4 sm:gap-5 lg:grid-cols-2">
        <FadeIn>
          <div className="flex h-full flex-col rounded-3xl border border-border bg-surface p-6 sm:p-8">
            <p className="eyebrow">{b.eyebrow}</p>
            <h2 className="mt-4 text-balance text-2xl font-semibold tracking-tight text-foreground">
              {b.heading}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">{b.body}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {fill(b.maintenance, pricingTerms(lang))}
            </p>
            <div className="mt-auto pt-7">
              <Button href={localeHref(lang, "/contact")} variant="primary">
                {b.cta}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Button>
            </div>
          </div>
        </FadeIn>
        <FadeIn delay={0.08}>
          <PerpetualCard dict={dict} lang={lang} />
        </FadeIn>
      </Container>
    </Section>
  );
}
