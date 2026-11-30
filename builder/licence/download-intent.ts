import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";

/*
 * The trade chosen on the website, carried to the app it downloaded (0046).
 *
 * A download leaves a note against a hash of the connection it came from,
 * the same place hash the nearby activation uses (activation-token.ts), with
 * nothing personal in it: the trade and the kind of computer. Diwan asks for
 * it on first start and opens its account screen on that trade. A note older
 * than a day is no longer read; with none, the app simply asks the trade.
 */

const KEEP_HOURS = 24; // not-a-rule: long enough to download today and install tonight

export async function noteDownload(admin: SupabaseClient, place: string, pack: string, platform: string | null): Promise<void> {
  await admin.from("download_intents").insert({ place_hash: place, pack, platform });
  /* Older notes from anywhere are of no use to anyone. */
  await admin.from("download_intents").delete().lt("created_at", new Date(Date.now() - KEEP_HOURS * 3_600_000).toISOString());
}

export async function lastDownload(admin: SupabaseClient, place: string, platform: string | null): Promise<string | null> {
  const since = new Date(Date.now() - KEEP_HOURS * 3_600_000).toISOString();
  const { data } = await admin
    .from("download_intents")
    .select("pack, platform")
    .eq("place_hash", place)
    .gte("created_at", since)
    .order("created_at", { ascending: false })
    .limit(5);
  const rows = (data ?? []) as { pack: string; platform: string | null }[];
  /* This kind of computer's download first, then any from the same connection. */
  return (rows.find((row) => row.platform === platform) ?? rows[0])?.pack ?? null;
}
