import { Layout } from "@/components/layout/Layout";
import { AnalyticsCharts } from "@/components/dashboard/AnalyticsCharts";
import { SectionTitle, StatCard } from "@/components/ui/StatCard";
import { useApp } from "@/context/AppContext";
import {
  calcAccuracy,
  formatMs,
  getTodayStats,
  getWeeklyStats,
} from "@/lib/stats";

export function DashboardPage() {
  const { data } = useApp();
  const { stats, sessions } = data;
  const today = getTodayStats(stats.dailyStats);
  const week = getWeeklyStats(stats.dailyStats);
  const overallAccuracy =
    stats.totalQuestionsSolved > 0
      ? calcAccuracy(stats.totalCorrect, stats.totalQuestionsSolved)
      : 0;

  const recentTrend =
    sessions.length >= 2
      ? sessions[0].accuracy - sessions[1].accuracy
      : null;

  return (
    <Layout title="Dashboard">
      <div className="page-container space-y-6">
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            label="Total sessions"
            value={stats.totalSessions}
            icon="📊"
          />
          <StatCard
            label="Questions solved"
            value={stats.totalQuestionsSolved}
            icon="✅"
            accent="green"
          />
          <StatCard
            label="Best accuracy"
            value={`${stats.bestAccuracy}%`}
            icon="🎯"
            accent="purple"
          />
          <StatCard
            label="Best avg speed"
            value={
              isFinite(stats.bestAvgTimeMs)
                ? formatMs(stats.bestAvgTimeMs)
                : "—"
            }
            icon="⚡"
            accent="amber"
          />
        </div>

        <div className="card">
          <SectionTitle>Daily statistics</SectionTitle>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-500">Today — questions</p>
              <p className="stat-value">{today.questions}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Today — accuracy</p>
              <p className="stat-value">{today.accuracy}%</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Today — sessions</p>
              <p className="stat-value">{today.sessions}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Practice streak</p>
              <p className="stat-value">{stats.currentStreak} days</p>
            </div>
          </div>
        </div>

        <div className="card">
          <SectionTitle>Weekly statistics</SectionTitle>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <p className="stat-value text-lg">{week.questions}</p>
              <p className="text-xs text-slate-500">Questions</p>
            </div>
            <div>
              <p className="stat-value text-lg">{week.sessions}</p>
              <p className="text-xs text-slate-500">Sessions</p>
            </div>
            <div>
              <p className="stat-value text-lg">{week.accuracy}%</p>
              <p className="text-xs text-slate-500">Accuracy</p>
            </div>
          </div>
        </div>

        <div className="card">
          <SectionTitle>Improvement trends</SectionTitle>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Overall accuracy</span>
              <span className="font-semibold">{overallAccuracy}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Longest streak</span>
              <span className="font-semibold">{stats.longestStreak} days</span>
            </div>
            {recentTrend !== null && (
              <div className="flex justify-between">
                <span className="text-slate-500">Last session vs previous</span>
                <span
                  className={`font-semibold ${
                    recentTrend >= 0 ? "text-accent-500" : "text-red-500"
                  }`}
                >
                  {recentTrend >= 0 ? "+" : ""}
                  {recentTrend.toFixed(1)}% accuracy
                </span>
              </div>
            )}
          </div>
        </div>

        <AnalyticsCharts sessions={sessions} />
      </div>
    </Layout>
  );
}
