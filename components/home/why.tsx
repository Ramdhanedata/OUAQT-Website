import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import type { Dictionary } from "@/lib/i18n";
import { CreditCard, MessageCircle, ShieldCheck, WifiOff, type LucideIcon } from "lucide-react";

/*
 * The four things an owner asks before trusting a young company with his
 * till: the internet, his figures, how he pays, and who answers when
 * something goes wrong. The icons follow that order in the dictionaries.
 */
const ICONS: LucideIcon[] = [WifiOff, ShieldCheck, CreditCard, MessageCircle];

/*
 * `data` replaces the second card, the one about where the figures live, on
 * a page whose program keeps them differently (Mizan's office network).
 */
export function Why({ dict, data }: { dict: Dictionary; data?: { title: string; body: string } }) {
  const home = dict.builderHome;
  const items = data ? home.why.map((item, index) => (index === 1 ? data : item)) : home.why;

  return (
    <section className="border-t border-border py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <FadeIn className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{home.whyEyebrow}</p>
          <h2 className="section-title mt-4">
            {home.whyHeading}
          </h2>
        </FadeIn>

        <dl className="grid gap-4 sm:grid-cols-2">
          {items.map((item, index) => {
            const Icon = ICONS[index] ?? ShieldCheck;
            return (
              <FadeIn key={item.title} delay={(index % 2) * 0.06} className="h-full rounded-3xl border border-border bg-surface p-6 sm:p-7">
                <Icon className="h-5 w-5 text-app-gold-ink" strokeWidth={1.9} />
                <dt className="mt-4 text-lg font-semibold tracking-tight text-foreground">{item.title}</dt>
                <dd className="mt-2 text-base leading-relaxed text-muted-foreground">{item.body}</dd>
              </FadeIn>
            );
          })}
        </dl>
      </Container>
    </section>
  );
}
