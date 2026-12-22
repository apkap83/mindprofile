"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const path = usePathname();
  return (
    <header className="mast">
      <nav className="wrap" aria-label="Main">
        <Link href="/" className="brand">
          <svg width="35" height="35" viewBox="0 0 40 40" fill="none" stroke="currentColor" aria-hidden="true">
            {[0, 45, 90, 135].map(angle => (
              <ellipse key={angle} cx="20" cy="20" rx="8" ry="19" transform={`rotate(${angle} 20 20)`} />
            ))}
          </svg>
          <span>MindProfile<span className="text-[#D8B4FE]">.io</span></span>
        </Link>
        {["Big Five", "Quizzes", "Guides", "Science", "About", "Contact"].map(label => {
          const href = label === "Big Five" ? "/assessments/big-five" : label === "Quizzes" ? "/quiz" : "/" + label.toLowerCase();
          return <Link key={href} href={href} aria-current={path === href ? "page" : path.startsWith(href + "/") ? "location" : undefined}>{label}</Link>;
        })}
      </nav>
    </header>
  );
}
