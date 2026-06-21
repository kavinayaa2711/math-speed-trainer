import type {
  Achievement,
  AppData,
  AppSettings,
  AppStats,
  DailyStats,
  PracticeSession,
} from "@/types";

const STORAGE_KEY = "math-speed-trainer-data";
const DATA_VERSION = 1;

const DEFAULT_SETTINGS: AppSettings = {
  theme: "system",
  defaultOperation: "addition",
  defaultDifficulty: "beginner",
  soundEnabled: false,
  hapticEnabled: true,
};

const DEFAULT_STATS: AppStats = {
  totalSessions: 0,
  totalQuestionsSolved: 0,
  totalCorrect: 0,
  bestAccuracy: 0,
  bestAvgTimeMs: Infinity,
  currentStreak: 0,
  longestStreak: 0,
  lastPracticeDate: null,
  dailyStats: [],
};

export const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  {
    id: "first-session",
    title: "First Session Completed",
    description: "Complete your first practice session",
    icon: "🎯",
    unlockedAt: null,
  },
  {
    id: "100-questions",
    title: "100 Questions Solved",
    description: "Solve 100 questions across all sessions",
    icon: "💯",
    unlockedAt: null,
  },
  {
    id: "90-accuracy",
    title: "90% Accuracy Achieved",
    description: "Reach 90% accuracy in a single session",
    icon: "🎖️",
    unlockedAt: null,
  },
  {
    id: "7-day-streak",
    title: "7-Day Practice Streak",
    description: "Practice for 7 consecutive days",
    icon: "🔥",
    unlockedAt: null,
  },
  {
    id: "speed-master",
    title: "Speed Master",
    description: "Average under 3 seconds per question in a session",
    icon: "⚡",
    unlockedAt: null,
  },
];

function createDefaultData(): AppData {
  return {
    version: DATA_VERSION,
    sessions: [],
    stats: { ...DEFAULT_STATS, bestAvgTimeMs: Infinity },
    achievements: DEFAULT_ACHIEVEMENTS.map((a) => ({ ...a })),
    settings: { ...DEFAULT_SETTINGS },
  };
}

/** Load persisted app data from localStorage */
export function loadAppData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultData();

    const parsed = JSON.parse(raw) as AppData;
    return mergeWithDefaults(parsed);
  } catch {
    return createDefaultData();
  }
}

/** Persist app data to localStorage */
export function saveAppData(data: AppData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function mergeWithDefaults(data: Partial<AppData>): AppData {
  const defaults = createDefaultData();
  const achievementMap = new Map(
    (data.achievements ?? []).map((a) => [a.id, a])
  );

  return {
    version: DATA_VERSION,
    sessions: data.sessions ?? [],
    stats: { ...defaults.stats, ...data.stats },
    achievements: defaults.achievements.map(
      (a) => achievementMap.get(a.id) ?? a
    ),
    settings: { ...defaults.settings, ...data.settings },
  };
}

/** Update daily stats bucket for a completed session */
export function updateDailyStats(
  dailyStats: DailyStats[],
  session: PracticeSession
): DailyStats[] {
  const date = new Date(session.endedAt).toISOString().slice(0, 10);
  const existing = dailyStats.find((d) => d.date === date);

  if (existing) {
    return dailyStats.map((d) =>
      d.date === date
        ? {
            ...d,
            sessions: d.sessions + 1,
            questionsSolved: d.questionsSolved + session.questionsAttempted,
            correctAnswers: d.correctAnswers + session.correctAnswers,
            totalTimeMs: d.totalTimeMs + session.totalDurationMs,
          }
        : d
    );
  }

  return [
    ...dailyStats,
    {
      date,
      sessions: 1,
      questionsSolved: session.questionsAttempted,
      correctAnswers: session.correctAnswers,
      totalTimeMs: session.totalDurationMs,
    },
  ].sort((a, b) => a.date.localeCompare(b.date));
}

/** Calculate practice streak from session dates */
export function calculateStreak(
  lastPracticeDate: string | null,
  sessionDate: string,
  currentStreak: number
): { currentStreak: number; longestStreak: number } {
  if (!lastPracticeDate) {
    return { currentStreak: 1, longestStreak: Math.max(1, currentStreak) };
  }

  const last = new Date(lastPracticeDate);
  const current = new Date(sessionDate);
  const diffDays = Math.floor(
    (current.getTime() - last.getTime()) / (1000 * 60 * 60 * 24)
  );

  let newStreak = currentStreak;
  if (diffDays === 0) {
    newStreak = currentStreak;
  } else if (diffDays === 1) {
    newStreak = currentStreak + 1;
  } else {
    newStreak = 1;
  }

  return {
    currentStreak: newStreak,
    longestStreak: Math.max(newStreak, currentStreak),
  };
}

export function exportData(): string {
  return JSON.stringify(loadAppData(), null, 2);
}

export function importData(json: string): AppData {
  const parsed = JSON.parse(json) as AppData;
  const merged = mergeWithDefaults(parsed);
  saveAppData(merged);
  return merged;
}

export function clearAllData(): AppData {
  const fresh = createDefaultData();
  saveAppData(fresh);
  return fresh;
}
