"use client";

import { Contrast, Sun } from "lucide-react";
import type { PortfolioContent } from "@/fixtures/profile";
import type { CaseTheme } from "@/lib/caseTheme";

type CaseThemeToggleProps = {
  theme: CaseTheme;
  onChange: (theme: CaseTheme) => void;
  ui: PortfolioContent["work"]["roomUi"];
  tone?: "site" | "lab";
};

export function CaseThemeToggle({ theme, onChange, ui, tone = "site" }: CaseThemeToggleProps) {
  return (
    <div
      className={`theme-toggle${tone === "lab" ? " theme-toggle--lab" : ""}`}
      role="group"
      aria-label={ui.themeLabel}
    >
      <button
        type="button"
        className={theme === "warm" ? "is-active" : undefined}
        aria-pressed={theme === "warm"}
        onClick={() => onChange("warm")}
      >
        <Sun size={14} aria-hidden="true" />
        <span>{ui.themeWarm}</span>
      </button>
      <button
        type="button"
        className={theme === "mono" ? "is-active" : undefined}
        aria-pressed={theme === "mono"}
        onClick={() => onChange("mono")}
      >
        <Contrast size={14} aria-hidden="true" />
        <span>{ui.themeMono}</span>
      </button>
    </div>
  );
}
