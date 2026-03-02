import React from "react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useI18n } from "@/components/providers/I18nProvider";

interface OverallStats {
  totalTasks: number;
  completedTasks: number;
  percent: number;
  completedStages: number;
  totalStages: number;
  completed: boolean;
}

interface OverallStatsCardProps {
  overallStats: OverallStats;
}

export const OverallStatsCard: React.FC<OverallStatsCardProps> = ({ overallStats }) => {
  const { totalTasks, completedTasks, percent, completedStages, totalStages, completed } =
    overallStats;
  const { t } = useI18n();

  return (
    <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-gradient-to-br from-white/90 via-white/60 to-slate-50/80 dark:from-slate-900/80 dark:via-slate-900/60 dark:to-slate-950/80 shadow-sm p-4 md:p-5 flex flex-col md:flex-row gap-4 md:gap-6 items-start md:items-center">
      <div className="flex-1 space-y-2">
        <div className="flex items-center gap-2">
          <h2 className="text-sm md:text-base font-semibold tracking-tight">
            {t("Your journey overview")}
          </h2>
          {completed && (
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-300">
              {t("All stages completed 🎊")}
            </span>
          )}
        </div>
        <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
          {t(
            "Track your overall progress across all 36 weeks. Come back daily, check off tasks, and watch your progress bar move."
          )}
        </p>
        <div className="space-y-1.5 max-w-md">
          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
            <span>{t("Overall completion")}</span>
            <span className="font-medium">{percent}%</span>
          </div>
          <ProgressBar value={percent} />
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
        <StatPill label={t("Tasks completed")} value={`${completedTasks}/${totalTasks}`} />
        <StatPill label={t("Stages completed")} value={`${completedStages}/${totalStages}`} />
        <StatPill
          label={t("Days of focus")}
          value={completedTasks > 0 ? t("In progress") : t("Day 1")}
        />
      </div>
    </div>
  );
};

const StatPill = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 px-3 py-2.5 flex flex-col gap-0.5">
    <span className="text-[11px] text-slate-500 dark:text-slate-400">{label}</span>
    <span className="text-sm font-semibold text-slate-900 dark:text-slate-50">{value}</span>
  </div>
);

