import React from "react";

interface ProgressBarProps {
  value: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ value }) => {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className="w-full rounded-full bg-slate-200/70 dark:bg-slate-800/60 h-2 overflow-hidden">
      <div
        className="h-2 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 transition-all duration-300"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
};

