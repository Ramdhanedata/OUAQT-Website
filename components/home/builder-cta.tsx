import { CtaBand, CtaBandLink } from "@/components/ui/cta-band";
import type { Dictionary } from "@/lib/i18n";
import { localeHref, type Locale } from "@/lib/i18n/config";
import { localisedHref } from "@/lib/i18n/routes";

/* Diwan's last word: build the software now, or talk to us first. The site's shared closing panel. */
export function BuilderCta({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const home = dict.builderHome;

  return (
    <CtaBand
      heading={home.ctaHeading}
      body={home.ctaBody}
      primary={{ href: localisedHref(lang, "builder"), label: home.ctaButton }}
      whatsapp={home.ctaWhatsapp}
      footnote={<CtaBandLink href={localeHref(lang, "/contact")}>{home.ctaTalk}</CtaBandLink>}
    />
  );
}
