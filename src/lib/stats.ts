import type {
  ImprovementAnalysis,
  PracticeSession,
  QuestionResult,
} from "@/types";

export function formatMs(ms: number): string {
  if (!isFinite(ms) || ms <= 0) return "0.0s";
  if (ms < 1000) return `${Math.round(ms)}ms`;
  return `${(ms / 1000).toFixed(1)}s`;
}

export function formatDuration(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  if (min === 0) return `${sec}s`;
  return `${min}m ${sec}s`;
}

export function calcAccuracy(correct: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((correct / total) * 1000) / 10;
}

export function buildSessionFromResults(
  operation: PracticeSession["operation"],
  difficulty: PracticeSession["difficulty"],
  startedAt: number,
  endedAt: number,
  results: QuestionResult[]
): PracticeSession {
  const correct = results.filter((r) => r.isCorrect).length;
  const incorrect = results.length - correct;
  const times = results.map((r) => r.timeMs);
  const totalDurationMs = endedAt - startedAt;

  const averageTimeMs =
    times.length > 0 ? times.reduce((s, t) => s + t, 0) / times.length : 0;
  const fastestTimeMs = times.length > 0 ? Math.min(...times) : 0;
  const slowestTimeMs = times.length > 0 ? Math.max(...times) : 0;

  return {
    id: `session-${endedAt}`,
    operation,
    difficulty,
    startedAt,
    endedAt,
    totalDurationMs,
    questionsAttempted: results.length,
    correctAnswers: correct,
    incorrectAnswers: incorrect,
    accuracy: calcAccuracy(correct, results.length),
    averageTimeMs,
    fastestTimeMs,
    slowestTimeMs,
    results,
  };
}

/** Compare current session with the most recent previous session */
export function analyzeImprovement(
  current: PracticeSession,
  previousSessions: PracticeSession[]
): ImprovementAnalysis {
  const previous = previousSessions
    .filter((s) => s.id !== current.id)
    .sort((a, b) => b.endedAt - a.endedAt)[0];

  const messages: string[] = [];

  if (!previous) {
    messages.push("Great start! Complete more sessions to track your improvement.");
    return {
      speedImprovementPercent: null,
      accuracyImprovementPercent: null,
      additionalQuestions: 0,
      messages,
    };
  }

  let speedImprovementPercent: number | null = null;
  if (previous.averageTimeMs > 0 && current.averageTimeMs > 0) {
    speedImprovementPercent =
      Math.round(
        ((previous.averageTimeMs - current.averageTimeMs) / previous.averageTimeMs) *
          1000
      ) / 10;

    if (speedImprovementPercent > 0) {
      messages.push(
        `Your average response time improved by ${speedImprovementPercent}%.`
      );
    } else if (speedImprovementPercent < 0) {
      messages.push(
        `Your average response time was ${Math.abs(speedImprovementPercent)}% slower. Keep practicing!`
      );
    }
  }

  const accuracyDelta = current.accuracy - previous.accuracy;
  const accuracyImprovementPercent =
  previous.accuracy > 0
      ? Math.round(accuracyDelta * 10) / 10
      : null;

  if (accuracyDelta > 0) {
    messages.push(
      `Your accuracy improved from ${previous.accuracy}% to ${current.accuracy}%.`
    );
  } else if (accuracyDelta < 0) {
    messages.push(
      `Your accuracy dropped from ${previous.accuracy}% to ${current.accuracy}%. Focus on accuracy next time.`
    );
  } else {
    messages.push(`Your accuracy held steady at ${current.accuracy}%.`);
  }

  const additionalQuestions = current.questionsAttempted - previous.questionsAttempted;
  if (additionalQuestions > 0) {
    messages.push(
      `You solved ${additionalQuestions} more question${additionalQuestions === 1 ? "" : "s"} than your previous session.`
    );
  } else if (additionalQuestions < 0) {
    messages.push(
      `You solved ${Math.abs(additionalQuestions)} fewer questions than last time. Try a longer session!`
    );
  }

  if (messages.length === 0) {
    messages.push("Keep practicing to see personalized improvement insights.");
  }

  return {
    speedImprovementPercent,
    accuracyImprovementPercent,
    additionalQuestions,
    messages,
  };
}

/** Aggregate chart data from sessions (last N sessions chronologically) */
export function getChartData(sessions: PracticeSession[], limit = 20) {
  return [...sessions]
    .sort((a, b) => a.endedAt - b.endedAt)
    .slice(-limit)
    .map((s, i) => ({
      label: `#${i + 1}`,
      date: new Date(s.endedAt).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      }),
      accuracy: s.accuracy,
      avgTime: Math.round(s.averageTimeMs / 100) / 10,
      questions: s.questionsAttempted,
    }));
}

/** Stats for last 7 days from daily buckets */
export function getWeeklyStats(
  dailyStats: { date: string; questionsSolved: number; correctAnswers: number; sessions: number }[]
) {
  const last7 = dailyStats.slice(-7);
  const questions = last7.reduce((s, d) => s + d.questionsSolved, 0);
  const correct = last7.reduce((s, d) => s + d.correctAnswers, 0);
  const sessions = last7.reduce((s, d) => s + d.sessions, 0);
  const accuracy = questions > 0 ? calcAccuracy(correct, questions) : 0;
  return { questions, correct, sessions, accuracy, days: last7 };
}

/** Today's stats from daily bucket */
export function getTodayStats(
  dailyStats: { date: string; questionsSolved: number; correctAnswers: number; sessions: number }[]
) {
  const today = new Date().toISOString().slice(0, 10);
  const bucket = dailyStats.find((d) => d.date === today);
  return {
    questions: bucket?.questionsSolved ?? 0,
    correct: bucket?.correctAnswers ?? 0,
    sessions: bucket?.sessions ?? 0,
    accuracy:
      bucket && bucket.questionsSolved > 0
        ? calcAccuracy(bucket.correctAnswers, bucket.questionsSolved)
        : 0,
  };
}
