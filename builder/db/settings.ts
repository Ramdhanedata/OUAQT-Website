import { z } from "zod";
import { supabaseAnonKey, supabaseConfigured, supabaseUrl } from "./env";

/*
 * The settings every page is allowed to read before anyone signs in.
 *
 * Read straight over HTTP rather than through the client library, because
 * that lets Next cache the answer: one request every few minutes for the
 * whole site, not one per visitor. The anon key is used, so the database
 * still decides what may be read. 0003 lists those keys by hand.
 *
 * Nothing in here has a fallback value. A trial length or a price invented in
 * the code is exactly the kind of thing that ends up contradicting the licence
 * a year later, so when the database cannot be reached the caller gets null
 * and leaves the sentence out.
 */

const HOW_OFTEN_TO_REREAD_SECONDS = 300; // not-a-rule: cache lifetime, not a business rule

const rows = z.array(z.object({ key: z.string(), value: z.unknown() }));

/* An integer of the smallest unit. 1500000 is 15 000 MRU. */
const money = z.number().int().nonnegative().nullable();

const publicSettings = z.object({
  trial_days: z.number().int().positive(),
  /* How long a lapsed annual licence keeps working before it goes read-only. */
  renewal_grace_days: z.number().int().nonnegative(),
  max_devices: z.number().int().positive(),
  support_whatsapp: z.string(),

  /* The builder track. */
  price_installation_builder_mru: money,
  price_annual_launch_mru: money,
  price_annual_standard_mru: money,
  price_quarterly_standard_mru: money,
  /* Six months, beside the year. See 0023: missing until it has run, and then simply not offered. */
  price_semiannual_launch_mru: money.default(null),
  price_semiannual_standard_mru: money.default(null),
  /*
   * A month, two months, and a launch price for three (0035). Empty until
   * the admin sets them, and missing before 0035 has run: either way that
   * length is not offered, and the pricing page says its price is coming.
   */
  price_quarterly_launch_mru: money.default(null),
  price_bimonthly_launch_mru: money.default(null),
  price_bimonthly_standard_mru: money.default(null),
  price_monthly_launch_mru: money.default(null),
  price_monthly_standard_mru: money.default(null),
  price_setup_visit_mru: money,
  price_extra_device_launch_mru: money,
  price_extra_device_standard_mru: money,

  /* The accompanied track. */
  price_installation_launch_mru: money,
  price_installation_standard_mru: money,
  price_perpetual_launch_mru: money,
  price_perpetual_standard_mru: money,

  /* Bespoke work, and the launch offer. */
  bespoke_maintenance_percent: z.number().nonnegative().nullable(),
  bespoke_maintenance_from_month: z.number().int().positive().nullable(),
  launch_clients_limit: z.number().int().positive().nullable(),
  launch_price_freeze_years: z.number().int().positive().nullable(),
  referral_free_months: z.number().int().nonnegative().nullable(),

  tutorial_video_windows_url: z.string(),
  tutorial_video_mac_url: z.string(),

  /* Where each trade downloads from, per system. Empty means not yet. See 0014. */
  installer_url_windows_pharmacy: z.string(),
  installer_url_mac_pharmacy: z.string(),
  installer_url_windows_bakery: z.string(),
  installer_url_mac_bakery: z.string(),
  installer_url_windows_restaurant: z.string(),
  installer_url_mac_restaurant: z.string(),
  installer_url_windows_warehouse: z.string(),
  installer_url_mac_warehouse: z.string(),
  installer_url_windows_shop: z.string(),
  installer_url_mac_shop: z.string(),
  installer_url_windows_hotel: z.string(),
  installer_url_mac_hotel: z.string(),
  installer_url_windows_transport: z.string(),
  installer_url_mac_transport: z.string(),
  /* Optional, so the site still reads its settings before 0033 reaches a database. */
  installer_url_windows_wash: z.string().default(""),
  installer_url_mac_wash: z.string().default(""),
  installer_url_windows_general: z.string(),
  installer_url_mac_general: z.string(),

  /*
   * Mizan, the second product (0042): paid once to activate, then by the
   * month, and its own two download addresses. Optional, so the site still
   * reads its settings before 0042 reaches a database; the Mizan page then
   * leaves the price out and says the download is coming.
   */
  price_mizan_monthly_mru: money.default(null),
  price_mizan_activation_mru: money.default(null),
  mizan_installer_windows_url: z.string().default(""),
  /* The Apple-chip Mac; the Intel Mac has its own since 0043. */
  mizan_installer_mac_url: z.string().default(""),
  mizan_installer_mac_intel_url: z.string().default(""),
  /*
   * Mizan's subscription lengths after its trial (0044), like Diwan's: the
   * month is price_mizan_monthly_mru above, these the longer ones. Empty is
   * "not offered", never free.
   */
  price_mizan_bimonthly_mru: money.default(null),
  price_mizan_quarterly_mru: money.default(null),
  price_mizan_semiannual_mru: money.default(null),
  price_mizan_annual_mru: money.default(null),
  /* How many computers one Mizan company may run on, all its members together (0045). */
  mizan_max_devices: z.number().int().positive().default(5),
  /* Mizan's own free trial, in days (0046). Diwan's is trial_days. */
  mizan_trial_days: z.number().int().positive().default(3),
});

export type PublicSettings = z.infer<typeof publicSettings>;

/*
 * Whether a set of values still reads as the public settings. The admin's
 * save asks this before it writes: one value of the wrong shape and every
 * page loses all its prices at once, since nothing here has a fallback.
 */
export function readsAsPublicSettings(values: Record<string, unknown>): boolean {
  return publicSettings.safeParse(values).success;
}

const publicKeys = Object.keys(publicSettings.shape);

/*
 * A way to run the builder before the database exists.
 *
 * Only consulted when Supabase is not configured at all, so it can never
 * quietly override a real setting in production, where the variable is unset.
 * It is a development convenience and it says so in .env.example.
 */
function developmentSettings(): PublicSettings | null {
  const raw = process.env.BUILDER_DEV_SETTINGS;
  if (!raw) return null;
  try {
    const parsed = publicSettings.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

/** Every public setting, or null when the database is unreachable or incomplete. */
export async function getPublicSettings(): Promise<PublicSettings | null> {
  if (!supabaseConfigured) return developmentSettings();

  const url = new URL("/rest/v1/settings", supabaseUrl);
  url.searchParams.set("select", "key,value");
  url.searchParams.set("key", `in.(${publicKeys.join(",")})`);

  let response: Response;
  try {
    response = await fetch(url, {
      headers: {
        apikey: supabaseAnonKey,
        authorization: `Bearer ${supabaseAnonKey}`,
      },
      next: { revalidate: HOW_OFTEN_TO_REREAD_SECONDS, tags: ["settings"] },
    });
  } catch {
    return null;
  }

  if (!response.ok) return null;

  const body = rows.safeParse(await response.json());
  if (!body.success) return null;

  const asObject = Object.fromEntries(body.data.map((r) => [r.key, r.value]));
  const parsed = publicSettings.safeParse(asObject);
  return parsed.success ? parsed.data : null;
}

/** How long the free trial runs, or null when settings cannot be read. */
export async function getTrialDays(): Promise<number | null> {
  return (await getPublicSettings())?.trial_days ?? null;
}

/** One trade's downloads, or nulls where there is nothing to download yet. */
/*
 * A Mac with an Apple chip has its own build, published beside the Intel one
 * in the same release: its address is the Intel one's with the other file
 * name, so the settings keep one Mac address per trade.
 */
export type Installers = { windows: string | null; mac: string | null; macApple: string | null };

const INTEL_FILE = "OUAQT-mac-x64.dmg";
const APPLE_FILE = "OUAQT-mac-arm64.dmg";

export function installersFor(
  settings: PublicSettings | null,
  pack: string
): Installers {
  if (!settings) return { windows: null, mac: null, macApple: null };
  const read = (key: string) => {
    const value = (settings as Record<string, unknown>)[key];
    return typeof value === "string" && value.trim() ? value.trim() : null;
  };
  const mac = read(`installer_url_mac_${pack}`);
  return {
    windows: read(`installer_url_windows_${pack}`),
    mac,
    macApple: mac && mac.endsWith(INTEL_FILE) ? mac.slice(0, -INTEL_FILE.length) + APPLE_FILE : null,
  };
}
