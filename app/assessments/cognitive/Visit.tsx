"use client";

import { useEffect, useRef } from "react";
import { measurePuzzle } from "@/lib/measurement";

export default function Visit({ stage }: { stage: "visit" | "play-view" }) {
  const seen = useRef(false);
  useEffect(() => {
    function record() {
      if (!seen.current && document.visibilityState === "visible") seen.current = measurePuzzle(stage);
    }
    record();
    document.addEventListener("visibilitychange", record);
    window.addEventListener("mp-consent", record);
    return () => {
      document.removeEventListener("visibilitychange", record);
      window.removeEventListener("mp-consent", record);
    };
  }, [stage]);
  return null;
}
