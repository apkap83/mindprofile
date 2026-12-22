"use client";

import { createContext, type ReactNode } from "react";

export const SharingEnabled = createContext(false);

export function SharingProvider({ enabled, children }: { enabled: boolean; children: ReactNode }) {
  return <SharingEnabled.Provider value={enabled}>{children}</SharingEnabled.Provider>;
}
