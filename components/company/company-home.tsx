import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/motion/fade-in";
import { DiwanMark, MizanMark } from "@/components/product-logo";
import { ProductCards } from "@/components/products/product-card";
import { organization } from "@/lib/data/contact";
import type { Dictionary } from "@/lib/i18n";
import { localeHref, type Locale } from "@/lib/i18n/config";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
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

      <Container className="pb-20 pt-32 text-center sm:pb-28 sm:pt-44">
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
    </section>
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
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">{c.productsHeading}</h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">{c.productsBody}</p>
        </FadeIn>
        <div className="mt-12">
          <ProductCards dict={dict} lang={lang} />
        </div>
      </Container>
    </section>
  );
}

/* The last word, in the dark panel the site already uses: see the products, or write to us. */
export function CompanyCta({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const c = dict.companyHome;

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-foreground px-6 py-16 text-center text-background sm:px-12 sm:py-20">
          <div aria-hidden className="glow-gold absolute left-1/2 top-full -z-10 h-[34rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 opacity-70" />
          <h2 className="mx-auto max-w-3xl text-balance text-3xl font-semibold tracking-tight sm:text-5xl">{c.ctaHeading}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-background/70">{c.ctaBody}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={localeHref(lang, "/products")} variant="accent" className="min-h-[52px] px-7 text-base">
              {c.ctaPrimary}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Button>
            <a
              href={organization.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-white/20 px-7 text-base font-medium text-background transition-colors hover:border-white/50"
            >
              <MessageCircle className="h-4 w-4" />
              {c.ctaWhatsapp}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
