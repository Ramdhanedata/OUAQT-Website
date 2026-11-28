"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/lib/i18n";
import { localeHref, type Locale } from "@/lib/i18n/config";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { DiwanMark, MizanMark } from "@/components/product-logo";
import { localisedHref } from "@/lib/i18n/routes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useRef, useState } from "react";

/* What the products menu says about each product, from productsPage. */
export type NavProduct = { tagline: string; discover: string; download: string };

/* Only the groups it reads: a client component's props travel to every page. */
export function Navbar({
  dict,
  lang,
  products,
}: {
  dict: Pick<Dictionary, "nav" | "common">;
  lang: Locale;
  products: { diwan: NavProduct; mizan: NavProduct };
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const productsArea = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  /* The products page is the action button: the visitor chooses Diwan or Mizan there. */
  const productsHref = localeHref(lang, "/products");
  const action = { href: productsHref, label: dict.nav.productsButton };

  /*
   * "Produits" first, which opens the two products rather than going
   * anywhere, then the custom work and the company. "Accueil" is not here:
   * the logo goes home. Pricing sits on each product's page and in the footer.
   */
  const productCards = [
    { key: "diwan", Mark: DiwanMark, name: dict.nav.builder, href: localeHref(lang, "/diwan"), download: localisedHref(lang, "builder"), copy: products.diwan },
    { key: "mizan", Mark: MizanMark, name: dict.nav.mizan, href: localeHref(lang, "/mizan"), download: `${localeHref(lang, "/mizan")}#telecharger`, copy: products.mizan },
  ];
  const links = [
    { href: "/#sur-mesure", label: dict.nav.custom },
    { href: "/projects", label: dict.nav.projects },
    { href: "/about", label: dict.nav.about },
    { href: "/contact", label: dict.nav.contact },
  ];

  const onProducts = pathname === productsHref;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  /* The products panel closes on a click outside it, and on Escape. */
  useEffect(() => {
    if (!productsOpen) return;
    const away = (event: MouseEvent) => {
      if (!productsArea.current?.contains(event.target as Node)) setProductsOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProductsOpen(false);
    };
    document.addEventListener("mousedown", away);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", away);
      document.removeEventListener("keydown", escape);
    };
  }, [productsOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || productsOpen
          ? "border-b border-border bg-background/95 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <Container className="flex h-16 items-center justify-between sm:h-20">
        {/*
          The bare address, which opens in the language being read (see
          middleware.ts). A full load rather than a client navigation, because
          the router would otherwise reuse the home page it prefetched in the
          language the visitor has just switched away from.
        */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full load on purpose, see above */}
        <a href="/" aria-label={dict.nav.homeAria} className="shrink-0">
          <Logo priority className="h-6 sm:h-7" alt={dict.common.brand} />
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          <div ref={productsArea}>
            <button
              type="button"
              aria-expanded={productsOpen}
              aria-controls="products-panel"
              onClick={() => setProductsOpen((open) => !open)}
              className={cn(
                "inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium tracking-tight transition-colors",
                productsOpen ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {dict.nav.products}
              <ChevronDown className={cn("h-4 w-4 transition-transform", productsOpen && "rotate-180")} />
            </button>
            {productsOpen ? (
              <div id="products-panel" className="absolute inset-x-0 top-full border-b border-border bg-background/95 shadow-card backdrop-blur-md">
                <Container className="grid gap-4 py-6 md:grid-cols-2">
                  {productCards.map(({ key, Mark, name, href, download, copy }) => (
                    <div key={key} className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
                      <Mark className="h-12 w-12" />
                      <div className="min-w-0 flex-1">
                        <Link href={href} className="text-lg font-semibold tracking-tight text-foreground hover:underline">
                          {name}
                        </Link>
                        <p className="mt-1 text-sm text-muted-foreground">{copy.tagline}</p>
                        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
                          <Link href={href} className="inline-flex items-center gap-1.5 text-foreground hover:underline">
                            {copy.discover}
                            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                          </Link>
                          <Link href={download} className="text-muted-foreground hover:text-foreground hover:underline">
                            {copy.download}
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </Container>
              </div>
            ) : null}
          </div>
          {links.map((link) => (
            <Link
              key={link.href}
              href={localeHref(lang, link.href)}
              className={cn(
                "whitespace-nowrap text-sm font-medium tracking-tight transition-colors",
                pathname === localeHref(lang, link.href)
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher locale={lang} label={dict.nav.language} />
          {/* Not on the products page itself, where it would point to the page already open. */}
          {onProducts ? null : (
            <Button
              href={action.href}
              variant="primary"
              className="whitespace-nowrap text-sm"
            >
              {action.label}
            </Button>
          )}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher locale={lang} label={dict.nav.language} />
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center text-foreground"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? dict.nav.closeMenu : dict.nav.openMenu}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {menuOpen && (
        <MobileMenu>
            <Container className="flex flex-col gap-1 py-4">
              <p className="px-3 pb-1 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">{dict.nav.products}</p>
              {productCards.map(({ key, Mark, name, href, copy }) => (
                <Link key={key} href={href} className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-muted">
                  <Mark className="h-9 w-9" />
                  <span>
                    <span className="block text-sm font-semibold text-foreground">{name}</span>
                    <span className="block text-xs text-muted-foreground">{copy.tagline}</span>
                  </span>
                </Link>
              ))}
              <span className="my-2 border-t border-border" />
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={localeHref(lang, link.href)}
                  className={cn(
                    "rounded-lg px-3 py-3 text-sm font-medium tracking-tight transition-colors",
                    pathname === localeHref(lang, link.href)
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              {onProducts ? null : (
                <div className="mt-2 px-3">
                  <Button
                    href={action.href}
                    variant="primary"
                    className="w-full justify-center text-sm"
                  >
                    {action.label}
                  </Button>
                </div>
              )}
          </Container>
        </MobileMenu>
      )}
    </header>
  );
}

/*
 * Slides the mobile menu open. It mounts closed and opens right after the
 * first paint, so the CSS transition has something to move from.
 *
 * The effect deliberately does not wait for an animation frame: browsers stop
 * handing those out to tabs they are not drawing, which left the menu stuck
 * shut. An effect always runs, so the menu is open either way.
 */
function MobileMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(true);
  }, []);

  return (
    <nav
      data-open={open ? "true" : undefined}
      className="menu-panel border-b border-border bg-background lg:hidden"
    >
      {children}
    </nav>
  );
}
