import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success";
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = "default" }) => {
  const base =
    "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset";
  const variants: Record<typeof variant, string> = {
    default: "bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-800 dark:text-slate-100",
    success:
      "bg-emerald-100 text-emerald-700 ring-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-200"
  };

  return <span className={`${base} ${variants[variant]}`}>{children}</span>;
};

