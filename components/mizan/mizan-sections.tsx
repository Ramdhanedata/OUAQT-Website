import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/motion/fade-in";
import { Laptop } from "@/components/home/devices";
import { MizanMark } from "@/components/product-logo";
import { MizanShowcase } from "@/components/mizan/mizan-showcase";
import { organization } from "@/lib/data/contact";
import type { Dictionary } from "@/lib/i18n";
import { localeHref, type Locale } from "@/lib/i18n/config";
import { ArrowRight, Boxes, Check, Landmark, MessageCircle, Play, ShieldCheck, Wallet, WifiOff } from "lucide-react";
import type { CSSProperties } from "react";

/*
 * Mizan's landing page, section by section, in the same shapes as Diwan's
 * page (components/home/builder-*.tsx): the opening, five facts, how to
 * start, the live demo, then the closing panel. The features, modes, price
 * and download blocks are in app/[lang]/mizan/page.tsx.
 */

const rise = (seconds: number) => ({ "--rise-delay": `${seconds}s` }) as CSSProperties;

export function MizanHero({ dict, lang, hasDemo }: { dict: Dictionary; lang: Locale; hasDemo: boolean }) {
  const m = dict.mizanPage;

  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="grid-fade absolute inset-0" />
        <div className="glow-gold absolute left-1/2 top-[60%] h-[40rem] w-[min(72rem,160vw)] -translate-x-1/2 opacity-70" />
      </div>
      <Container className="pb-14 pt-32 text-center sm:pb-20 sm:pt-40">
        <p className="hero-enter inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/80 py-1.5 pe-4 ps-1.5 text-sm text-foreground shadow-card backdrop-blur">
          <MizanMark className="h-6 w-6" />
          {m.eyebrow}
        </p>
        <h1
          style={rise(0.06)}
          className="hero-enter mx-auto mt-7 max-w-4xl text-balance text-[2.4rem] font-semibold leading-[1.08] tracking-display text-foreground sm:text-6xl"
        >
          {m.heading}
        </h1>
        <p style={rise(0.12)} className="hero-enter mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {m.intro}
        </p>
        <div style={rise(0.2)} className="hero-enter mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Button href={`${localeHref(lang, "/mizan")}#telecharger`} variant="primary" className="min-h-[52px] px-7 text-base">
            {m.download}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Button>
          {hasDemo ? (
            <a
              href="#demo"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-border bg-surface/80 px-7 text-base font-medium text-foreground backdrop-blur transition-colors hover:border-foreground/40"
            >
              <Play className="h-4 w-4 fill-current rtl:rotate-180" />
              {m.demo}
            </a>
          ) : null}
        </div>
        <ul style={rise(0.28)} className="hero-enter mx-auto mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {m.reassurance.map((line) => (
            <li key={line} className="inline-flex items-center gap-1.5">
              <Check className="h-4 w-4 text-app-gold-ink" strokeWidth={2.25} />
              {line}
            </li>
          ))}
        </ul>
      </Container>
      <Container className="relative pb-16 sm:pb-24">
        <div style={rise(0.18)} className="hero-enter">
          <MizanShowcase lang={lang} chip={m.chip} />
        </div>
      </Container>
    </section>
  );
}

const IMPACT_ICONS = [Boxes, WifiOff, ShieldCheck, Landmark, Wallet];

export function MizanImpact({ dict }: { dict: Dictionary }) {
  const m = dict.mizanPage;
  return (
    <section>
      <Container>
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border shadow-card lg:grid-cols-5">
          {m.impact.map((fact, index) => {
            const Icon = IMPACT_ICONS[index % IMPACT_ICONS.length];
            return (
              <li key={fact.value} className="bg-surface p-5 last:col-span-2 sm:p-6 lg:last:col-span-1">
                <Icon className="h-5 w-5 text-app-gold-ink" strokeWidth={1.9} />
                <p className="mt-3 text-lg font-semibold tracking-tight text-foreground sm:text-xl">{fact.value}</p>
                <p className="mt-1 text-sm leading-snug text-muted-foreground">{fact.label}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

export function MizanStart({ dict }: { dict: Dictionary }) {
  const m = dict.mizanPage;
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <FadeIn className="max-w-3xl">
          <p className="eyebrow">{m.startEyebrow}</p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">{m.startHeading}</h2>
        </FadeIn>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {m.startSteps.map((step, index) => (
            <FadeIn key={step.title} delay={index * 0.06}>
              <li className="h-full list-none rounded-3xl border border-border bg-surface p-6 shadow-card sm:p-7">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background">{index + 1}</span>
                <p className="mt-5 text-xl font-semibold tracking-tight text-foreground">{step.title}</p>
                <p className="mt-2 leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            </FadeIn>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/*
 * The real Mizan, running in the page on sample data. The web build lives in
 * public/mizan-demo/ (built from Mizan's own source); the page shows this
 * section only when that build is there.
 */
export function MizanDemo({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const m = dict.mizanPage;
  return (
    <section id="demo" className="scroll-mt-20 border-t border-border bg-surface/50 py-20 sm:py-28">
      <Container>
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">
            <span className="h-2 w-2 rounded-full bg-app-success" aria-hidden />
            {m.demoEyebrow}
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">{m.demoHeading}</h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">{m.demoBody}</p>
        </FadeIn>
        <div className="mx-auto mt-12 max-w-5xl">
          <Laptop>
            <div className="aspect-[16/10] w-full bg-background">
              <iframe
                src={`/mizan-demo/index.html?lang=${lang}`}
                title={m.demoHeading}
                loading="lazy"
                style={{ width: "100%", height: "100%", border: 0, display: "block" }}
              />
            </div>
          </Laptop>
          <p className="mt-6 text-center text-sm text-muted-foreground">{m.demoNote}</p>
        </div>
      </Container>
    </section>
  );
}

export function MizanCta({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const m = dict.mizanPage;
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-foreground px-6 py-16 text-center text-background sm:px-12 sm:py-20">
          <div aria-hidden className="glow-gold absolute left-1/2 top-full -z-10 h-[34rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 opacity-70" />
          <h2 className="mx-auto max-w-3xl text-balance text-3xl font-semibold tracking-tight sm:text-5xl">{m.ctaHeading}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-background/70">{m.ctaBody}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={`${localeHref(lang, "/mizan")}#telecharger`} variant="accent" className="min-h-[52px] px-7 text-base">
              {m.download}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Button>
            <a
              href={organization.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-white/20 px-7 text-base font-medium text-background transition-colors hover:border-white/50"
            >
              <MessageCircle className="h-4 w-4" />
              {m.ctaWhatsapp}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
