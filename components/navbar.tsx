"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/lib/i18n";
import { localeHref, type Locale } from "@/lib/i18n/config";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";

/* Only the groups it reads: a client component's props travel to every page. */
export function Navbar({ dict, lang }: { dict: Pick<Dictionary, "nav" | "common">; lang: Locale }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  /* The products page is the action button: the visitor chooses Diwan or Mizan there. */
  const productsHref = localeHref(lang, "/products");
  const action = { href: productsHref, label: dict.nav.productsButton };

  /*
   * The products first, each to its own page, then the custom work and the
   * company. "Accueil" is not here: the logo goes home. Pricing sits on each
   * product's page and in the footer.
   */
  const links = [
    { href: "/diwan", label: dict.nav.builder },
    { href: "/mizan", label: dict.nav.mizan },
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
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-md"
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
