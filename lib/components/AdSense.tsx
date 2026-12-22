"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";

export default function AdSense({ publisher }: { publisher: string }) {
  const path = usePathname();
  // Secure Privacy replaces the inert tag when it enables the Google service.
  // Keep the decision stable for this document. Start links use full navigation
  // because unmounting a script cannot unload Auto ads from a running page.
  const [enabled] = useState(() => !/\/start\/?$/.test(path));

  if (!enabled) return null;
  return (
    <script
      async
      type="text/plain"
      sp-consent="Google"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}`}
    />
  );
}
