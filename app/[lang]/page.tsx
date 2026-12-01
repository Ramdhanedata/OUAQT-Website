import { CompanyCta, CompanyHero, CompanyProducts } from "@/components/company/company-home";
import { CustomPath } from "@/components/home/custom-path";
import { Why } from "@/components/home/why";
import { JsonLd } from "@/components/seo/json-ld";
import { getPublicSettings } from "@/builder/db/settings";
import { offeringsListData } from "@/lib/seo/products";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

/*
 * The home page of a company with two products and a line of custom work.
 *
 * OUAQT first: who it makes software for. Then the products side by side,
 * Diwan for shops and Mizan for companies, each with its own page. Then what
 * every OUAQT program shares (offline, data at home, local payment, a team
 * that answers), the custom work where it all started, and a last word.
 *
 * What used to be this page, Diwan's trades, demo and prices, is now Diwan's
 * own page: app/[lang]/diwan.
 */
export default async function Home(props: { params: Promise<{ lang: Locale }> }) {
  const params = await props.params;
  const dict = getDictionary(params.lang);
  const settings = await getPublicSettings();

  return (
    <>
      {/* The two programs and the custom work, each under its own name, for search engines. */}
      <JsonLd data={offeringsListData(params.lang, dict, settings)} />
      <CompanyHero dict={dict} lang={params.lang} />
      <CompanyProducts dict={dict} lang={params.lang} />
      <Why dict={dict} />
      <CustomPath dict={dict} lang={params.lang} />
      <CompanyCta dict={dict} lang={params.lang} />
    </>
  );
}
