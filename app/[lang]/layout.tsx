import type { Metadata, Viewport } from "next";
import { Source_Serif_4, Cairo, Geist } from "next/font/google";
import "../globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PageTransition } from "@/components/motion/page-transition";
import { SiteVisits } from "@/components/site-visits";
import { getDictionary } from "@/lib/i18n";
import { isRtl, locales, type Locale } from "@/lib/i18n/config";
import { alternatesFor, siteUrl } from "@/lib/i18n/metadata";
import { organization } from "@/lib/data/contact";
import { founder } from "@/lib/data/founder";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { seoKeywords } from "@/lib/seo/keywords";

/*
 * The site reads in Geist, a clean modern sans with a variable weight axis,
 * so French and English sit beside the Arabic's Cairo, also a sans.
 *
 * Source Serif 4 stays loaded for the one thing that is the app's and not the
 * site's: the receipt drawn in the builder, which uses the app's own serif.
 * It is not preloaded, so a page that draws no receipt never fetches it.
 * To bring the serif back for the whole site, put `font-serif` back on
 * <body> below: nothing else changes.
 */
const sans = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin", "latin-ext"],
  variable: "--font-serif",
  display: "swap",
  preload: false,
});

/*
 * Arabic uses Cairo, a modern geometric Arabic sans, rather than a Naskh
 * serif. Pairing a Latin serif with an Arabic sans is deliberate: Naskh reads
 * as traditional and formal, while Cairo matches how contemporary brands in
 * the region actually set Arabic.
 *
 * TODO(adel): Tajawal and Almarai are near-identical alternatives. Changing
 * the import name here is the only edit needed to try one.
 */
const arabic = Cairo({
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
  // Not preloaded: Arabic subsets are heavy and English and French visitors
  // never render a single glyph from this face. It loads on demand on /ar.
  preload: false,
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
};

/* The phone's browser bar in the page's own ivory, see globals.css. */
export const viewport: Viewport = { themeColor: "#f0eee6" };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const lang = params.lang as Locale;
  const dict = getDictionary(lang);

  return {
    ...pageMetadata(lang, dict, {
      title: dict.meta.siteTitle,
      description: dict.meta.siteDescription,
      alternates: alternatesFor(lang, "/"),
    }),
    metadataBase: new URL(siteUrl()),
    applicationName: dict.common.brand,
    /*
     * Google ignores this tag; Bing and Yandex still read it a little. The
     * words that rank are the ones in titles, headings and body copy.
     */
    keywords: [...seoKeywords[lang]],
    /*
     * Google Search Console ownership check. Set GOOGLE_SITE_VERIFICATION in
     * Vercel to the content value of the HTML tag Search Console gives you,
     * then redeploy. The value is public by design; it is not a secret.
     * BING_SITE_VERIFICATION does the same for Bing Webmaster Tools.
     */
    verification: {
      ...(process.env.GOOGLE_SITE_VERIFICATION
        ? { google: process.env.GOOGLE_SITE_VERIFICATION }
        : {}),
      ...(process.env.BING_SITE_VERIFICATION
        ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
        : {}),
    },
  };
}

export default async function RootLayout(props: Props) {
  const params = await props.params;

  const {
    children
  } = props;

  if (!locales.includes(params.lang as Locale)) notFound();

  const lang = params.lang as Locale;
  const dict = getDictionary(lang);
  const rtl = isRtl(lang);

  /*
   * Structured data describing the business for search engines: an
   * Organization with its head office in Nouakchott, as the site states, and
   * Mauritania as the country it serves. Contact details, languages and what
   * it works on are included. Only verified links go in sameAs.
   */
  const base = siteUrl();
  const businessData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${base}/#business`,
    name: "OUAQT",
    alternateName: "وقت",
    url: `${base}/${lang}`,
    logo: `${base}/logo-ouaqt-dark-ink.png`,
    image: `${base}/og/${lang}.png`,
    description: dict.meta.siteDescription,
    email: organization.email,
    telephone: organization.whatsappUrl.replace("https://wa.me/", "+"),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: organization.whatsappUrl.replace("https://wa.me/", "+"),
      email: organization.email,
      availableLanguage: ["French", "Arabic", "English"],
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nouakchott",
      addressCountry: "MR",
    },
    areaServed: { "@type": "Country", name: "Mauritania" },
    knowsLanguage: ["fr", "ar", "en"],
    knowsAbout: [
      "Business management software",
      "Point of sale software",
      "Stock and inventory management",
      "Invoicing and accounting software",
      "Offline business software",
      "Mobile money payments (Bankily, Masrvi, SEDAD)",
      "Business process bottlenecks",
      "Custom business software",
      "Pharmacy point of sale and records",
      "Hotel billing",
      "Restaurant and bakery point of sale",
      "Transport management",
      "Workshop and warehouse management",
    ],
    founder: { "@type": "Person", "@id": `${base}/#founder`, name: founder.name, sameAs: [founder.linkedin] },
    /* The programs OUAQT makes, each described on its own page (lib/seo/products.ts). */
    brand: [
      { "@type": "Brand", name: "Diwan", url: `${base}/${lang}/diwan` },
      { "@type": "Brand", name: "Mizan", url: `${base}/${lang}/mizan` },
    ],
    sameAs: [organization.linkedin, organization.facebook],
  };

  /*
   * Names the site for Google, which otherwise shows the bare domain
   * ("ouaqt.com") above each result instead of "OUAQT".
   */
  const websiteData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${base}/#website`,
    name: "OUAQT",
    alternateName: ["وقت", "ouaqt.com"],
    url: `${base}/`,
    inLanguage: lang,
    publisher: { "@id": `${base}/#business` },
  };

  return (
    <html
      lang={lang}
      dir={rtl ? "rtl" : "ltr"}
      suppressHydrationWarning
      /* The font variables must live on <html>, not <body>. CSS custom
         properties inherit downward only, so declaring them on <body> left
         var(--font-arabic) empty for any rule targeting <html> and Arabic
         silently fell back to the Latin serif. */
      className={`${sans.variable} ${serif.variable} ${arabic.variable}`}
    >
      <body
        className={`${rtl ? "font-arabic" : "font-sans"} flex min-h-screen flex-col antialiased`}
      >
        {/* Marks the page as scripted before anything paints, so the scroll
            reveals only hide content when JavaScript can bring it back. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js")`,
          }}
        />
        <script
          type="application/ld+json"
          // "<" escaped so the JSON can never close the script tag.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessData).replace(/</g, "\\u003c"),
          }}
        />
        <JsonLd data={websiteData} />
        <Navbar
          dict={{ nav: dict.nav, common: dict.common }}
          lang={lang}
          products={{
            diwan: { tagline: dict.productsPage.diwan.tagline, discover: dict.productsPage.diwan.discover, download: dict.productsPage.diwan.download },
            mizan: { tagline: dict.productsPage.mizan.tagline, discover: dict.productsPage.mizan.discover, download: dict.productsPage.mizan.download },
          }}
        />
        <main className="flex-1 pt-16 sm:pt-20">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer dict={dict} lang={lang} />
        <SiteVisits lang={lang} />
      </body>
    </html>
  );
}
