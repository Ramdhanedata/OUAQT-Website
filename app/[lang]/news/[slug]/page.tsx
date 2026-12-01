import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { news, newsBySlug, newsCopy, newsDate } from "@/lib/data/news";
import { getDictionary } from "@/lib/i18n";
import { locales, localeHref, type Locale } from "@/lib/i18n/config";
import { alternatesFor, siteUrl } from "@/lib/i18n/metadata";
import { breadcrumbData } from "@/lib/seo/breadcrumbs";
import { pageMetadata } from "@/lib/seo/page-metadata";

type Props = { params: Promise<{ lang: Locale; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((lang) => news.map((entry) => ({ lang, slug: entry.slug })));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang, slug } = await props.params;
  const entry = newsBySlug(slug);
  if (!entry) return {};
  const metadata = pageMetadata(lang, getDictionary(lang), {
    title: `${entry.title[lang]} | OUAQT`,
    description: entry.summary[lang],
    alternates: alternatesFor(lang, `/news/${entry.slug}`),
  });
  /* A dated article in a share preview, not a plain page. */
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: "article", publishedTime: entry.date },
  };
}

/* One news entry, on its own page: the one a search finds and a link shares. */
export default async function NewsEntryPage(props: Props) {
  const { lang, slug } = await props.params;
  const entry = newsBySlug(slug);
  if (!entry) notFound();

  const dict = getDictionary(lang);
  const copy = newsCopy[lang];
  const base = siteUrl();
  const address = `${base}${localeHref(lang, `/news/${entry.slug}`)}`;

  const articleData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${address}#article`,
    headline: entry.title[lang],
    description: entry.summary[lang],
    datePublished: entry.date,
    dateModified: entry.date,
    inLanguage: lang,
    url: address,
    mainEntityOfPage: address,
    image: `${base}/og/${lang}.png`,
    articleBody: entry.body[lang].join("\n\n"),
    author: { "@id": `${base}/#business` },
    publisher: { "@id": `${base}/#business` },
    isPartOf: { "@id": `${base}/${lang}/news#blog` },
  };

  return (
    <>
      <JsonLd
        data={breadcrumbData(lang, dict, [
          { name: copy.nav, path: localeHref(lang, "/news") },
          { name: entry.title[lang], path: localeHref(lang, `/news/${entry.slug}`) },
        ])}
      />
      <JsonLd data={articleData} />
      <Section className="page-top">
        <Container>
          <article className="mx-auto max-w-3xl">
            <FadeIn>
              <Button href={localeHref(lang, "/news")} variant="ghost">
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
                {copy.back}
              </Button>
              <p className="mt-8 text-sm font-medium text-muted-foreground">
                <span className="text-app-gold-ink">{copy.topics[entry.topic]}</span>
                {" · "}
                <time dateTime={entry.date}>{newsDate(entry.date, lang)}</time>
              </p>
              <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">{entry.title[lang]}</h1>
              <p className="mt-6 text-lg leading-relaxed text-foreground">{entry.summary[lang]}</p>
            </FadeIn>
            <FadeIn delay={0.05}>
              <div className="mt-10 space-y-6">
                {entry.body[lang].map((paragraph) => (
                  <p key={paragraph} className="text-base leading-relaxed text-muted-foreground sm:text-lg">{paragraph}</p>
                ))}
              </div>
              <a
                href={localeHref(lang, entry.link.href)}
                className="mt-10 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background"
              >
                {entry.link.label[lang]}
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
              </a>
            </FadeIn>
          </article>
        </Container>
      </Section>
    </>
  );
}
