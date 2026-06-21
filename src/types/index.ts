export type Operation = "addition" | "subtraction" | "multiplication" | "division";
export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface Question {
  id: string;
  operandA: number;
  operandB: number;
  operation: Operation;
  difficulty: Difficulty;
  correctAnswer: number;
  display: string;
}

export interface QuestionResult {
  questionId: string;
  display: string;
  userAnswer: number | null;
  correctAnswer: number;
  isCorrect: boolean;
  timeMs: number;
  timestamp: number;
}

export interface PracticeSession {
  id: string;
  operation: Operation;
  difficulty: Difficulty;
  startedAt: number;
  endedAt: number;
  totalDurationMs: number;
  questionsAttempted: number;
  correctAnswers: number;
  incorrectAnswers: number;
  accuracy: number;
  averageTimeMs: number;
  fastestTimeMs: number;
  slowestTimeMs: number;
  results: QuestionResult[];
}

export interface DailyStats {
  date: string; // YYYY-MM-DD
  sessions: number;
  questionsSolved: number;
  correctAnswers: number;
  totalTimeMs: number;
}

export interface AppStats {
  totalSessions: number;
  totalQuestionsSolved: number;
  totalCorrect: number;
  bestAccuracy: number;
  bestAvgTimeMs: number;
  currentStreak: number;
  longestStreak: number;
  lastPracticeDate: string | null;
  dailyStats: DailyStats[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: number | null;
}

export interface ImprovementAnalysis {
  speedImprovementPercent: number | null;
  accuracyImprovementPercent: number | null;
  additionalQuestions: number;
  messages: string[];
}

export interface ThemeMode {
  mode: "light" | "dark" | "system";
}

export interface AppSettings {
  theme: ThemeMode["mode"];
  defaultOperation: Operation;
  defaultDifficulty: Difficulty;
  soundEnabled: boolean;
  hapticEnabled: boolean;
}

export interface AppData {
  version: number;
  sessions: PracticeSession[];
  stats: AppStats;
  achievements: Achievement[];
  settings: AppSettings;
}

export const OPERATION_LABELS: Record<Operation, string> = {
  addition: "Addition",
  subtraction: "Subtraction",
  multiplication: "Multiplication",
  division: "Division",
};

export const OPERATION_SYMBOLS: Record<Operation, string> = {
  addition: "+",
  subtraction: "−",
  multiplication: "×",
  division: "÷",
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};
