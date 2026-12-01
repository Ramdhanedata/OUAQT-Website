import { Button } from "@/components/ui/button";
import { getAllCategories } from "@/lib/data/projects";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/motion/fade-in";
import { DiwanMark, MizanMark } from "@/components/product-logo";
import { ProductCards } from "@/components/products/product-card";
import { CtaBand, CtaBandLink } from "@/components/ui/cta-band";
import type { Dictionary } from "@/lib/i18n";
import { localeHref, type Locale } from "@/lib/i18n/config";
import { ArrowRight, Check } from "lucide-react";
import type { CSSProperties } from "react";

/* Each line rises a moment after the one above (see .hero-enter in globals.css). */
const rise = (seconds: number) => ({ "--rise-delay": `${seconds}s` }) as CSSProperties;

/*
 * The home page's opening: OUAQT as a software company, not one product.
 * Who it makes software for, the two products by their marks, and two ways
 * on: the products, or a person. The facts under the buttons are ones the
 * site states elsewhere (systems in service: the projects page).
 */
export function CompanyHero({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const c = dict.companyHome;

  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="grid-fade absolute inset-0" />
        <div className="glow-gold absolute left-1/2 top-[62%] h-[40rem] w-[min(72rem,160vw)] -translate-x-1/2 opacity-70" />
      </div>

      <Container className="pb-14 pt-10 text-center sm:pb-16 sm:pt-16 lg:pt-20">
        <p className="hero-enter inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/80 py-1.5 pe-4 ps-1.5 text-sm text-foreground shadow-card backdrop-blur">
          <span className="inline-flex items-center gap-1" aria-hidden>
            <DiwanMark className="h-6 w-6" />
            <MizanMark className="h-6 w-6" />
          </span>
          {c.eyebrow}
        </p>

        <h1
          style={rise(0.06)}
          className="hero-enter mx-auto mt-7 max-w-4xl text-balance text-[2.4rem] font-semibold leading-[1.08] tracking-display text-foreground sm:text-6xl"
        >
          {c.heading}
        </h1>

        <p style={rise(0.12)} className="hero-enter mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {c.body}
        </p>

        <div style={rise(0.2)} className="hero-enter mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Button href={localeHref(lang, "/#produits")} variant="primary" className="min-h-[52px] px-7 text-base">
            {c.primary}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Button>
          <Button href={localeHref(lang, "/contact")} variant="outline" className="min-h-[52px] bg-surface/80 px-7 text-base backdrop-blur">
            {c.secondary}
          </Button>
        </div>

        <ul style={rise(0.28)} className="hero-enter mx-auto mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {c.facts.map((fact) => (
            <li key={fact} className="inline-flex items-center gap-1.5">
              <Check className="h-4 w-4 text-app-gold-ink" strokeWidth={2.25} />
              {fact}
            </li>
          ))}
        </ul>
      </Container>

      <CompanyProof dict={dict} />
    </section>
  );
}

/*
 * What a visitor can check before trusting a young company: the systems
 * already in use, the trades Diwan opens with, the languages, and a team in
 * Nouakchott. The figures are the ones the site states on the projects and
 * Diwan pages. Under them, the sectors those systems run in.
 */
function CompanyProof({ dict }: { dict: Dictionary }) {
  const c = dict.companyHome;
  /* Only the sectors a case study on the site stands behind (website audit, 2026-12-01). */
  const sectors = getAllCategories().map((sector) => dict.sectors[sector]);

  return (
    <Container className="pb-20 sm:pb-24">
      <FadeIn>
        <dl className="grid grid-cols-2 overflow-hidden rounded-3xl border border-border bg-surface/90 shadow-card backdrop-blur lg:grid-cols-4">
          {c.stats.map((stat, index) => (
            <div
              key={stat.label}
              className={[
                "p-6 sm:p-7",
                index % 2 === 1 ? "border-s border-border" : "",
                index >= 2 ? "border-t border-border lg:border-t-0" : "",
                index === 2 ? "lg:border-s" : "",
              ].join(" ")}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  <bdi>{stat.value}</bdi>
                </span>
                <span className="mt-2 block text-sm leading-snug text-muted-foreground">{stat.label}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{c.sectorsLabel}</span>
          {sectors.map((sector, index) => (
            <span key={sector} className="inline-flex items-center gap-3">
              {index > 0 ? <span aria-hidden className="h-1 w-1 rounded-full bg-accent" /> : null}
              {sector}
            </span>
          ))}
        </p>
      </FadeIn>
    </Container>
  );
}

/* The two products, as the Products page shows them, under the company's own heading. */
export function CompanyProducts({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const c = dict.companyHome;

  return (
    <section id="produits" className="scroll-mt-20 border-t border-border bg-surface/50 py-20 sm:py-28">
      <Container>
        <FadeIn className="max-w-3xl">
          <p className="eyebrow">{c.productsEyebrow}</p>
          <h2 className="section-title mt-4">{c.productsHeading}</h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">{c.productsBody}</p>
        </FadeIn>
        <div className="mt-12">
          <ProductCards dict={dict} lang={lang} />
        </div>
      </Container>
    </section>
  );
}

/*
 * The last word: the products, or a person. The dark closing panel every
 * page ends on; the products page passes its own first button, since sending
 * a visitor to the page he is on goes nowhere.
 */
export function CompanyCta({
  dict,
  lang,
  primary,
}: {
  dict: Dictionary;
  lang: Locale;
  primary?: { href: string; label: string };
}) {
  const c = dict.companyHome;

  return (
    <CtaBand
      heading={c.ctaHeading}
      body={c.ctaBody}
      primary={primary ?? { href: localeHref(lang, "/products"), label: c.ctaPrimary }}
      whatsapp={c.ctaWhatsapp}
      footnote={primary ? undefined : <CtaBandLink href={localeHref(lang, "/contact")}>{c.secondary}</CtaBandLink>}
    />
  );
}
