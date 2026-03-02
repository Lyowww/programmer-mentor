"use client";

import React from "react";
import { Stage } from "@/types/roadmap";
import { useRoadmapProgress } from "@/hooks/useRoadmapProgress";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useI18n } from "@/components/providers/I18nProvider";

interface SidebarProps {
  stages: Stage[];
  activeStageId: string;
  setActiveStageId: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ stages, activeStageId, setActiveStageId }) => {
  const { getStageStats } = useRoadmapProgress({ roadmap: { stages } });
  const { t } = useI18n();

  return (
    <aside className="hidden md:flex flex-col w-72 border-r border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 backdrop-blur-sm">
      <div className="px-4 py-3 border-b border-slate-200/80 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          {t("Stages")}
        </p>
      </div>
      <nav className="flex-1 overflow-y-auto p-3 space-y-2 scrollbar-thin">
        {stages.map((stage) => {
          const stats = getStageStats(stage);
          const isActive = stage.id === activeStageId;
          return (
            <button
              key={stage.id}
              onClick={() => setActiveStageId(stage.id)}
              className={`w-full text-left rounded-xl border px-3 py-2.5 transition-colors group ${
                isActive
                  ? "border-primary-500/80 bg-primary-50/80 text-primary-900 dark:bg-primary-900/20 dark:border-primary-500/70"
                  : "border-slate-200/80 hover:border-primary-400/80 hover:bg-slate-50 dark:border-slate-800 dark:hover:border-primary-500/70 dark:hover:bg-slate-900"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-sm font-semibold">{stage.title}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {stats.percent}%
                </span>
              </div>
              <ProgressBar value={stats.percent} />
              <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                {stats.completedWeeks}/{stats.totalWeeks} {t("weeks")} {t("weeks completed")}
              </p>
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

