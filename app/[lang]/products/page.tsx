import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";
import { JsonLd } from "@/components/seo/json-ld";
import { DiwanMark, MizanMark } from "@/components/product-logo";
import { getPublicSettings } from "@/builder/db/settings";
import { getBuilderCopy } from "@/builder/copy";
import { diwanMonthly, mizanPrices } from "@/lib/data/products";
import { breadcrumbData } from "@/lib/seo/breadcrumbs";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { getDictionary } from "@/lib/i18n";
import { localeHref, type Locale } from "@/lib/i18n/config";
import { alternatesFor } from "@/lib/i18n/metadata";
import { localisedHref } from "@/lib/i18n/routes";
import { fill } from "@/lib/utils";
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
 * OUAQT's two products side by side, so a visitor picks the one for his kind
 * of business and goes on: Diwan into the builder, where his software is set
 * up and downloaded, Mizan to its own page and its download.
 *
 * Diwan's button never says "download": the download comes at the end of the
 * builder, and skipping it would skip what makes the software his.
 */
export default async function ProductsPage(props: Props) {
  const params = await props.params;
  const dict = getDictionary(params.lang);
  const p = dict.productsPage;
  const settings = await getPublicSettings();
  const diwanPrice = diwanMonthly(settings, params.lang);
  const mizan = mizanPrices(settings, params.lang);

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
              price={diwanPrice ? fill(p.from, { price: diwanPrice }) : null}
              actions={
                <>
                  <Button href={localisedHref(params.lang, "builder")} variant="primary">
                    {getBuilderCopy(params.lang).nav}
                  </Button>
                  <Button href={localeHref(params.lang, "/pricing")} variant="outline">
                    {p.diwan.more}
                  </Button>
                </>
              }
            />
            <ProductCard
              mark={<MizanMark className="h-16 w-16" />}
              name={dict.nav.mizan}
              tagline={p.mizan.tagline}
              body={p.mizan.body}
              price={mizan ? fill(p.mizan.price, mizan) : null}
              actions={
                <Button href={localeHref(params.lang, "/mizan")} variant="primary">
                  {p.mizan.cta}
                </Button>
              }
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
  price,
  actions,
}: {
  mark: ReactNode;
  name: string;
  tagline: string;
  body: string;
  price: string | null;
  actions: ReactNode;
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
        {price ? <p className="mt-6 text-base font-medium text-foreground">{price}</p> : null}
        <div className="mt-6 flex flex-wrap gap-3">{actions}</div>
      </article>
    </FadeIn>
  );
}
