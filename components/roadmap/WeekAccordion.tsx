"use client";

import React, { useState } from "react";
import { Week } from "@/types/roadmap";
import { useRoadmapProgress } from "@/hooks/useRoadmapProgress";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { Roadmap } from "@/types/roadmap";
import { useI18n } from "@/components/providers/I18nProvider";

interface WeekAccordionProps {
  week: Week;
  roadmap: Roadmap;
}

export const WeekAccordion: React.FC<WeekAccordionProps> = ({ week, roadmap }) => {
  const [open, setOpen] = useState(true);
  const {
    toggleTask,
    isTaskCompleted,
    getWeekStats,
    markWeekCompleted,
    filterWeekTasks
  } = useRoadmapProgress({ roadmap });

  const stats = getWeekStats(week);
  const visibleTasks = filterWeekTasks(week);
  const { t } = useI18n();

  return (
    <section className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 md:px-5 md:py-4"
      >
        <div className="flex flex-col items-start gap-1">
          <div className="flex items-center gap-2">
            <h3 className="text-sm md:text-base font-semibold">{t(week.title)}</h3>
            {stats.completed && <Badge variant="success">{t("Completed")}</Badge>}
          </div>
          <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
            <span>
              {stats.completedCount}/{stats.total} {t("tasks done")}
            </span>
            <span>•</span>
            <span>{stats.percent}%</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2 min-w-[100px]">
          <span className="hidden md:inline-flex w-24">
            <ProgressBar value={stats.percent} />
          </span>
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-200/80 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
          >
            {open ? "−" : "+"}
          </span>
        </div>
      </button>
      {open && (
        <div className="border-t border-slate-200/80 dark:border-slate-800 px-4 md:px-5 py-3 md:py-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t("Check off each lesson and homework as you complete it.")}
            </p>
            <button
              type="button"
              onClick={() => markWeekCompleted(week)}
              className="inline-flex items-center gap-1 rounded-full bg-primary-500 text-white px-3 py-1.5 text-xs font-medium shadow-sm hover:bg-primary-600 active:translate-y-px transition"
            >
              {t("Mark week completed")}
            </button>
          </div>
          <ul className="space-y-1.5">
            {visibleTasks.map((task) => (
              <li
                key={task.id}
                className="flex items-start gap-2 rounded-xl px-2 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-900/70 transition-colors"
              >
                <input
                  id={task.id}
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                  checked={isTaskCompleted(task.id)}
                  onChange={() => toggleTask(task.id)}
                />
                <label
                  htmlFor={task.id}
                  className={`flex-1 text-sm ${
                    isTaskCompleted(task.id)
                      ? "line-through text-slate-400 dark:text-slate-500"
                      : "text-slate-800 dark:text-slate-100"
                  }`}
                >
                  {t(task.label)}
                  <span className="ml-2 text-[10px] uppercase tracking-wide text-slate-400">
                    {task.type === "topic" ? t("Lesson") : t("Homework")}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};

