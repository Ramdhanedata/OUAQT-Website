"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { macChip, machineOf } from "@/builder/ui/machine";
import type { MizanDownloads } from "@/lib/data/products";
import { countDownload } from "@/lib/site-count";
import { cn } from "@/lib/utils";

/*
 * Mizan's download buttons. The visitor's computer is read from the browser,
 * as at Diwan's step 4, and its installer comes first as the big button; the
 * other versions stay underneath, because the company's computer is not
 * always the one reading the page.
 *
 * A Mac's chip is asked of the browser too. When it will not say, both Mac
 * buttons are shown side by side with their years, so the owner can tell.
 * Rendered first with no guess at all (the server cannot know the visitor's
 * computer), then the guess is applied in the browser.
 */

type Kind = "windows" | "macApple" | "macIntel";

export type DownloadsCopy = {
  windows: string;
  macApple: string;
  macIntel: string;
  windowsHint: string;
  macAppleHint: string;
  macIntelHint: string;
  forThisComputer: string;
  otherVersions: string;
  onPhone: string;
  unsignedNote: string;
};

export function MizanDownloadButtons({
  files,
  copy,
  onDownload,
  countAs,
}: {
  files: MizanDownloads;
  copy: DownloadsCopy;
  /* Called as a download starts, for the company's account to mark it (the software then opens by itself). */
  onDownload?: (platform: "windows" | "mac") => void;
  /* Count each press as a download of this product in the admin's figures. Diwan's page counts its own. */
  countAs?: "mizan";
}) {
  const pressed = (platform: "windows" | "mac") => {
    if (countAs) countDownload(platform, countAs);
    onDownload?.(platform);
  };
  const [best, setBest] = useState<Kind | null>(null);
  const [phone, setPhone] = useState(false);

  useEffect(() => {
    const machine = machineOf();
    if (machine === "phone") setPhone(true);
    if (machine === "windows") setBest("windows");
    if (machine === "mac") {
      void macChip().then((chip) => {
        if (chip === "apple") setBest("macApple");
        else if (chip === "intel") setBest("macIntel");
      });
    }
  }, []);

  const all: { kind: Kind; url: string | null; label: string; hint: string }[] = [
    { kind: "windows", url: files.windows, label: copy.windows, hint: copy.windowsHint },
    { kind: "macApple", url: files.macApple, label: copy.macApple, hint: copy.macAppleHint },
    { kind: "macIntel", url: files.macIntel, label: copy.macIntel, hint: copy.macIntelHint },
  ];
  const available = all.filter((item) => item.url);
  const first = available.find((item) => item.kind === best) ?? null;
  const rest = available.filter((item) => item !== first);

  return (
    <div className="mt-6">
      {phone ? <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{copy.onPhone}</p> : null}

      {first ? (
        <a
          href={first.url!}
          onClick={() => pressed(first.kind === "windows" ? "windows" : "mac")}
          className="flex items-center gap-4 rounded-2xl bg-foreground px-6 py-4 text-background transition hover:opacity-90"
        >
          <Download className="h-5 w-5 shrink-0" />
          <span className="flex flex-col">
            <span className="text-xs uppercase tracking-wide opacity-70">{copy.forThisComputer}</span>
            <span className="text-base font-semibold">{first.label}</span>
            <span className="text-sm opacity-70">{first.hint}</span>
          </span>
        </a>
      ) : null}

      {rest.length > 0 ? (
        <>
          {first ? <p className="mb-3 mt-6 text-sm font-medium text-muted-foreground">{copy.otherVersions}</p> : null}
          <div className={cn("grid gap-3", first ? "sm:grid-cols-2" : "sm:grid-cols-3")}>
            {rest.map((item) => (
              <a
                key={item.kind}
                href={item.url!}
                onClick={() => pressed(item.kind === "windows" ? "windows" : "mac")}
                className="flex items-start gap-3 rounded-xl border border-border px-4 py-3 text-foreground transition hover:border-foreground"
              >
                <Download className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="flex flex-col">
                  <span className="text-sm font-semibold">{item.label}</span>
                  <span className="text-xs text-muted-foreground">{item.hint}</span>
                </span>
              </a>
            ))}
          </div>
        </>
      ) : null}

      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{copy.unsignedNote}</p>
    </div>
  );
}
