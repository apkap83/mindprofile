"use client";

import { usePathname } from "next/navigation";

export default function BackgroundOverlay() {
  const pathname = usePathname();

  // Do NOT show overlay on home page
  if (pathname === "/") {
    return null;
  }

  return <div className="absolute inset-0 bg-black/75" />;
}
