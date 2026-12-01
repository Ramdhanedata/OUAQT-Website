import { toMinor } from "@/app-ui/money";
import type { PublicSettings } from "@/builder/db/settings";
import { priceFor, type Plan, type Price } from "@/builder/payment/pricing";
import type { Locale } from "@/lib/i18n/config";

/*
 * The OUAQT price book. Every price on the site comes from this file, and the
 * same figures apply to every packaged product. There are deliberately no
 * per-product tables and no size tiers.
 *
 * Retiring the launch offer: set `launchOffer.active` to false. The standard
 * figures then render alone, with no strikethrough and no launch wording,
 * everywhere on the site.
 */

export type PriceLine = {
  /** What every client pays once the launch offer closes. A real price. */
  standard: number;
  /** What the first clients pay while the launch offer is open. */
  launch: number;
};

type PriceBook = {
  currency: "MRU";
  launchOffer: {
    active: boolean;
    /** How many clients the launch offer is open to. */
    clients: number;
    /** Years the launch annual licence price stays frozen. A price freeze, not a contract length. */
    freezeYears: number;
  };
  /** Installation, training and data migration. Paid once. */
  installation: PriceLine;
  /** Renews each year by tacite reconduction, cancellable before renewal. */
  annualLicence: PriceLine;
  /** Per year, for each device beyond `devicesIncluded`. */
  extraDevice: PriceLine;
  /** Paid once, installation included. Service for `perpetualServiceMonths` only. */
  perpetualLicence: PriceLine;
  /** Devices at the same site covered by any licence, replacements included. */
  devicesIncluded: number;
  perpetualServiceMonths: number;
  /** Bespoke builds are quoted on days of work, so only maintenance terms live here. */
  bespoke: {
    maintenancePercent: number;
    maintenanceFromMonth: number;
  };
  /**
   * Sectors named in the "current pricing covers" line that have a case study,
   * so the name links to it. Sectors without one appear as plain text.
   */
  coveredProducts: readonly {
    key: "pharmacy" | "hotel" | "transport" | "restaurant";
    slug: string;
  }[];
};

/*
 * Mizan: each computer beyond the subscription's limit (mizan_max_devices in
 * settings) is paid on top, in whole ouguiyas a month. Adel's figure of
 * 30 November 2026.
 */
export const mizanExtraComputer = 700;

export const pricing: PriceBook = {
  currency: "MRU",
  launchOffer: {
    active: true,
    clients: 100,
    freezeYears: 3,
  },
  installation: { standard: 30_000, launch: 25_000 },
  annualLicence: { standard: 18_000, launch: 15_000 },
  /* One price for everyone since 2026-11-06 (Adel), like the builder track's. */
  extraDevice: { standard: 3_000, launch: 3_000 },
  perpetualLicence: { standard: 110_000, launch: 95_000 },
  /* Two since September 2026 (was three): the same count as the builder track. */
  devicesIncluded: 2,
  perpetualServiceMonths: 12,
  bespoke: {
    maintenancePercent: 18,
    maintenanceFromMonth: 13,
  },
  coveredProducts: [
    { key: "pharmacy", slug: "pharmacy-pos" },
    { key: "hotel", slug: "hotel-operations" },
    { key: "transport", slug: "transport-manifests" },
    { key: "restaurant", slug: "restaurant-pos" },
  ],
};

/*
 * The builder track's list prices, in whole ouguiyas: the figures decided on
 * 2026-09-20 and 2026-09-25 (migrations 0004 and 0023).
 *
 * The settings table is still where these are changed. This list is only what
 * a visitor sees when settings cannot be read or a price in them is empty, so
 * the pricing pages never fall back to "price coming soon" for a price that
 * has in fact been decided. The payment page does not read it.
 *
 * The extra device (3 000, one price) and the setup visit (5 000) are Adel's
 * figures of 2026-11-06 (migrations 0035, 0036, 0038).
 *
 * The month, two months and three months were repriced on 2026-12-01
 * (website audit) so that a longer length never costs more a month than a
 * shorter one. Launch: 1 500, 2 800, 4 000, 7 500, 15 000. Standard: 1 800,
 * 3 500, 5 100, 9 000, 18 000. The same figures go into the admin settings.
 */
const builderList: Record<Plan, { standard: number | null; launch: number | null }> = {
  annual: pricing.annualLicence,
  semiannual: { standard: 9_000, launch: 7_500 },
  quarterly: { standard: 5_100, launch: 4_000 },
  bimonthly: { standard: 3_500, launch: 2_800 },
  monthly: { standard: 1_800, launch: 1_500 },
  perpetual: pricing.perpetualLicence,
  extra_device: { standard: 3_000, launch: null },
  setup_visit: { standard: 5_000, launch: null },
};

/*
 * The builder licence's other published terms, decided alongside the prices
 * (migrations 0002, 0006 and 0011). Like the list above, only what the
 * marketing and legal pages print when settings cannot be read, so they never
 * show a blank where a number belongs. The licence API still reads settings.
 */
const builderListedTerms = { trialDays: 30, graceDays: 30, devices: 2 };

export function builderTerms(settings: PublicSettings | null) {
  return {
    trialDays: settings?.trial_days ?? builderListedTerms.trialDays,
    graceDays: settings?.renewal_grace_days ?? builderListedTerms.graceDays,
    devices: settings?.max_devices ?? builderListedTerms.devices,
  };
}

/*
 * One builder price as the marketing pages show it: from settings when they
 * hold it, otherwise from the list above. Amounts are in the smallest unit,
 * like everything priceFor returns.
 */
export function shownPrice(
  plan: Plan,
  settings: PublicSettings | null,
  launchClient: boolean
): Price {
  const fromSettings = settings ? priceFor(plan, settings, launchClient) : null;
  if (fromSettings && fromSettings.amount !== null) return fromSettings;

  const listed = builderList[plan];
  const amount = launchClient && listed.launch !== null ? listed.launch : listed.standard;
  return {
    plan,
    amount: amount === null ? null : toMinor(amount),
    standard: listed.standard === null ? null : toMinor(listed.standard),
    launch: launchClient && listed.launch !== null,
  };
}

/*
 * Thousands separators by locale. French uses a space, English a comma, and
 * Arabic keeps Western digits with the comma the Arabic pages already use.
 *
 * The French space is U+00A0, a no-break space, written as an escape so no
 * invisible character sits in the source. It stops "18" and "000 MRU" landing
 * on different lines on a phone. Formatting by hand rather than through Intl
 * keeps the output identical on every server and browser.
 */
const groupSeparator: Record<Locale, string> = {
  fr: " ",
  en: ",",
  ar: ",",
};

const NBSP = " ";

export function formatNumber(value: number, locale: Locale): string {
  return String(Math.round(value)).replace(
    /\B(?=(\d{3})+(?!\d))/g,
    groupSeparator[locale]
  );
}

/*
 * How the currency is written. French and English use the ISO code. Arabic
 * spells out the new ouguiya, which is what MRU denotes, so the Arabic pages
 * carry no Latin letters and cannot be read as the old ouguiya.
 */
export const currencyLabel: Record<Locale, string> = {
  fr: pricing.currency,
  en: pricing.currency,
  ar: "أوقية جديدة",
};

export function formatPrice(value: number, locale: Locale): string {
  return `${formatNumber(value, locale)}${NBSP}${currencyLabel[locale]}`;
}

export function formatPercent(value: number, locale: Locale): string {
  return locale === "fr" ? `${value}${NBSP}%` : `${value}%`;
}

/** Values the pricing copy interpolates, so no term is typed into a translation. */
export function pricingTerms(locale: Locale): Record<string, string | number> {
  return {
    clients: pricing.launchOffer.clients,
    years: pricing.launchOffer.freezeYears,
    devices: pricing.devicesIncluded,
    builderDevices: builderListedTerms.devices,
    months: pricing.perpetualServiceMonths,
    rate: formatPercent(pricing.bespoke.maintenancePercent, locale),
    month: pricing.bespoke.maintenanceFromMonth,
  };
}
