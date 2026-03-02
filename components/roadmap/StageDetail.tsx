"use client";

import React from "react";
import { Stage } from "@/types/roadmap";
import { WeekAccordion } from "@/components/roadmap/WeekAccordion";
import { useRoadmapProgress } from "@/hooks/useRoadmapProgress";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { Roadmap } from "@/types/roadmap";
import { useI18n } from "@/components/providers/I18nProvider";

interface StageDetailProps {
  stage: Stage;
  roadmap: Roadmap;
}

export const StageDetail: React.FC<StageDetailProps> = ({ stage, roadmap }) => {
  const { getStageStats, filter, setFilter } = useRoadmapProgress({ roadmap });
  const stats = getStageStats(stage);
  const { t } = useI18n();

  return (
    <div className="flex-1 flex flex-col gap-4 md:gap-5">
      <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 shadow-sm p-4 md:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-lg md:text-xl font-semibold tracking-tight">
                {t(stage.title)}
              </h2>
              {stats.completed && <Badge variant="success">{t("Stage completed 🎉")}</Badge>}
            </div>
            {stage.description && (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {t(stage.description)}
              </p>
            )}
          </div>
          <div className="w-full md:w-64 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>{t("Stage progress")}</span>
              <span className="font-medium">{stats.percent}%</span>
            </div>
            <ProgressBar value={stats.percent} />
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {stats.completedWeeks}/{stats.totalWeeks} {t("weeks •")} {stats.completedTasks}/
              {stats.totalTasks} {t("tasks completed")}
            </p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 dark:text-slate-400">{t("Show:")}</span>
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`rounded-full px-2.5 py-1 border text-xs ${
              filter === "all"
                ? "border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:border-primary-500"
                : "border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            {t("All tasks")}
          </button>
          <button
            type="button"
            onClick={() => setFilter("incomplete")}
            className={`rounded-full px-2.5 py-1 border text-xs ${
              filter === "incomplete"
                ? "border-amber-500 bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:border-amber-500"
                : "border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            {t("Incomplete only")}
          </button>
          <button
            type="button"
            onClick={() => setFilter("completed")}
            className={`rounded-full px-2.5 py-1 border text-xs ${
              filter === "completed"
                ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:border-emerald-500"
                : "border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            {t("Completed only")}
          </button>
        </div>
      </div>
      <div className="space-y-3 md:space-y-4">
        {stage.weeks.map((week) => (
          <WeekAccordion key={week.id} week={week} roadmap={roadmap} />
        ))}
      </div>
    </div>
  );
};

