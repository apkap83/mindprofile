"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/quiz", label: "Quizzes" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy" },
  { href: "/terms-of-service", label: "Terms" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="absolute top-0 left-0 right-0 z-50 px-6 py-6">
      <nav className="mx-auto flex max-w-6xl items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tight text-white">
          MindProfile<span className="text-[#D8B4FE]">.io</span>
        </Link>

        <div className="flex items-center gap-6 text-sm font-semibold">
          {links
            .filter((link) => !(pathname === "/" && link.href === "/"))
            .map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition ${
                    isActive
                      ? "text-purple-300"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
        </div>
      </nav>
      <div className="mb-10"></div>
    </header>
  );
}
