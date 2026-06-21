import { Layout } from "@/components/layout/Layout";
import { useApp } from "@/context/AppContext";
import { formatDuration, formatMs } from "@/lib/stats";
import {
  DIFFICULTY_LABELS,
  OPERATION_LABELS,
} from "@/types";

export function HistoryPage() {
  const { data } = useApp();
  const { sessions } = data;

  return (
    <Layout title="Session History">
      <div className="page-container space-y-4">
        {sessions.length === 0 ? (
          <div className="card py-12 text-center">
            <span className="text-4xl">📋</span>
            <p className="mt-3 font-medium">No sessions yet</p>
            <p className="mt-1 text-sm text-slate-500">
              Complete a practice session to see your history here.
            </p>
          </div>
        ) : (
          sessions.map((session) => (
            <article key={session.id} className="card animate-fade-in">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold">
                    {OPERATION_LABELS[session.operation]} ·{" "}
                    {DIFFICULTY_LABELS[session.difficulty]}
                  </p>
                  <p className="text-xs text-slate-500">
                    {new Date(session.endedAt).toLocaleString()}
                  </p>
                </div>
                <span
                  className={`chip ${
                    session.accuracy >= 80
                      ? "bg-accent-500/15 text-accent-600"
                      : "bg-amber-500/15 text-amber-700"
                  }`}
                >
                  {session.accuracy}%
                </span>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-2 text-center text-xs">
                <div>
                  <p className="font-bold text-base">{session.questionsAttempted}</p>
                  <p className="text-slate-500">Questions</p>
                </div>
                <div>
                  <p className="font-bold text-base text-accent-500">
                    {session.correctAnswers}
                  </p>
                  <p className="text-slate-500">Correct</p>
                </div>
                <div>
                  <p className="font-bold text-base">{formatMs(session.averageTimeMs)}</p>
                  <p className="text-slate-500">Avg time</p>
                </div>
                <div>
                  <p className="font-bold text-base">{formatDuration(session.totalDurationMs)}</p>
                  <p className="text-slate-500">Duration</p>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </Layout>
  );
}
