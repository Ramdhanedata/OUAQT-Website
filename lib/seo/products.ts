import { toMajor } from "@/app-ui/money";
import type { PublicSettings } from "@/builder/db/settings";
import type { Dictionary } from "@/lib/i18n";
import { localeHref, type Locale } from "@/lib/i18n/config";
import { siteUrl } from "@/lib/i18n/metadata";
import { softwareApplicationData } from "@/lib/seo/software-application";

/*
 * OUAQT's two programs and its custom work, described for search engines
 * each under its own name, so a search for "Mizan" or "logiciel de
 * comptabilité Mauritanie" can find the right page and show its price.
 *
 * Diwan's own description lives in software-application.ts, which the trade
 * pages share. Prices always come from settings, like the pages' own: no
 * figure is written here, and an unpriced program says nothing about price.
 */

export function mizanSoftwareData(lang: Locale, dict: Dictionary, settings: PublicSettings | null) {
  const base = siteUrl();
  const page = `${base}${localeHref(lang, "/mizan")}`;
  const monthly = settings?.price_mizan_monthly_mru ?? null;

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${base}/${lang}/mizan#software`,
    name: dict.nav.mizan,
    alternateName: lang === "ar" ? "Mizan" : "ميزان",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Accounting",
    operatingSystem: "Windows, macOS",
    description: dict.meta.mizanDescription,
    url: page,
    downloadUrl: `${page}#telecharger`,
    inLanguage: ["fr", "ar", "en"],
    featureList: dict.mizanPage.features.map((feature) => feature.title),
    publisher: { "@id": `${base}/#business` },
    ...(typeof monthly === "number" && monthly > 0
      ? {
          offers: {
            "@type": "Offer",
            url: `${page}#tarifs`,
            price: toMajor(monthly),
            priceCurrency: "MRU",
            availability: "https://schema.org/InStock",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: toMajor(monthly),
              priceCurrency: "MRU",
              referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
            },
            areaServed: { "@type": "Country", name: "Mauritania" },
          },
        }
      : {}),
  };
}

/* The custom work: a service, not a program, sold on a quote. */
export function customServiceData(lang: Locale, dict: Dictionary) {
  const base = siteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${base}/${lang}#custom`,
    name: dict.nav.custom,
    serviceType: "Custom business software development",
    description: dict.meta.projectsDescription,
    url: `${base}${localeHref(lang, "/projects")}`,
    provider: { "@id": `${base}/#business` },
    areaServed: { "@type": "Country", name: "Mauritania" },
    availableLanguage: ["French", "Arabic", "English"],
  };
}

/*
 * What OUAQT offers, as one list: on the home page and the products page,
 * so a search engine sees the company, its two programs and its custom
 * work together, each pointing at its own page.
 */
export function offeringsListData(lang: Locale, dict: Dictionary, settings: PublicSettings | null) {
  const diwan = softwareApplicationData(lang, dict, settings);
  const mizan = mizanSoftwareData(lang, dict, settings);
  const custom = customServiceData(lang, dict);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: dict.nav.products,
    /* Each item without its own @context: the list carries it. */
    itemListElement: [diwan, mizan, custom].map((described, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: Object.fromEntries(Object.entries(described).filter(([key]) => key !== "@context")),
    })),
  };
}
