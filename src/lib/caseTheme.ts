export type CaseTheme = "warm" | "mono";

export const CASE_THEME_STORAGE_KEY = "portfolio.caseTheme";

export function readStoredCaseTheme(): CaseTheme {
  if (typeof window === "undefined") return "warm";
  try {
    const stored = window.localStorage.getItem(CASE_THEME_STORAGE_KEY);
    return stored === "mono" || stored === "warm" ? stored : "warm";
  } catch {
    return "warm";
  }
}

export function storeCaseTheme(theme: CaseTheme) {
  try {
    window.localStorage.setItem(CASE_THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable in embedded previews; the toggle still works for this session.
  }
}
