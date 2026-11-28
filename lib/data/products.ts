import { toMajor } from "@/app-ui/money";
import type { PublicSettings } from "@/builder/db/settings";
import { formatPrice } from "@/lib/data/pricing";
import type { Locale } from "@/lib/i18n/config";

/*
 * The prices the Products and Mizan pages show, read from settings like every
 * other price on the site. Null means nobody has set it, or the database
 * could not be read, and the page leaves the figure out rather than invent one.
 */

/** Diwan's price for one month: the launch price when there is one, else the standard one. */
export function diwanMonthly(settings: PublicSettings | null, lang: Locale): string | null {
  const minor = settings ? settings.price_monthly_launch_mru ?? settings.price_monthly_standard_mru : null;
  return minor === null ? null : formatPrice(toMajor(minor), lang);
}

/** Mizan's two prices, or null unless both are set: half a price is worse than none. */
export function mizanPrices(settings: PublicSettings | null, lang: Locale): { activation: string; monthly: string } | null {
  if (!settings || settings.price_mizan_activation_mru === null || settings.price_mizan_monthly_mru === null) return null;
  return {
    activation: formatPrice(toMajor(settings.price_mizan_activation_mru), lang),
    monthly: formatPrice(toMajor(settings.price_mizan_monthly_mru), lang),
  };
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
