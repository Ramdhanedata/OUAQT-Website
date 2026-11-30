import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { PublicSettings } from "@/builder/db/settings";
import { mizanPrices } from "@/lib/data/products";
import type { Dictionary } from "@/lib/i18n";
import { isRtl, localeHref, type Locale } from "@/lib/i18n/config";
import { ArrowRight } from "lucide-react";

/*
 * Mizan's price on the pricing page, so the page covers both products and
 * not only Diwan. The figures are the same ones the Mizan page shows, read
 * from the settings table; while either is unset the card says the price is
 * coming, never a number nobody has set.
 */
export function MizanPrices({
  dict,
  lang,
  settings,
}: {
  dict: Dictionary;
  lang: Locale;
  settings: PublicSettings | null;
}) {
  const t = dict.pricingPage.mizanTrack;
  const m = dict.mizanPage;
  const prices = mizanPrices(settings, lang);
  const dir = isRtl(lang) ? "rtl" : "ltr";

  return (
    <Section className="border-t border-border">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <FadeIn>
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="section-title mt-4">{t.heading}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{prices ? m.priceNote : m.priceSoon}</p>
        </FadeIn>

        <FadeIn delay={0.08}>
          <div className="overflow-hidden rounded-3xl border border-border bg-surface">
            {prices ? (
              <dl className="divide-y divide-border">
                <div className="flex items-baseline justify-between gap-4 px-6 py-6 sm:px-8">
                  <dt className="text-base font-medium text-foreground">{m.activation}</dt>
                  <dd className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    <bdi dir={dir}>{prices.activation}</bdi>
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 px-6 py-6 sm:px-8">
                  <dt className="text-base font-medium text-foreground">{m.monthly}</dt>
                  <dd className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    <bdi dir={dir}>{prices.monthly}</bdi>
                  </dd>
                </div>
              </dl>
            ) : (
              <p className="px-6 py-6 text-muted-foreground sm:px-8">{m.priceSoon}</p>
            )}
            <div className="flex flex-wrap gap-3 border-t border-border px-6 py-5 sm:px-8">
              <Button href={`${localeHref(lang, "/mizan")}#telecharger`} variant="primary" className="min-h-[48px]">
                {dict.productsPage.mizan.download}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Button>
              <Button href={localeHref(lang, "/mizan")} variant="outline" className="min-h-[48px]">
                {dict.productsPage.mizan.discover}
              </Button>
            </div>
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
