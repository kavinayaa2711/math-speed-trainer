import type { Achievement, AppStats, PracticeSession } from "@/types";

/** Unlock a single achievement by id if not already unlocked */
function applyUnlock(
  list: Achievement[],
  id: string,
  unlockedAt: number
): Achievement[] {
  return list.map((a) =>
    a.id === id && !a.unlockedAt ? { ...a, unlockedAt } : a
  );
}

/** Check and unlock achievements after a session completes */
export function evaluateAchievements(
  achievements: Achievement[],
  session: PracticeSession,
  stats: AppStats
): Achievement[] {
  const now = Date.now();
  let updated = [...achievements];

  if (stats.totalSessions >= 1) {
    updated = applyUnlock(updated, "first-session", now);
  }

  if (stats.totalQuestionsSolved >= 100) {
    updated = applyUnlock(updated, "100-questions", now);
  }

  if (session.accuracy >= 90 && session.questionsAttempted >= 5) {
    updated = applyUnlock(updated, "90-accuracy", now);
  }

  if (stats.currentStreak >= 7) {
    updated = applyUnlock(updated, "7-day-streak", now);
  }

  if (session.averageTimeMs < 3000 && session.questionsAttempted >= 10) {
    updated = applyUnlock(updated, "speed-master", now);
  }

  return updated;
}

export function unlockedCount(achievements: Achievement[]): number {
  return achievements.filter((a) => a.unlockedAt).length;
}
