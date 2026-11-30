import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/motion/fade-in";
import { organization } from "@/lib/data/contact";
import { ArrowRight, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";

/*
 * The last word on a page: one dark panel with a gold glow, a heading, a line
 * of body, the page's main action in gold and WhatsApp beside it.
 *
 * Every marketing page ends on this panel so the site closes the same way
 * wherever a visitor stops reading. It carries no top padding of its own: the
 * section above already ends on the site's section spacing, and adding more
 * here is what used to leave a hole before the panel.
 */
export function CtaBand({
  heading,
  body,
  primary,
  whatsapp,
  whatsappHref = organization.whatsappUrl,
  footnote,
  className,
}: {
  heading: string;
  body: string;
  primary: { href: string; label: string };
  whatsapp?: string;
  whatsappHref?: string;
  footnote?: ReactNode;
  className?: string;
}) {
  return (
    <section data-hides-sticky-cta className={className ?? "pb-20 sm:pb-28"}>
      <Container>
        <FadeIn>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-foreground px-6 py-14 text-center text-background sm:px-12 sm:py-20">
            <div aria-hidden className="cta-grid absolute inset-0 -z-10" />
            <div aria-hidden className="glow-gold absolute left-1/2 top-full -z-10 h-[34rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 opacity-70" />
            <h2 className="mx-auto max-w-3xl text-balance text-3xl font-semibold tracking-tight sm:text-5xl">{heading}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-background/70">{body}</p>

            <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Button href={primary.href} variant="accent" className="min-h-[52px] px-7 text-base">
                {primary.label}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Button>
              {whatsapp ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/20 px-7 text-base font-medium text-background transition-colors hover:border-white/50"
                >
                  <MessageCircle className="h-4 w-4" />
                  {whatsapp}
                </a>
              ) : null}
            </div>
            {footnote ? <div className="mt-4">{footnote}</div> : null}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}

/* A quiet link under the panel's buttons, in the panel's own colours. */
export function CtaBandLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex min-h-[44px] items-center text-sm text-background/70 underline decoration-white/30 underline-offset-4 transition-colors hover:text-background"
    >
      {children}
    </a>
  );
}
