"use client";

import Language from "./Language";
import { localPath, type Locale } from "@/lib/i18n/locale";
import { privateNavigation } from "./AdSense";
import { client } from "./auth-client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar({ hasSessionCookie, labels, locale }: { hasSessionCookie: boolean; labels: string[]; locale: Locale }) {
  const { data, isPending } = client.useSession();
  // Cookie presence only guides the first paint. The session determines the final state.
  const showSignIn = isPending ? !hasSessionCookie : !data;
  const path = usePathname();
  return (
    <header className="mast">
      <nav className="wrap" aria-label={labels[8]}>
        <Link href={localPath(locale, "/")} className="brand">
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
        {["/assessments", "/quiz", "/guides", "/science", "/about", "/contact", "/profile"].map((route, i) => {
          const href = localPath(locale, route);
          return (
            <Link
              key={href}
              href={href}
              onNavigate={route === "/profile" ? privateNavigation(href) : undefined}
              aria-current={
                path === href
                  ? "page"
                  : path.startsWith(href + "/")
                    ? "location"
                    : undefined
              }
            >
              {labels[i]}
            </Link>
          );
        })}
        {showSignIn && (
          <Link
            onNavigate={privateNavigation(localPath(locale, "/login"))}
            className="text-purple-200 font-bold"
            aria-current={path === localPath(locale, "/login") ? "page" : undefined}
            href={localPath(locale, "/login")}
          >
            {labels[7]}
          </Link>
        )}
        <Language locale={locale}/>
      </nav>
    </header>
  );
}
