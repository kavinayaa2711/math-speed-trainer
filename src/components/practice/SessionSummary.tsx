import type { PracticeSession } from "@/types";
import { analyzeImprovement, formatDuration, formatMs } from "@/lib/stats";
import { OPERATION_LABELS, DIFFICULTY_LABELS } from "@/types";

interface SessionSummaryProps {
  session: PracticeSession;
  previousSessions: PracticeSession[];
  onClose: () => void;
  onPracticeAgain: () => void;
}

export function SessionSummary({
  session,
  previousSessions,
  onClose,
  onPracticeAgain,
}: SessionSummaryProps) {
  const analysis = analyzeImprovement(session, previousSessions);

  const stats = [
    { label: "Questions", value: session.questionsAttempted },
    { label: "Correct", value: session.correctAnswers, color: "text-accent-500" },
    { label: "Incorrect", value: session.incorrectAnswers, color: "text-red-500" },
    { label: "Accuracy", value: `${session.accuracy}%` },
    { label: "Avg time", value: formatMs(session.averageTimeMs) },
    { label: "Fastest", value: formatMs(session.fastestTimeMs) },
    { label: "Slowest", value: formatMs(session.slowestTimeMs) },
    { label: "Duration", value: formatDuration(session.totalDurationMs) },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center">
      <div className="animate-slide-up max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl dark:bg-slate-900">
        <div className="mb-4 text-center">
          <span className="text-4xl">🎉</span>
          <h2 className="mt-2 font-display text-2xl font-bold">Session Complete</h2>
          <p className="mt-1 text-sm text-slate-500">
            {OPERATION_LABELS[session.operation]} · {DIFFICULTY_LABELS[session.difficulty]}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="card !p-3 text-center">
              <p className="text-xs text-slate-500">{s.label}</p>
              <p className={`stat-value text-lg ${s.color ?? ""}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {analysis.messages.length > 0 && (
          <div className="mt-4 rounded-2xl bg-brand-50 p-4 dark:bg-brand-950/40">
            <h3 className="mb-2 text-sm font-semibold text-brand-800 dark:text-brand-200">
              Improvement Analysis
            </h3>
            <ul className="space-y-2">
              {analysis.messages.map((msg, i) => (
                <li key={i} className="flex gap-2 text-sm text-brand-900/80 dark:text-brand-100/80">
                  <span>✦</span>
                  <span>{msg}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 space-y-3">
          <button type="button" onClick={onPracticeAgain} className="btn-primary">
            Start New Session
          </button>
          <button type="button" onClick={onClose} className="btn-secondary">
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
