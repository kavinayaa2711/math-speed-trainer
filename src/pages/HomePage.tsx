import { Layout } from "@/components/layout/Layout";
import { StatCard } from "@/components/ui/StatCard";
import { StartPracticeButton } from "@/components/ui/StartPracticeButton";
import { useApp } from "@/context/AppContext";
import { formatMs, getTodayStats, getWeeklyStats, calcAccuracy } from "@/lib/stats";

export function HomePage() {
  const { data } = useApp();
  const { stats } = data;
  const today = getTodayStats(stats.dailyStats);
  const week = getWeeklyStats(stats.dailyStats);
  const overallAccuracy =
    stats.totalQuestionsSolved > 0
      ? calcAccuracy(stats.totalCorrect, stats.totalQuestionsSolved)
      : 0;

  return (
    <Layout>
      <div className="page-container space-y-6">
        <section className="animate-fade-in pt-2">
          <p className="text-sm font-medium text-brand-600 dark:text-brand-400">
            SBI · IBPS · RRB · SSC
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold leading-tight">
            Math Speed
            <br />
            <span className="text-brand-600 dark:text-brand-400">Trainer</span>
          </h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Sharpen mental arithmetic for competitive exams. Practice daily, track
            speed, and beat your personal best.
          </p>
        </section>

        <StartPracticeButton />

        <div className="grid grid-cols-2 gap-3">
          <StatCard
            label="Sessions"
            value={stats.totalSessions}
            icon="📚"
            accent="blue"
          />
          <StatCard
            label="Questions"
            value={stats.totalQuestionsSolved}
            icon="🧮"
            accent="purple"
          />
          <StatCard
            label="Best accuracy"
            value={`${stats.bestAccuracy}%`}
            icon="🎯"
            accent="green"
          />
          <StatCard
            label="Best speed"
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
          <h2 className="font-display font-semibold">Today</h2>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="stat-value text-lg">{today.questions}</p>
              <p className="text-xs text-slate-500">Questions</p>
            </div>
            <div>
              <p className="stat-value text-lg">{today.accuracy}%</p>
              <p className="text-xs text-slate-500">Accuracy</p>
            </div>
            <div>
              <p className="stat-value text-lg">{today.sessions}</p>
              <p className="text-xs text-slate-500">Sessions</p>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="font-display font-semibold">This week</h2>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="stat-value text-lg">{week.questions}</p>
              <p className="text-xs text-slate-500">Questions</p>
            </div>
            <div>
              <p className="stat-value text-lg">{week.accuracy}%</p>
              <p className="text-xs text-slate-500">Accuracy</p>
            </div>
            <div>
              <p className="stat-value text-lg">{stats.currentStreak}🔥</p>
              <p className="text-xs text-slate-500">Streak</p>
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-brand-600 to-brand-800 text-white">
          <p className="text-sm opacity-90">Overall accuracy</p>
          <p className="font-display text-4xl font-bold">{overallAccuracy}%</p>
          <p className="mt-2 text-sm opacity-80">
            {stats.totalQuestionsSolved === 0
              ? "Complete your first session to begin tracking."
              : `${stats.totalCorrect} correct out of ${stats.totalQuestionsSolved} questions`}
          </p>
        </div>
      </div>
    </Layout>
  );
}
