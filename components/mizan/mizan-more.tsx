import { toMajor } from "@/app-ui/money";
import type { PublicSettings } from "@/builder/db/settings";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { formatPrice, mizanExtraComputer } from "@/lib/data/pricing";
import { mizanLengths } from "@/lib/data/products";
import { perMonthOf } from "@/builder/payment/pricing";
import type { Dictionary } from "@/lib/i18n";
import { isRtl, localeHref, type Locale } from "@/lib/i18n/config";
import { fill } from "@/lib/utils";
import {
  ArchiveRestore,
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  Briefcase,
  Building2,
  Calculator,
  Check,
  Factory,
  FileText,
  Hammer,
  HandCoins,
  Languages,
  LayoutDashboard,
  Package,
  Receipt,
  Ship,
  Truck,
  UserCog,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

/*
 * The sections that give Mizan's page the same shape as Diwan's: who it is
 * for (Diwan's trades), how a sale travels through it (Diwan's tour), what
 * it does (Diwan's features) and the price near the bottom (Diwan's pricing
 * teaser). Every line describes a screen Mizan has today.
 */

const AUDIENCE_ICONS: LucideIcon[] = [Truck, Hammer, Briefcase, Ship, Factory, Building2];

export function MizanAudience({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const m = dict.mizanPage;
  const start = `${localeHref(lang, "/mizan")}#telecharger`;

  return (
    <section id="pour-qui" className="scroll-mt-20 border-t border-border py-20 sm:py-28">
      <Container>
        <FadeIn className="max-w-2xl">
          <p className="eyebrow">{m.audienceEyebrow}</p>
          <h2 className="section-title mt-4">{m.audienceHeading}</h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">{m.audienceBody}</p>
        </FadeIn>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-3">
          {m.audience.map((item, index) => {
            const Icon = AUDIENCE_ICONS[index] ?? Building2;
            return (
              <li
                key={item.title}
                className="flex flex-col rounded-3xl border border-border bg-surface p-4 transition-shadow duration-300 hover:shadow-card sm:p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-foreground text-background">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div className="mt-3 min-w-0 flex-1 sm:mt-5">
                  <h3 className="text-base font-semibold leading-snug tracking-tight text-foreground sm:text-lg">{item.title}</h3>
                  <p className="mt-1.5 hidden text-base leading-relaxed text-muted-foreground sm:block">{item.body}</p>
                </div>
                <div className="mt-2 border-t border-border pt-1 sm:mt-4 sm:pt-2">
                  <a
                    href={start}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-base font-medium text-foreground transition-colors hover:text-app-gold-ink"
                  >
                    {m.audienceStart}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

const FLOW_ICONS: LucideIcon[] = [FileText, Truck, Receipt, HandCoins, BookOpen];

/*
 * One sale, document by document, the way Diwan's page walks through a day
 * at the till. Then the dark panel Diwan uses for "two screens, one shop",
 * here the two modes and each person's own account.
 */
export function MizanFlow({ dict }: { dict: Dictionary }) {
  const m = dict.mizanPage;
  const together = [
    { Icon: LayoutDashboard, title: m.modes[0]?.title ?? "", body: m.modes[0]?.body ?? "" },
    { Icon: Calculator, title: m.modes[1]?.title ?? "", body: m.modes[1]?.body ?? "" },
    { Icon: UserCog, title: m.flowAccountsTitle, body: m.flowAccountsBody },
  ];

  return (
    <section id="comment" className="scroll-mt-20 border-t border-border bg-surface/50 py-20 sm:py-28">
      <Container>
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">{m.flowEyebrow}</p>
          <h2 className="section-title mt-4">{m.flowHeading}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">{m.flowBody}</p>
        </FadeIn>

        <ol className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3">
          {/* The thread that runs from the quote to the journal entry. */}
          <span aria-hidden className="absolute inset-x-[10%] top-[2.1rem] hidden h-px bg-gradient-to-r from-accent/0 via-accent/60 to-accent/0 lg:block" />
          {m.flow.map((step, index) => {
            const Icon = FLOW_ICONS[index] ?? FileText;
            const last = index === m.flow.length - 1;
            return (
              <FadeIn key={step.title} delay={index * 0.06} className={last ? "sm:col-span-2 lg:col-span-1" : undefined}>
                <li className="relative flex h-full list-none flex-col rounded-3xl border border-border bg-surface p-5 shadow-card sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${last ? "bg-accent text-accent-foreground" : "bg-foreground text-background"}`}>
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span className="text-sm font-medium tabular-nums text-app-gold-ink">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{step.body}</p>
                </li>
              </FadeIn>
            );
          })}
        </ol>

        <FadeIn className="mt-20 overflow-hidden rounded-3xl bg-foreground text-background sm:mt-24">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] lg:items-center lg:gap-14">
            <div>
              <h3 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">{m.flowTogetherHeading}</h3>
              {/* The owner's screens and the accountant's, fed by the same entries. */}
              <div aria-hidden className="mt-8 flex items-center gap-4" dir="ltr">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15">
                  <LayoutDashboard className="h-5 w-5" />
                </span>
                <span className="relative h-px flex-1 bg-white/20">
                  <span className="travel-dot absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_12px_rgba(201,169,97,0.9)]" />
                  <span className="travel-dot-back absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/70" />
                </span>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15">
                  <Calculator className="h-5 w-5" />
                </span>
              </div>
            </div>
            <ul className="grid gap-8 sm:grid-cols-3 sm:gap-6">
              {together.map(({ Icon, title, body }) => (
                <li key={title}>
                  <Icon className="h-5 w-5 text-accent" />
                  <p className="mt-3 text-base font-semibold text-background">{title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-background/65">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}

/* The icons follow the features in the dictionaries. */
const FEATURE_ICONS: LucideIcon[] = [FileText, Users, Package, Wallet, BookOpenCheck, Languages, UserCog, ArchiveRestore];

export function MizanFeatures({ dict }: { dict: Dictionary }) {
  const m = dict.mizanPage;

  return (
    <section className="border-t border-border py-20 sm:py-28">
      <Container>
        <FadeIn className="max-w-2xl">
          <p className="eyebrow">{m.featuresEyebrow}</p>
          <h2 className="section-title mt-4">{m.featuresHeading}</h2>
        </FadeIn>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {m.features.map((feature, index) => {
            const Icon = FEATURE_ICONS[index] ?? FileText;
            return (
              <li key={feature.title}>
                <FadeIn
                  delay={(index % 4) * 0.05}
                  className="group h-full rounded-3xl border border-border bg-surface p-6 transition-shadow duration-300 hover:shadow-card"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-app-gold-ink transition-colors group-hover:bg-foreground group-hover:text-background">
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">{feature.body}</p>
                </FadeIn>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/*
 * The price, in the same card as Diwan's pricing teaser: the month in large,
 * no activation fee (0046), what comes with it, and the full table one click
 * away. Figures come from settings; a price nobody has set says so.
 */
export function MizanPricing({
  dict,
  lang,
  settings,
}: {
  dict: Dictionary;
  lang: Locale;
  settings: PublicSettings | null;
}) {
  const m = dict.mizanPage;
  const dir = isRtl(lang) ? "rtl" : "ltr";
  const monthly = settings?.price_mizan_monthly_mru ?? null;
  const trialDays = settings?.mizan_trial_days ?? 3;
  const devices = settings?.mizan_max_devices ?? null;
  /* Mizan's own lengths and prices (settings), never Diwan's. */
  const longer = mizanLengths(settings).filter((one) => one.plan !== "monthly");
  const lengthLabels = dict.pricingPage.builderTrack.lengths;
  const perMonthLine = dict.pricingPage.builderTrack.monthly;

  const included = [
    fill(m.pricingTrial, { days: trialDays }),
    m.pricingAll,
    devices ? fill(m.pricingDevices, { devices, extra: formatPrice(mizanExtraComputer, lang) }) : null,
    m.pricingUsers,
    m.pricingPayment,
  ].filter((line): line is string => Boolean(line));

  return (
    <section id="tarifs" className="scroll-mt-20 border-t border-border py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <FadeIn>
          <p className="eyebrow">{m.pricingEyebrow}</p>
          <h2 className="section-title mt-4">{m.pricingHeading}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{m.pricingBody}</p>
          <ul className="mt-8 space-y-3">
            {included.map((line) => (
              <li key={line} className="flex items-start gap-3 text-base text-foreground">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-app-gold-ink" />
                {line}
              </li>
            ))}
          </ul>
        </FadeIn>

        <FadeIn delay={0.08}>
          <div className="rounded-3xl border border-border bg-surface p-7 shadow-card sm:p-9">
            <p className="text-base font-medium text-foreground">{m.pricingLabel}</p>

            {monthly !== null ? (
              <>
                <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                    <bdi dir={dir}>{formatPrice(toMajor(monthly), lang)}</bdi>
                  </span>
                  <span className="text-base text-muted-foreground">{m.pricingPerMonth}</span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{m.pricingActivation}</p>
              </>
            ) : (
              <p className="mt-4 text-2xl font-semibold tracking-tight text-foreground">{m.priceSoon}</p>
            )}

            {longer.length ? (
              <dl className="mt-7 divide-y divide-border border-y border-border">
                {longer.map((one) => {
                  const perMonth = perMonthOf(one.plan, one.amount);
                  return (
                    <div key={one.plan} className="flex items-baseline justify-between gap-6 py-4">
                      <dt>
                        <span className="block text-base font-medium text-foreground">{lengthLabels[one.plan].label}</span>
                        {/* Only when the length is cheaper than paying month by month. */}
                        {perMonth !== null && perMonth !== one.amount && perMonth !== monthly ? (
                          <span className="mt-0.5 block text-sm text-muted-foreground">
                            {fill(perMonthLine, { amount: formatPrice(toMajor(perMonth), lang) })}
                          </span>
                        ) : null}
                      </dt>
                      <dd className="shrink-0 text-lg font-semibold tracking-tight text-foreground">
                        <bdi dir={dir}>{formatPrice(toMajor(one.amount), lang)}</bdi>
                      </dd>
                    </div>
                  );
                })}
              </dl>
            ) : null}

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <Button href={`${localeHref(lang, "/mizan")}#telecharger`} variant="primary" className="min-h-[48px] justify-center text-base">
                {m.download}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Button>
              <Button href={`${localeHref(lang, "/pricing")}#mizan`} variant="outline" className="min-h-[48px] justify-center text-base">
                {m.pricingCta}
              </Button>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
