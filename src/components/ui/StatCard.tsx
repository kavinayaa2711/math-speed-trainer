import type { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  icon?: string;
  accent?: "blue" | "green" | "amber" | "purple";
}

const accents = {
  blue: "from-brand-500/15 to-brand-600/5 text-brand-700 dark:text-brand-300",
  green: "from-accent-500/15 to-accent-600/5 text-accent-600 dark:text-accent-400",
  amber: "from-amber-500/15 to-amber-600/5 text-amber-700 dark:text-amber-300",
  purple: "from-purple-500/15 to-purple-600/5 text-purple-700 dark:text-purple-300",
};

export function StatCard({
  label,
  value,
  sub,
  icon,
  accent = "blue",
}: StatCardProps) {
  return (
    <div
      className={`card animate-fade-in bg-gradient-to-br ${accents[accent]}`}
    >
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium uppercase tracking-wide opacity-80">
          {label}
        </p>
        {icon && <span className="text-xl">{icon}</span>}
      </div>
      <p className="stat-value mt-2">{value}</p>
      {sub && <p className="mt-1 text-xs opacity-70">{sub}</p>}
    </div>
  );
}

export function SectionTitle({
  children,
  action,
}: {
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="font-display text-lg font-semibold">{children}</h2>
      {action}
    </div>
  );
}
