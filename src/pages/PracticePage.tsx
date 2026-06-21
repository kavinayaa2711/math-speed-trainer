import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { PracticeActive } from "@/components/practice/PracticeActive";
import { PracticeSetup } from "@/components/practice/PracticeSetup";
import { SessionSummary } from "@/components/practice/SessionSummary";
import { useApp } from "@/context/AppContext";
import { useElapsedTimer, useQuestionTimer } from "@/hooks/useTimer";
import {
  generateQuestion,
  getQuestionFingerprint,
  trackRecentKey,
} from "@/lib/questions";
import { buildSessionFromResults } from "@/lib/stats";
import type {
  Difficulty,
  Operation,
  PracticeSession,
  Question,
  QuestionResult,
} from "@/types";

type Phase = "setup" | "active" | "summary";

const VALID_OPERATIONS: Operation[] = [
  "addition",
  "subtraction",
  "multiplication",
  "division",
];

const VALID_DIFFICULTIES: Difficulty[] = [
  "beginner",
  "intermediate",
  "advanced",
];

function sanitizeOperation(value: unknown): Operation {
  return VALID_OPERATIONS.includes(value as Operation)
    ? (value as Operation)
    : "addition";
}

function sanitizeDifficulty(value: unknown): Difficulty {
  return VALID_DIFFICULTIES.includes(value as Difficulty)
    ? (value as Difficulty)
    : "beginner";
}

export function PracticePage() {
  const navigate = useNavigate();
  const { data, saveSession } = useApp();

  const [phase, setPhase] = useState<Phase>("setup");
  const [operation, setOperation] = useState<Operation>(() =>
    sanitizeOperation(data.settings.defaultOperation)
  );
  const [difficulty, setDifficulty] = useState<Difficulty>(() =>
    sanitizeDifficulty(data.settings.defaultDifficulty)
  );
  const [question, setQuestion] = useState<Question | null>(null);
  const [answer, setAnswer] = useState("");
  const [results, setResults] = useState<QuestionResult[]>([]);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [completedSession, setCompletedSession] = useState<PracticeSession | null>(
    null
  );
  const recentKeysRef = useRef<string[]>([]);
  const startedAtRef = useRef<number>(0);

  const getQuestionElapsed = useQuestionTimer(question?.id ?? null);
  const sessionElapsed = useElapsedTimer(phase === "active", phase);

  const correct = results.filter((r) => r.isCorrect).length;
  const accuracy =
    results.length > 0 ? Math.round((correct / results.length) * 100) : 0;
  const lastTimeMs =
    results.length > 0 ? results[results.length - 1].timeMs : null;

  const startSession = useCallback(() => {
    startedAtRef.current = Date.now();
    recentKeysRef.current = [];
    setResults([]);
    setFeedback(null);
    setAnswer("");

    const q = generateQuestion(operation, difficulty);
    recentKeysRef.current = trackRecentKey(
      recentKeysRef.current,
      getQuestionFingerprint(q)
    );
    setQuestion(q);
    setPhase("active");
  }, [operation, difficulty]);

  const loadNextQuestion = useCallback(() => {
    const q = generateQuestion(operation, difficulty, recentKeysRef.current);
    recentKeysRef.current = trackRecentKey(
      recentKeysRef.current,
      getQuestionFingerprint(q)
    );
    setQuestion(q);
    setAnswer("");
    setFeedback(null);
  }, [operation, difficulty]);

  const submitAnswer = useCallback(() => {
    if (!question || answer.trim() === "") return;

    const userAnswer = Number(answer);
    const timeMs = getQuestionElapsed();
    const isCorrect = userAnswer === question.correctAnswer;

    const result: QuestionResult = {
      questionId: question.id,
      display: question.display,
      userAnswer,
      correctAnswer: question.correctAnswer,
      isCorrect,
      timeMs,
      timestamp: Date.now(),
    };

    setResults((prev) => [...prev, result]);
    setFeedback(isCorrect ? "correct" : "wrong");

    if (data.settings.hapticEnabled && "vibrate" in navigator) {
      navigator.vibrate(isCorrect ? 30 : [50, 30, 50]);
    }

    window.setTimeout(loadNextQuestion, isCorrect ? 400 : 800);
  }, [
    question,
    answer,
    getQuestionElapsed,
    data.settings.hapticEnabled,
    loadNextQuestion,
  ]);

  const stopSession = useCallback(() => {
    if (results.length === 0) {
      setPhase("setup");
      setQuestion(null);
      return;
    }

    const endedAt = Date.now();
    const session = buildSessionFromResults(
      operation,
      difficulty,
      startedAtRef.current,
      endedAt,
      results
    );
    saveSession(session);
    setCompletedSession(session);
    setPhase("summary");
  }, [results, operation, difficulty, saveSession]);

  // Reset to setup if active phase somehow has no question
  useEffect(() => {
    if (phase === "active" && !question) {
      setPhase("setup");
    }
  }, [phase, question]);

  return (
    <Layout title="Practice" hideNav={phase === "active"}>
      {phase === "setup" && (
        <PracticeSetup
          operation={operation}
          difficulty={difficulty}
          onOperationChange={setOperation}
          onDifficultyChange={setDifficulty}
          onStart={startSession}
        />
      )}

      {phase === "active" && question && (
        <PracticeActive
          operation={operation}
          difficulty={difficulty}
          question={question}
          answer={answer}
          feedback={feedback}
          correct={correct}
          total={results.length}
          accuracy={accuracy}
          sessionElapsed={sessionElapsed}
          lastTimeMs={lastTimeMs}
          onAnswerChange={setAnswer}
          onSubmit={submitAnswer}
          onStop={stopSession}
        />
      )}

      {phase === "summary" && completedSession && (
        <SessionSummary
          session={completedSession}
          previousSessions={data.sessions}
          onClose={() => navigate("/")}
          onPracticeAgain={() => {
            setPhase("setup");
            setCompletedSession(null);
            setQuestion(null);
          }}
        />
      )}
    </Layout>
  );
}
