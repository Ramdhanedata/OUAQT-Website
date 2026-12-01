import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { FadeIn } from "@/components/motion/fade-in";
import { JsonLd } from "@/components/seo/json-ld";
import { ProductCards } from "@/components/products/product-card";
import { breadcrumbData } from "@/lib/seo/breadcrumbs";
import { offeringsListData } from "@/lib/seo/products";
import { getPublicSettings } from "@/builder/db/settings";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { CompanyCta } from "@/components/company/company-home";
import { Why } from "@/components/home/why";
import { getDictionary } from "@/lib/i18n";
import { localeHref, type Locale } from "@/lib/i18n/config";
import { alternatesFor } from "@/lib/i18n/metadata";
import type { Metadata } from "next";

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
 * OUAQT's two products side by side (components/products/product-card.tsx).
 * Prices are on the pricing page and on Mizan's own page, not here.
 */
export default async function ProductsPage(props: Props) {
  const params = await props.params;
  const dict = getDictionary(params.lang);
  const p = dict.productsPage;
  const settings = await getPublicSettings();

  return (
    <>
      <JsonLd data={breadcrumbData(params.lang, dict, [{ name: dict.nav.products, path: localeHref(params.lang, "/products") }])} />
      <JsonLd data={offeringsListData(params.lang, dict, settings)} />
      <Section className="page-top pb-10 sm:pb-14">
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
          <ProductCards dict={dict} lang={params.lang} />
        </Container>
      </Section>

      <Why dict={dict} />
      <CompanyCta
        dict={dict}
        lang={params.lang}
        primary={{ href: localeHref(params.lang, "/contact"), label: dict.companyHome.secondary }}
      />
    </>
  );
}
