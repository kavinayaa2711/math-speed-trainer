import type { Difficulty, Operation } from "@/types";
import { DIFFICULTY_LABELS, OPERATION_LABELS, OPERATION_SYMBOLS } from "@/types";

const OPERATIONS: Operation[] = [
  "addition",
  "subtraction",
  "multiplication",
  "division",
];

const DIFFICULTIES: Difficulty[] = ["beginner", "intermediate", "advanced"];

interface PracticeSetupProps {
  operation: Operation;
  difficulty: Difficulty;
  onOperationChange: (op: Operation) => void;
  onDifficultyChange: (d: Difficulty) => void;
  onStart: () => void;
}

export function PracticeSetup({
  operation,
  difficulty,
  onOperationChange,
  onDifficultyChange,
  onStart,
}: PracticeSetupProps) {
  return (
    <div className="page-container">
      <p className="text-sm text-slate-600 dark:text-slate-400">
        Choose an operation and difficulty, then start your session.
      </p>

      <section aria-label="Operation selector">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Operation
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {OPERATIONS.map((op) => {
            const selected = operation === op;
            return (
              <button
                key={op}
                type="button"
                onClick={() => onOperationChange(op)}
                aria-pressed={selected}
                className={`min-h-[64px] rounded-2xl border-2 px-3 py-3 text-left font-semibold transition ${
                  selected
                    ? "border-brand-500 bg-brand-50 text-brand-900 dark:bg-brand-950/60 dark:text-brand-100"
                    : "border-slate-200 bg-white text-slate-800 hover:border-brand-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                }`}
              >
                <span className="mr-2 text-xl" aria-hidden="true">
                  {OPERATION_SYMBOLS[op]}
                </span>
                {OPERATION_LABELS[op]}
              </button>
            );
          })}
        </div>
      </section>

      <section aria-label="Difficulty selector">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Difficulty
        </h2>
        <div className="space-y-2">
          {DIFFICULTIES.map((d) => {
            const selected = difficulty === d;
            return (
              <button
                key={d}
                type="button"
                onClick={() => onDifficultyChange(d)}
                aria-pressed={selected}
                className={`min-h-[52px] w-full rounded-2xl border-2 px-4 py-3 text-left font-semibold transition ${
                  selected
                    ? "border-brand-500 bg-brand-50 text-brand-900 dark:bg-brand-950/60 dark:text-brand-100"
                    : "border-slate-200 bg-white text-slate-800 hover:border-brand-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                }`}
              >
                {DIFFICULTY_LABELS[d]}
              </button>
            );
          })}
        </div>
      </section>

      <button type="button" onClick={onStart} className="btn-primary">
        Start Session
      </button>
    </div>
  );
}
