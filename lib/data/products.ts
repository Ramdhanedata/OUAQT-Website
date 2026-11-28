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
export function mizanPrices(settings: PublicSettings | null, lang: Locale): { activation: string; monthly: string } | null {
  if (!settings || settings.price_mizan_activation_mru === null || settings.price_mizan_monthly_mru === null) return null;
  return {
    activation: formatPrice(toMajor(settings.price_mizan_activation_mru), lang),
    monthly: formatPrice(toMajor(settings.price_mizan_monthly_mru), lang),
  };
}

/** Mizan's download addresses. An empty one is "not yet", never a broken link. */
export function mizanDownloads(settings: PublicSettings | null): { windows: string | null; mac: string | null } {
  const usable = (url: string | undefined) => (url && /^https:\/\//i.test(url.trim()) ? url.trim() : null);
  return { windows: usable(settings?.mizan_installer_windows_url), mac: usable(settings?.mizan_installer_mac_url) };
}
