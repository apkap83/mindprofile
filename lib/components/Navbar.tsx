"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Language from "./Language";
import { localPath, type Locale } from "@/lib/i18n/locale";
import { privateNavigation } from "./AdSense";
import { client } from "./auth-client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const routes = ["/assessments", "/assessments/cognitive", "/quiz", "/guides", "/science", "/about", "/contact", "/profile"];

export default function Navbar({ hasSessionCookie, labels, locale }: { hasSessionCookie: boolean; labels: string[]; locale: Locale }) {
  const { data, isPending } = client.useSession();
  // Cookie presence only guides the first paint. The session determines the final state.
  const showSignIn = isPending ? !hasSessionCookie : !data;
  const path = usePathname();
  const links = routes.map(route => localPath(locale, route));
  const section = path.startsWith(localPath(locale, "/puzzles/"))
    ? localPath(locale, "/assessments/cognitive")
    : path;
  const active = links.findLast(href => section === href || section.startsWith(href + "/"));
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);
  const menuLabel = { en: "Menu", el: "Μενού", es: "Menú", de: "Menü", fr: "Menu", "pt-BR": "Menu" }[locale];

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!navigation.current?.contains(event.target as Node)) setOpen(false);
    }
    const desktop = matchMedia("(min-width: 1101px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    window.addEventListener("popstate", close);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  return (
    <header className="mast" ref={navigation} onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <nav className="wrap" aria-label={labels[routes.length + 1]}>
        <Link href={localPath(locale, "/")} className="brand" onClick={() => setOpen(false)}>
          <svg
            width="35"
            height="35"
            viewBox="0 0 40 40"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            {[0, 45, 90, 135].map((angle) => (
              <ellipse
                key={angle}
                cx="20"
                cy="20"
                rx="8"
                ry="19"
                transform={`rotate(${angle} 20 20)`}
              />
            ))}
          </svg>
          <span>
            MindProfile<span className="text-[#D8B4FE]">.io</span>
          </span>
        </Link>
        <button type="button" ref={toggle} className="nav-toggle" aria-label={menuLabel}
          aria-expanded={open} aria-controls="primary-links" onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <div className="nav-links" id="primary-links" data-open={open}>
          {links.map((href, i) => {
            return (
              <Link
                key={href} onClick={() => setOpen(false)}
                href={href}
                onNavigate={routes[i] === "/profile" ? privateNavigation(href) : undefined}
                aria-current={
                  path === href
                    ? "page"
                    : active === href
                      ? "location"
                      : undefined
                }
              >
                {labels[i]}
              </Link>
            );
          })}
          {!isPending && data && "canViewInsights" in data && data.canViewInsights === true && (
            <Link href="/insights" prefetch={false} onClick={() => setOpen(false)}
              onNavigate={privateNavigation("/insights")}
              aria-current={path === "/insights" ? "page" : undefined}>
              {{ en: "Insights", el: "Στατιστικά", es: "Estadísticas", de: "Statistik", fr: "Statistiques", "pt-BR": "Estatísticas" }[locale]}
            </Link>
          )}
          {showSignIn && (
            <Link
              onNavigate={privateNavigation(localPath(locale, "/login"))}
              className="text-purple-200 font-bold" onClick={() => setOpen(false)}
              aria-current={path === localPath(locale, "/login") ? "page" : undefined}
              href={localPath(locale, "/login")}
            >
              {labels[routes.length]}
            </Link>
          )}
        </div>
        {path !== "/insights" && <Language locale={locale} onOpen={() => setOpen(false)} />}
      </nav>
    </header>
  );
}
