import { packs, type Pack } from "@/app-ui/packs";
import { BuilderCta } from "@/components/home/builder-cta";
import { BuilderFaq } from "@/components/home/builder-faq";
import { BuilderHero } from "@/components/home/builder-hero";
import { BuilderImpact } from "@/components/home/builder-impact";
import { BuilderProduct } from "@/components/home/builder-product";
import { DeviceTour, type TourCopy } from "@/components/home/device-tour";
import { Features } from "@/components/home/features";
import { PricingTeaser } from "@/components/home/pricing-teaser";
import { Trades } from "@/components/home/trades";
import { Why } from "@/components/home/why";
import { JsonLd } from "@/components/seo/json-ld";
import { StickyCta } from "@/components/sticky-cta";
import { getBuilderCopy } from "@/builder/copy";
import { builderTerms } from "@/lib/data/pricing";
import { getPublicSettings } from "@/builder/db/settings";
import { getLaunchOffer } from "@/builder/payment/launch";
import { openPacks } from "@/builder/packs/opening";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { localisedHref, packRouteId } from "@/lib/i18n/routes";
import { softwareApplicationData } from "@/lib/seo/software-application";
import type { Dictionary } from "@/lib/i18n";
import { alternatesFor } from "@/lib/i18n/metadata";
import { pageMetadata } from "@/lib/seo/page-metadata";
import type { Metadata } from "next";

/* The tour's own words, so the whole dictionary does not travel to the browser with it. */
function tourCopy(dict: Dictionary): TourCopy {
  const { tourEyebrow, tourHeading, tourBody, tourSteps, tourPause, tourPlay, tourTogetherHeading, tourTogether } = dict.builderHome;
  return { tourEyebrow, tourHeading, tourBody, tourSteps, tourPause, tourPlay, tourTogetherHeading, tourTogether };
}

export async function generateMetadata(props: { params: Promise<{ lang: Locale }> }): Promise<Metadata> {
  const params = await props.params;
  const dict = getDictionary(params.lang);
  return pageMetadata(params.lang, dict, {
    title: dict.meta.diwanTitle,
    description: dict.meta.diwanDescription,
    alternates: alternatesFor(params.lang, "/diwan"),
  });
}

/*
 * Diwan's own page: what used to be the whole home page, when OUAQT had one
 * product. What it is, which trades it serves (each one a way straight in),
 * the software itself running, what it does, why a small business can trust
 * it and what it costs, then the questions people ask.
 *
 * Which trades are open and how long the trial runs are read from settings,
 * so this page follows the admin area rather than a deploy.
 */
export default async function DiwanPage(props: { params: Promise<{ lang: Locale }> }) {
  const params = await props.params;
  const dict = getDictionary(params.lang);
  const settings = await getPublicSettings();
  const offer = await getLaunchOffer();

  /* Which trades are open: builder/packs/opening.ts. */
  const enabled = openPacks();

  /*
   * An open trade goes straight into the builder with the trade already
   * chosen: one tap from the home page to the shop's name. Its own page,
   * which is what a search finds, sits beside it as a second link for the
   * owner who wants to read before he starts.
   */
  const builder = localisedHref(params.lang, "builder");
  const packHrefs = Object.fromEntries(
    packs.map((pack) => [pack, `${builder}?pack=${pack}`])
  ) as Record<Pack, string>;
  const packPages = Object.fromEntries(
    packs.map((pack) => [pack, localisedHref(params.lang, packRouteId(pack))])
  ) as Record<Pack, string>;

  return (
    <>
      <JsonLd data={softwareApplicationData(params.lang, dict, settings)} />
      <BuilderHero dict={dict} lang={params.lang} trialDays={builderTerms(settings).trialDays} />
      <BuilderImpact dict={dict} trialDays={builderTerms(settings).trialDays} />
      {/*
        * The trades straight after the promise: choosing one is the builder's
        * first step, so the home page takes it. One tap here, the shop's name
        * there, and the software is ready.
        */}
      <Trades dict={{ builderHome: dict.builderHome, packLabels: dict.packLabels }} enabledPacks={enabled} packHrefs={packHrefs} packPages={packPages} />
      <DeviceTour home={tourCopy(dict)} lang={params.lang} />
      <BuilderProduct dict={dict} lang={params.lang} demoPacks={enabled.length > 0 ? enabled : [...packs]} />
      <Features dict={dict} />
      <Why dict={dict} />
      <PricingTeaser dict={dict} lang={params.lang} settings={settings} offer={offer} />
      <BuilderFaq dict={dict} />
      <BuilderCta dict={dict} lang={params.lang} />
      <StickyCta href={builder} label={getBuilderCopy(params.lang).nav} />
    </>
  );
}
