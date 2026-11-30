import { pageMetadata } from "@/lib/seo/page-metadata";
import { packs, type Pack } from "@/app-ui/packs";
import { TradeDownload } from "@/components/builder/trade-download";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { organization } from "@/lib/data/contact";
import { builderTerms } from "@/lib/data/pricing";
import { getPublicSettings, installersFor, type Installers } from "@/builder/db/settings";
import { choosablePacks } from "@/builder/packs/opening";
import { isTester, TESTER_COOKIE } from "@/builder/admin/tester";
import { cookies } from "next/headers";
import { getBuilderCopy } from "@/builder/copy";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbData } from "@/lib/seo/breadcrumbs";
import { localisedAlternatesFor } from "@/lib/i18n/metadata";
import { localisedHref } from "@/lib/i18n/routes";
import { locales } from "@/lib/i18n/config";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ lang: Locale }>;
  searchParams?: Promise<{ pack?: string; serial?: string }>;
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const copy = getBuilderCopy(params.lang);
  const dict = getDictionary(params.lang);
  return pageMetadata(params.lang, dict, {
    title: `${copy.landing.title} | ${dict.common.brand}`,
    description: copy.landing.intro,
    alternates: localisedAlternatesFor(params.lang, "builder"),
  });
}

/*
 * Which packs are open, and the number behind the help button, are read here
 * rather than in the browser: the answer is the same for everybody, so it is
 * fetched once and cached for the whole site instead of once per owner.
 *
 * When settings cannot be read, no pack is open. Every business type then
 * shows "coming soon" and takes a phone number, which is the honest state of
 * a builder that cannot save anything anyway.
 */
export default async function BuilderPage(props: Props) {
  const searchParams = await props.searchParams;
  const params = await props.params;
  const settings = await getPublicSettings();

  /*
   * A browser that came through the admin area's test link also gets the
   * trades that are not open to owners yet. Everybody else sees the open
   * ones. Which is which: builder/packs/opening.ts.
   */
  const tester = isTester((await cookies()).get(TESTER_COOKIE)?.value);
  const enabled = choosablePacks(tester);

  /* ?pack=pharmacy, the way the four trade pages link here. */
  const asked = searchParams?.pack;
  const startPack = enabled.find((name) => name === asked) ?? null;


  const dict = getDictionary(params.lang);
  const copy = getBuilderCopy(params.lang);

  return (
    <>
    <JsonLd data={breadcrumbData(params.lang, dict, [{ name: copy.nav, path: localisedHref(params.lang, "builder") }])} />
    {/*
      * Since 2026-11-30 the website only asks the trade, then offers its
      * download; the shop's details, the phone and the password are asked by
      * Diwan itself on first start (/api/builder/register).
      */}
    <Section className="page-top pb-20 sm:pb-28">
      <Container>
        <TradeDownload
          lang={params.lang}
          copy={copy}
          downloads={dict.mizanPage}
          enabledPacks={enabled}
          startPack={startPack}
          trialDays={builderTerms(settings).trialDays}
          whatsapp={settings?.support_whatsapp ? `https://wa.me/${settings.support_whatsapp.replace(/\D/g, "")}` : organization.whatsappUrl}
          installers={Object.fromEntries(packs.map((pack) => [pack, installersFor(settings, pack)])) as Record<Pack, Installers>}
        />
      </Container>
    </Section>
    </>
  );
}
