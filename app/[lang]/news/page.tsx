import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { news, newsCopy, newsDate } from "@/lib/data/news";
import { getDictionary } from "@/lib/i18n";
import { localeHref, type Locale } from "@/lib/i18n/config";
import { alternatesFor, siteUrl } from "@/lib/i18n/metadata";
import { breadcrumbData } from "@/lib/seo/breadcrumbs";
import { pageMetadata } from "@/lib/seo/page-metadata";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang } = await props.params;
  const copy = newsCopy[lang];
  const metadata = pageMetadata(lang, getDictionary(lang), {
    title: copy.title,
    description: copy.description,
    alternates: alternatesFor(lang, "/news"),
  });
  /* The feed, announced so readers and search engines find it from the page. */
  return {
    ...metadata,
    alternates: { ...metadata.alternates, types: { "application/rss+xml": [{ url: localeHref(lang, "/news/rss.xml"), title: copy.feedTitle }] } },
  };
}

/*
 * OUAQT's news, newest first (lib/data/news.ts). Each entry links to its own
 * page, which is the one a search finds.
 */
export default async function NewsPage(props: Props) {
  const { lang } = await props.params;
  const dict = getDictionary(lang);
  const copy = newsCopy[lang];
  const base = siteUrl();

  const listData = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${base}/${lang}/news#blog`,
    name: copy.feedTitle,
    url: `${base}${localeHref(lang, "/news")}`,
    inLanguage: lang,
    publisher: { "@id": `${base}/#business` },
    blogPost: news.map((entry) => ({
      "@type": "BlogPosting",
      headline: entry.title[lang],
      datePublished: entry.date,
      url: `${base}${localeHref(lang, `/news/${entry.slug}`)}`,
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbData(lang, dict, [{ name: copy.nav, path: localeHref(lang, "/news") }])} />
      <JsonLd data={listData} />
      <Section className="page-top pb-10 sm:pb-14">
        <Container>
          <FadeIn>
            <p className="eyebrow">{copy.eyebrow}</p>
            <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">{copy.heading}</h1>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{copy.intro}</p>
          </FadeIn>
        </Container>
      </Section>

      <Section className="pt-0 sm:pt-0">
        <Container>
          <ol className="grid gap-5">
            {news.map((entry, index) => (
              <li key={entry.slug}>
                <FadeIn delay={Math.min(index, 3) * 0.05}>
                  <article className="rounded-3xl border border-border bg-surface p-6 transition-colors hover:border-foreground/30 sm:p-8">
                    <p className="text-sm font-medium text-muted-foreground">
                      <span className="text-app-gold-ink">{copy.topics[entry.topic]}</span>
                      {" · "}
                      <time dateTime={entry.date}>{newsDate(entry.date, lang)}</time>
                    </p>
                    <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
                      <Link href={localeHref(lang, `/news/${entry.slug}`)} className="hover:underline">
                        {entry.title[lang]}
                      </Link>
                    </h2>
                    <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{entry.summary[lang]}</p>
                    <Link
                      href={localeHref(lang, `/news/${entry.slug}`)}
                      className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-foreground underline decoration-border underline-offset-4"
                    >
                      {copy.readMore}
                      <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
                    </Link>
                  </article>
                </FadeIn>
              </li>
            ))}
          </ol>
        </Container>
      </Section>
    </>
  );
}
