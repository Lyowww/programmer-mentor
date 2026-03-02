"use client";

import React from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useI18n } from "@/components/providers/I18nProvider";

interface NavbarProps {
  globalPercent: number;
}

export const Navbar: React.FC<NavbarProps> = ({ globalPercent }) => {
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, t } = useI18n();

  return (
    <header className="flex items-center justify-between gap-4 border-b border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 backdrop-blur-sm px-4 md:px-6 py-3">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-primary-500 to-primary-600 flex items-center justify-center text-white font-bold text-lg shadow-sm">
          FD
        </div>
        <div>
          <h1 className="text-base md:text-lg font-semibold tracking-tight">
            {t("Frontend Roadmap Dashboard")}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t("Structured 36-week journey from zero to hireable.")}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex flex-col gap-1 min-w-[160px]">
          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
            <span>{t("Overall progress")}</span>
            <span className="font-medium">{globalPercent}%</span>
          </div>
          <ProgressBar value={globalPercent} />
        </div>
        <div className="hidden sm:flex items-center gap-1 text-xs rounded-full border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-slate-900 px-1.5 py-1 shadow-sm">
          {(["en", "hy", "ru"] as const).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setLocale(code)}
              className={`px-1.5 py-0.5 rounded-full ${
                locale === code
                  ? "bg-primary-500 text-white"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={toggleTheme}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-medium shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          <span
            className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-slate-200/80 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-[10px]"
            aria-hidden="true"
          >
            {theme === "light" ? "🌞" : "🌙"}
          </span>
          <span>
            {theme === "light" ? t("Light mode") : t("Dark mode")}
          </span>
        </button>
      </div>
    </header>
  );
};

