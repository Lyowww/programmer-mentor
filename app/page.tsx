"use client";

import React, { useState } from "react";
import { roadmap } from "@/data/roadmap";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { StageDetail } from "@/components/roadmap/StageDetail";
import { OverallStatsCard } from "@/components/stats/OverallStatsCard";
import { useRoadmapProgress } from "@/hooks/useRoadmapProgress";

export default function HomePage() {
  const initialStageId = roadmap.stages[0]?.id ?? "";
  const [activeStageId, setActiveStageId] = useState(initialStageId);
  const { overallStats } = useRoadmapProgress({ roadmap });

  const activeStage = roadmap.stages.find((s) => s.id === activeStageId) ?? roadmap.stages[0];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/60 dark:bg-slate-950">
      <Navbar globalPercent={overallStats.percent} />
      <main className="flex-1 flex">
        <div className="flex w-full max-w-7xl mx-auto border-x border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60">
          <Sidebar
            stages={roadmap.stages}
            activeStageId={activeStage.id}
            setActiveStageId={setActiveStageId}
          />
          <section className="flex-1 flex flex-col">
            <div className="px-4 md:px-6 py-4 space-y-4 md:space-y-5">
              <div className="md:hidden">
                <label
                  htmlFor="mobile-stage-selector"
                  className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1"
                >
                  Stage
                </label>
                <select
                  id="mobile-stage-selector"
                  className="block w-full rounded-xl border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  value={activeStageId}
                  onChange={(e) => setActiveStageId(e.target.value)}
                >
                  {roadmap.stages.map((stage) => (
                    <option key={stage.id} value={stage.id}>
                      {stage.title}
                    </option>
                  ))}
                </select>
              </div>
              <OverallStatsCard overallStats={overallStats} />
              <StageDetail stage={activeStage} roadmap={roadmap} />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

