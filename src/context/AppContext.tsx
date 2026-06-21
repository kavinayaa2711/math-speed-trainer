import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { evaluateAchievements } from "@/lib/achievements";
import {
  calculateStreak,
  clearAllData,
  loadAppData,
  saveAppData,
  updateDailyStats,
} from "@/lib/storage";
import type { AppData, AppSettings, PracticeSession } from "@/types";

interface AppContextValue {
  data: AppData;
  saveSession: (session: PracticeSession) => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
  resetData: () => void;
  refresh: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(() => loadAppData());

  useEffect(() => {
    saveAppData(data);
  }, [data]);

  const saveSession = useCallback((session: PracticeSession) => {
    setData((prev) => {
      const sessionDate = new Date(session.endedAt).toISOString().slice(0, 10);
      const streak = calculateStreak(
        prev.stats.lastPracticeDate,
        sessionDate,
        prev.stats.currentStreak
      );

      const dailyStats = updateDailyStats(prev.stats.dailyStats, session);
      const totalQuestions =
        prev.stats.totalQuestionsSolved + session.questionsAttempted;
      const totalCorrect = prev.stats.totalCorrect + session.correctAnswers;

      const newStats = {
        ...prev.stats,
        totalSessions: prev.stats.totalSessions + 1,
        totalQuestionsSolved: totalQuestions,
        totalCorrect,
        bestAccuracy: Math.max(prev.stats.bestAccuracy, session.accuracy),
        bestAvgTimeMs:
          session.averageTimeMs > 0
            ? Math.min(prev.stats.bestAvgTimeMs, session.averageTimeMs)
            : prev.stats.bestAvgTimeMs,
        currentStreak: streak.currentStreak,
        longestStreak: Math.max(prev.stats.longestStreak, streak.currentStreak),
        lastPracticeDate: sessionDate,
        dailyStats,
      };

      const achievements = evaluateAchievements(
        prev.achievements,
        session,
        newStats
      );

      return {
        ...prev,
        sessions: [session, ...prev.sessions],
        stats: newStats,
        achievements,
      };
    });
  }, []);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setData((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const resetData = useCallback(() => {
    setData(clearAllData());
  }, []);

  const refresh = useCallback(() => setData(loadAppData()), []);

  const value = useMemo(
    () => ({ data, saveSession, updateSettings, resetData, refresh }),
    [data, saveSession, updateSettings, resetData, refresh]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
