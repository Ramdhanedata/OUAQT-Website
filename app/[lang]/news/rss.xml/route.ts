import { news, newsCopy } from "@/lib/data/news";
import { isLocale, localeHref, locales } from "@/lib/i18n/config";
import { siteUrl } from "@/lib/i18n/metadata";

/*
 * OUAQT's news as an RSS feed, one per language (/fr/news/rss.xml), for
 * feed readers and the search engines that read feeds to find new pages.
 */

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

export async function GET(_request: Request, props: { params: Promise<{ lang: string }> }) {
  const { lang } = await props.params;
  if (!isLocale(lang)) return new Response("Not found", { status: 404 });

  const base = siteUrl();
  const copy = newsCopy[lang];
  const items = news
    .map((entry) => {
      const link = `${base}${localeHref(lang, `/news/${entry.slug}`)}`;
      return [
        "<item>",
        `<title>${escape(entry.title[lang])}</title>`,
        `<link>${link}</link>`,
        `<guid isPermaLink="true">${link}</guid>`,
        `<pubDate>${new Date(`${entry.date}T09:00:00Z`).toUTCString()}</pubDate>`,
        `<description>${escape(entry.summary[lang])}</description>`,
        "</item>",
      ].join("");
    })
    .join("\n");

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${escape(copy.feedTitle)}</title>
<link>${base}${localeHref(lang, "/news")}</link>
<atom:link href="${base}${localeHref(lang, "/news/rss.xml")}" rel="self" type="application/rss+xml"/>
<description>${escape(copy.description)}</description>
<language>${lang}</language>
${items}
</channel>
</rss>`;

  return new Response(feed, {
    headers: { "content-type": "application/rss+xml; charset=utf-8", "cache-control": "public, max-age=3600" },
  });
}
