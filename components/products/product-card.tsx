import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";
import { DiwanMark, MizanMark } from "@/components/product-logo";
import type { Dictionary } from "@/lib/i18n";
import { localeHref, type Locale } from "@/lib/i18n/config";
import { localisedHref } from "@/lib/i18n/routes";
import type { ReactNode } from "react";

/*
 * One card per product: its mark, its name, who it is for and what it does,
 * then Discover and Download. Used on the home page and the Products page, so
 * both introduce the products the same way.
 *
 * Diwan downloads at the end of the builder, after the owner has set up his
 * business, so its Download opens the builder. Mizan's opens the download
 * block of its own page.
 */
function ProductCard({
  mark,
  name,
  tagline,
  body,
  discover,
  download,
}: {
  mark: ReactNode;
  name: string;
  tagline: string;
  body: string;
  discover: { href: string; label: string };
  download: { href: string; label: string };
}) {
  return (
    <FadeIn>
      <article className="flex h-full flex-col rounded-3xl border border-border bg-surface p-6 sm:p-8">
        <div className="flex items-center gap-4">
          {mark}
          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-foreground">{name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{tagline}</p>
          </div>
        </div>
        <p className="mt-6 flex-1 leading-relaxed text-muted-foreground">{body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={discover.href} variant="outline">
            {discover.label}
          </Button>
          <Button href={download.href} variant="primary">
            {download.label}
          </Button>
        </div>
      </article>
    </FadeIn>
  );
}

export function ProductCards({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const p = dict.productsPage;
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <ProductCard
        mark={<DiwanMark className="h-16 w-16" />}
        name={dict.nav.builder}
        tagline={p.diwan.tagline}
        body={p.diwan.body}
        discover={{ href: localeHref(lang, "/diwan"), label: p.diwan.discover }}
        download={{ href: localisedHref(lang, "builder"), label: p.diwan.download }}
      />
      <ProductCard
        mark={<MizanMark className="h-16 w-16" />}
        name={dict.nav.mizan}
        tagline={p.mizan.tagline}
        body={p.mizan.body}
        discover={{ href: localeHref(lang, "/mizan"), label: p.mizan.discover }}
        download={{ href: `${localeHref(lang, "/mizan")}#telecharger`, label: p.mizan.download }}
      />
    </div>
  );
}
