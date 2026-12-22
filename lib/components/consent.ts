type Service = { ComplianceType: string; IsBlockEnabled: boolean };
type Category = { ComplianceTypeID: number; ConsentGiven: boolean; PluginPreferences?: Service[] };
export type PrivacyManager = {
  hasConsent?: () => boolean;
  subConsents?: Category[];
  preferenceCenterDialog?: HTMLDialogElement;
  cookieBannerDialog?: HTMLDialogElement;
  preferenceCenterInitialized?: boolean;
  openPreferenceCenter?: () => void;
  spPrefCenterEnabled?: boolean;
  showCookieBanner?: () => void;
};

export const blocked = { google: false, vercel: false, ads: false };

// Secure Privacy v2 category IDs. Missing or unfamiliar settings fail closed.
// Per-service refusals take precedence over a category selection.
export function permissionsFor(manager?: PrivacyManager) {
  try {
    if (manager?.hasConsent?.() !== true) return blocked;
    function allows(id: number, names: string[]) {
      const group = manager?.subConsents?.find(c => Number(c.ComplianceTypeID) === id);
      if (group?.ConsentGiven !== true) return false;
      const matching = group.PluginPreferences?.filter(s => names.includes(s.ComplianceType.trim().toLowerCase()));
      return !!matching?.length && matching.every(s => s.IsBlockEnabled === false);
    }
    return {
      google: allows(13, ["google analytics", "google analytics 4", "google"]),
      vercel: allows(13, ["vercel analytics", "vercel web analytics", "vercel"]),
      ads: allows(11, ["google", "google adsense"]),
    };
  } catch {
    return blocked;
  }
}

// Secure Privacy can expose its methods before either dialog exists.
export function openSettings(cmp?: PrivacyManager) {
  if (!cmp) return false;
  try {
    if (cmp.spPrefCenterEnabled !== false && cmp.preferenceCenterInitialized) {
      cmp.openPreferenceCenter?.();
      if (cmp.preferenceCenterDialog?.open) return true;
    }
  } catch { /* Try the banner when the preference center fails. */ }
  try {
    cmp.showCookieBanner?.();
    return !!cmp.cookieBannerDialog?.open;
  } catch {
    return false;
  }
}
