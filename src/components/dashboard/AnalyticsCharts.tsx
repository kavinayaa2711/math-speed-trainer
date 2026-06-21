import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import type { PracticeSession } from "@/types";
import { getChartData } from "@/lib/stats";
import { SectionTitle } from "@/components/ui/StatCard";

interface AnalyticsChartsProps {
  sessions: PracticeSession[];
}

export function AnalyticsCharts({ sessions }: AnalyticsChartsProps) {
  const data = getChartData(sessions);

  if (data.length < 2) {
    return (
      <div className="card text-center text-sm text-slate-500">
        Complete at least 2 sessions to see trend charts.
      </div>
    );
  }

  const chartProps = {
    margin: { top: 5, right: 5, left: -20, bottom: 0 },
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <SectionTitle>Accuracy over time</SectionTitle>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} {...chartProps}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
              <XAxis dataKey="date" tick={{ fontSize: 10 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: "none",
                  background: "var(--tooltip-bg, #1e293b)",
                  color: "#f8fafc",
                }}
              />
              <Line
                type="monotone"
                dataKey="accuracy"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ r: 3 }}
                name="Accuracy %"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <SectionTitle>Avg response time (seconds)</SectionTitle>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} {...chartProps}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
              <XAxis dataKey="date" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="avgTime"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ r: 3 }}
                name="Avg time (s)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <SectionTitle>Questions per session</SectionTitle>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} {...chartProps}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
              <XAxis dataKey="date" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="questions" fill="#8b5cf6" radius={[6, 6, 0, 0]} name="Questions" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
