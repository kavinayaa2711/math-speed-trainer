import { ProgressRing } from "@/components/ui/ProgressRing";
import { formatMs } from "@/lib/stats";
import type { Difficulty, Operation, Question } from "@/types";
import { DIFFICULTY_LABELS, OPERATION_LABELS } from "@/types";

interface PracticeActiveProps {
  operation: Operation;
  difficulty: Difficulty;
  question: Question;
  answer: string;
  feedback: "correct" | "wrong" | null;
  correct: number;
  total: number;
  accuracy: number;
  sessionElapsed: number;
  lastTimeMs: number | null;
  onAnswerChange: (value: string) => void;
  onSubmit: () => void;
  onStop: () => void;
}

export function PracticeActive({
  operation,
  difficulty,
  question,
  answer,
  feedback,
  correct,
  total,
  accuracy,
  sessionElapsed,
  lastTimeMs,
  onAnswerChange,
  onSubmit,
  onStop,
}: PracticeActiveProps) {
  return (
    <div className="page-container space-y-4">
      {/* Status bar */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="chip bg-brand-100 text-brand-800 dark:bg-brand-900/60 dark:text-brand-200">
          {OPERATION_LABELS[operation]}
        </span>
        <span className="chip bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {DIFFICULTY_LABELS[difficulty]}
        </span>
        <span className="chip bg-slate-100 font-mono text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          ⏱ {formatMs(sessionElapsed)}
        </span>
      </div>

      {/* Score card */}
      <div className="card flex items-center justify-between gap-2">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Score</p>
          <p className="stat-value text-xl text-slate-900 dark:text-slate-100">
            {correct}/{total}
          </p>
        </div>
        <ProgressRing value={accuracy} label="accuracy" />
        <div className="text-right">
          <p className="text-xs text-slate-500 dark:text-slate-400">Last time</p>
          <p className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            {lastTimeMs != null ? formatMs(lastTimeMs) : "—"}
          </p>
        </div>
      </div>

      {/* Question */}
      <div
        className={`card py-10 text-center transition-colors ${
          feedback === "correct"
            ? "border-2 border-accent-500 bg-accent-50 dark:bg-accent-950/30"
            : feedback === "wrong"
              ? "border-2 border-red-400 bg-red-50 dark:bg-red-950/30"
              : ""
        }`}
      >
        <p className="text-sm text-slate-500 dark:text-slate-400">Solve</p>
        <p className="mt-2 font-display text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl">
          {question.display}
        </p>
        {feedback === "wrong" && (
          <p className="mt-3 text-sm font-medium text-red-600 dark:text-red-400">
            Correct answer: {question.correctAnswer}
          </p>
        )}
        {feedback === "correct" && (
          <p className="mt-3 text-sm font-medium text-accent-600 dark:text-accent-400">
            Correct!
          </p>
        )}
      </div>

      <input
        type="number"
        inputMode="numeric"
        pattern="[0-9-]*"
        value={answer}
        onChange={(e) => onAnswerChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            onSubmit();
          }
        }}
        placeholder="Your answer"
        className="input-large text-slate-900 dark:text-white"
        autoFocus
        aria-label="Your answer"
      />

      <button
        type="button"
        onClick={onSubmit}
        disabled={!answer.trim()}
        className="btn-primary"
      >
        Submit Answer
      </button>

      <button type="button" onClick={onStop} className="btn-danger">
        Stop Session
      </button>
    </div>
  );
}
