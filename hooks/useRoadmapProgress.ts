"use client";

import { useEffect, useMemo, useState } from "react";
import { Roadmap, Stage, Week, Task } from "@/types/roadmap";

export type CompletionMap = Record<string, boolean>;

export type FilterMode = "all" | "completed" | "incomplete";

interface UseRoadmapProgressOptions {
  roadmap: Roadmap;
}

const STORAGE_KEY = "pm-roadmap-progress";

function safeLoadProgress(): CompletionMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      return parsed as CompletionMap;
    }
    return {};
  } catch {
    return {};
  }
}

export function useRoadmapProgress({ roadmap }: UseRoadmapProgressOptions) {
  const [completion, setCompletion] = useState<CompletionMap>({});
  const [hydrated, setHydrated] = useState(false);
  const [filter, setFilter] = useState<FilterMode>("all");

  useEffect(() => {
    const loaded = safeLoadProgress();
    setCompletion(loaded);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completion));
  }, [completion, hydrated]);

  const toggleTask = (taskId: string) => {
    setCompletion((prev) => ({
      ...prev,
      [taskId]: !prev[taskId]
    }));
  };

  const markWeekCompleted = (week: Week) => {
    setCompletion((prev) => {
      const updated: CompletionMap = { ...prev };
      week.tasks.forEach((task) => {
        updated[task.id] = true;
      });
      return updated;
    });
  };

  const isTaskCompleted = (taskId: string) => !!completion[taskId];

  const getWeekStats = (week: Week) => {
    const total = week.tasks.length;
    const completedCount = week.tasks.filter((t) => completion[t.id]).length;
    const percent = total === 0 ? 0 : Math.round((completedCount / total) * 100);
    const completed = total > 0 && completedCount === total;
    return { total, completedCount, percent, completed };
  };

  const getStageStats = (stage: Stage) => {
    const weekStats = stage.weeks.map(getWeekStats);
    const totalWeeks = stage.weeks.length;
    const completedWeeks = weekStats.filter((w) => w.completed).length;
    const totalTasks = weekStats.reduce((acc, w) => acc + w.total, 0);
    const completedTasks = weekStats.reduce((acc, w) => acc + w.completedCount, 0);
    const percent = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
    const completed = totalWeeks > 0 && completedWeeks === totalWeeks;
    return {
      totalWeeks,
      completedWeeks,
      totalTasks,
      completedTasks,
      percent,
      completed
    };
  };

  const overallStats = useMemo(() => {
    const allStages = roadmap.stages;
    const stageStats = allStages.map(getStageStats);
    const totalTasks = stageStats.reduce((acc, s) => acc + s.totalTasks, 0);
    const completedTasks = stageStats.reduce((acc, s) => acc + s.completedTasks, 0);
    const percent = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
    const completedStages = stageStats.filter((s) => s.completed).length;
    const totalStages = allStages.length;
    const completed = totalStages > 0 && completedStages === totalStages;

    return {
      totalTasks,
      completedTasks,
      percent,
      completedStages,
      totalStages,
      completed
    };
  }, [completion, roadmap.stages]);

  const filterWeekTasks = (week: Week): Task[] => {
    if (filter === "all") return week.tasks;
    if (filter === "completed") return week.tasks.filter((t) => completion[t.id]);
    return week.tasks.filter((t) => !completion[t.id]);
  };

  return {
    hydrated,
    completion,
    filter,
    setFilter,
    toggleTask,
    markWeekCompleted,
    isTaskCompleted,
    getWeekStats,
    getStageStats,
    overallStats,
    filterWeekTasks
  };
}

