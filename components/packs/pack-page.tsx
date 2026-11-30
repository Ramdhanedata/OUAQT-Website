import { packs, type Pack } from "@/app-ui/packs";
import type { PublicSettings } from "@/builder/db/settings";
import { PackScreens } from "@/components/packs/screens";
import { Notify } from "@/components/packs/notify";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { CtaBand, CtaBandLink } from "@/components/ui/cta-band";
import { DiwanMark } from "@/components/product-logo";
import { StickyCta } from "@/components/sticky-cta";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/motion/fade-in";
import { getDictionary } from "@/lib/i18n";
import { localeHref, locales, type Locale } from "@/lib/i18n/config";
import { breadcrumbData } from "@/lib/seo/breadcrumbs";
import { operatingSystems, softwareOffer } from "@/lib/seo/software-application";
import { siteUrl } from "@/lib/i18n/metadata";
import { getPackPage } from "@/lib/i18n/packs";
import { localisedHref, packRouteId } from "@/lib/i18n/routes";
import { fill } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

/*
 * One trade's landing page.
 *
 * This is where a search drops an owner, so it has to answer the question he
 * typed in the first screen and then let him start. The trade pages differ
 * only in their words: the layout, the preview and the structured data are
 * the same, which is why there is one component and a thin route per trade.
 *
 * A trade that is not open yet says so and takes a phone number. It never
 * promises a date, because there is not one.
 */
export function PackPage({
  lang,
  pack,
  open,
  trialDays,
  settings,
}: {
  lang: Locale;
  pack: Pack;
  open: boolean;
  trialDays: number | null;
  settings: PublicSettings | null;
}) {
  const dict = getDictionary(lang);
  const copy = getPackPage(lang, pack);
  const base = siteUrl();
  const label = dict.packLabels[pack];
  const href = `${localisedHref(lang, "builder")}?pack=${pack}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "@id": `${base}${localisedHref(lang, packRouteId(pack))}#software`,
          name: `${dict.common.brand} ${label}`,
          applicationCategory: "BusinessApplication",
          operatingSystem: operatingSystems,
          description: copy.description,
          url: `${base}${localisedHref(lang, packRouteId(pack))}`,
          inLanguage: [...locales],
          publisher: { "@id": `${base}/#business` },
          // A trade that is not open yet cannot be bought, so it shows no price.
          ...(open ? softwareOffer(lang, settings) : {}),
        }}
      />
      <JsonLd
        data={breadcrumbData(lang, dict, [
          { name: copy.common.links[pack], path: localisedHref(lang, packRouteId(pack)) },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: copy.worries.map((worry) => ({
            "@type": "Question",
            name: worry.question,
            acceptedAnswer: { "@type": "Answer", text: worry.answer },
          })),
        }}
      />

      <section className="relative isolate overflow-hidden page-top pb-20 sm:pb-28">
        <div aria-hidden className="grid-fade absolute inset-0 -z-10" />
        <Container>
          <FadeIn className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/80 py-1.5 pe-4 ps-1.5 text-sm text-foreground shadow-card backdrop-blur">
              <DiwanMark className="h-6 w-6" />
              {dict.nav.builder} · {label}
            </p>
            <h1 className="mt-7 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {copy.heading}
            </h1>
            <p className="mt-6 text-balance text-lg leading-relaxed text-muted-foreground">
              {copy.intro}
            </p>

            {open ? (
              <>
                <div data-hides-sticky-cta className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                  <Button
                    href={href}
                    variant="primary"
                    className="min-h-[52px] px-7 text-base"
                  >
                    {copy.cta}
                    <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
                  </Button>
                  <Button href={localeHref(lang, "/pricing")} variant="outline" className="min-h-[52px] bg-surface/80 px-7 text-base">
                    {copy.common.pricing}
                  </Button>
                </div>
                {trialDays ? (
                  <p className="mt-4 text-base text-muted-foreground">
                    {fill(copy.common.trial, { days: trialDays })}
                  </p>
                ) : null}
              </>
            ) : (
              <div className="mt-10 text-start">
                <h2 className="text-xl font-medium text-foreground">
                  {copy.common.soonHeading}
                </h2>
                <Notify dict={{ builderHome: dict.builderHome }} businessType={label} intro={copy.common.soonBody} />
              </div>
            )}
          </FadeIn>
        </Container>
      </section>

      <section className="border-t border-border bg-surface/50 py-20 sm:py-28">
        <Container>
          <p className="eyebrow">{copy.common.doesEyebrow}</p>
          <h2 className="section-title mt-4">
            {copy.common.doesHeading}
          </h2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {copy.does.map((item, index) => (
              <li key={item.title} className="rounded-3xl border border-border bg-surface p-6">
                <span className="text-sm font-medium tabular-nums text-app-gold-ink">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground">{item.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-border py-20 sm:py-28">
        <Container>
          <p className="eyebrow">{copy.common.previewEyebrow}</p>
          <h2 className="section-title mt-4">
            {copy.common.previewHeading}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {copy.common.previewBody}
          </p>
          <div className="mt-10">
            <PackScreens lang={lang} pack={pack} shopName={label} />
          </div>
        </Container>
      </section>

      <section className="border-t border-border py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">{copy.common.worriesEyebrow}</p>
            <h2 className="section-title mt-4">
              {copy.common.worriesHeading}
            </h2>
          </div>
          <dl className="divide-y divide-border border-y border-border">
            {copy.worries.map((worry) => (
              <div key={worry.question} className="py-6">
                <dt className="text-lg font-medium text-foreground">
                  {worry.question}
                </dt>
                <dd className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {worry.answer}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/*
        * The other trades, each by name, so an owner who landed on the wrong
        * one is a tap from his own, and search engines find every trade page
        * from every other one.
        */}
      <nav aria-labelledby="other-trades" className="border-t border-border py-14 sm:py-16">
        <Container>
          <h2 id="other-trades" className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {copy.common.otherTrades}
          </h2>
          <ul className="mt-8 grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
            {packs
              .filter((other) => other !== pack)
              .map((other) => (
                <li key={other}>
                  <Link
                    href={localisedHref(lang, packRouteId(other))}
                    className="inline-flex min-h-[48px] items-center text-base text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
                  >
                    {copy.common.links[other]}
                  </Link>
                </li>
              ))}
          </ul>
        </Container>
      </nav>
      {open ? (
        <CtaBand
          heading={copy.common.closingHeading}
          body={copy.common.closingBody}
          primary={{ href, label: copy.cta }}
          whatsapp={dict.companyHome.ctaWhatsapp}
          footnote={<CtaBandLink href={localeHref(lang, "/pricing")}>{copy.common.pricing}</CtaBandLink>}
        />
      ) : (
        <section className="border-t border-border py-20 sm:py-28">
          <Container className="max-w-3xl">
            <h2 className="section-title">{copy.common.soonHeading}</h2>
            <Notify dict={{ builderHome: dict.builderHome }} businessType={label} intro={copy.common.soonBody} />
          </Container>
        </section>
      )}

      {open ? <StickyCta href={href} label={copy.cta} /> : null}
    </>
  );
}
