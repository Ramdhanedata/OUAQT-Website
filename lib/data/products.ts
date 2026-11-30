import { toMajor } from "@/app-ui/money";
import type { PublicSettings } from "@/builder/db/settings";
import { formatPrice } from "@/lib/data/pricing";
import type { Locale } from "@/lib/i18n/config";

/*
 * The prices the Mizan page shows, read from settings like every
 * other price on the site. Null means nobody has set it, or the database
 * could not be read, and the page leaves the figure out rather than invent one.
 */

/** Mizan's two prices, or null unless both are set: half a price is worse than none. */
/*
 * What Mizan's page says it costs: its free trial and its month (0046: no
 * activation fee). Null until the month has a price: a figure is never made up.
 */
export function mizanPrices(settings: PublicSettings | null, lang: Locale): { trial: string; monthly: string } | null {
  if (!settings || settings.price_mizan_monthly_mru === null) return null;
  const days = settings.mizan_trial_days;
  const trial = lang === "ar" ? `${days} ${days === 1 ? "يوم" : days === 2 ? "يومان" : days <= 10 ? "أيام" : "يوما"}` : lang === "en" ? `${days}-day` : `${days} jours`;
  return { trial, monthly: formatPrice(toMajor(settings.price_mizan_monthly_mru), lang) };
}

export type MizanDownloads = { windows: string | null; macApple: string | null; macIntel: string | null };

/** Mizan's download addresses, one per kind of computer. An empty one is "not yet", never a broken link. */
export function mizanDownloads(settings: PublicSettings | null): MizanDownloads {
  const usable = (url: string | undefined) => (url && /^https:\/\//i.test(url.trim()) ? url.trim() : null);
  return {
    windows: usable(settings?.mizan_installer_windows_url),
    macApple: usable(settings?.mizan_installer_mac_url),
    macIntel: usable(settings?.mizan_installer_mac_intel_url),
  };
}
