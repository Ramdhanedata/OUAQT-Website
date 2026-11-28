import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";
import { JsonLd } from "@/components/seo/json-ld";
import { DiwanMark, MizanMark } from "@/components/product-logo";
import { breadcrumbData } from "@/lib/seo/breadcrumbs";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { getDictionary } from "@/lib/i18n";
import { localeHref, type Locale } from "@/lib/i18n/config";
import { alternatesFor } from "@/lib/i18n/metadata";
import { localisedHref } from "@/lib/i18n/routes";
import type { Metadata } from "next";
import type { ReactNode } from "react";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const dict = getDictionary(params.lang);
  return pageMetadata(params.lang, dict, {
    title: dict.meta.productsTitle,
    description: dict.meta.productsDescription,
    alternates: alternatesFor(params.lang, "/products"),
  });
}

/*
 * OUAQT's two products side by side. Each card introduces its product and
 * carries two buttons: one to read more about it, one to download it.
 * Prices are on the pricing page and on Mizan's own page, not here.
 *
 * Diwan downloads at the end of the builder, after the owner has set up his
 * business, so its download button opens the builder.
 */
export default async function ProductsPage(props: Props) {
  const params = await props.params;
  const dict = getDictionary(params.lang);
  const p = dict.productsPage;

  return (
    <>
      <JsonLd data={breadcrumbData(params.lang, dict, [{ name: dict.nav.products, path: localeHref(params.lang, "/products") }])} />
      <Section className="pb-10 pt-32 sm:pb-14 sm:pt-40">
        <Container>
          <FadeIn>
            <p className="eyebrow">{p.eyebrow}</p>
            <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">{p.heading}</h1>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{p.intro}</p>
          </FadeIn>
        </Container>
      </Section>

      <Section className="pt-0 sm:pt-0">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <ProductCard
              mark={<DiwanMark className="h-16 w-16" />}
              name={dict.nav.builder}
              tagline={p.diwan.tagline}
              body={p.diwan.body}
              discover={{ href: localeHref(params.lang, "/#builder"), label: p.diwan.discover }}
              download={{ href: localisedHref(params.lang, "builder"), label: p.diwan.download }}
            />
            <ProductCard
              mark={<MizanMark className="h-16 w-16" />}
              name={dict.nav.mizan}
              tagline={p.mizan.tagline}
              body={p.mizan.body}
              discover={{ href: localeHref(params.lang, "/mizan"), label: p.mizan.discover }}
              download={{ href: `${localeHref(params.lang, "/mizan")}#telecharger`, label: p.mizan.download }}
            />
          </div>
        </Container>
      </Section>
    </>
  );
}

function ProductCard({
  mark,
  name,
  tagline,
  body,
  discover,
  download,
}: {
  mark: ReactNode;
  name: string;
  tagline: string;
  body: string;
  discover: { href: string; label: string };
  download: { href: string; label: string };
}) {
  return (
    <FadeIn>
      <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 sm:p-8">
        <div className="flex items-center gap-4">
          {mark}
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">{name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{tagline}</p>
          </div>
        </div>
        <p className="mt-6 flex-1 leading-relaxed text-muted-foreground">{body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={discover.href} variant="outline">
            {discover.label}
          </Button>
          <Button href={download.href} variant="primary">
            {download.label}
          </Button>
        </div>
      </article>
    </FadeIn>
  );
}
