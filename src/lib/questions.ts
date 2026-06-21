import type { Difficulty, Operation, Question } from "@/types";
import { OPERATION_SYMBOLS } from "@/types";

/** Random integer inclusive of min and max */
function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Ranges per operation and difficulty */
const RANGES: Record<
  Operation,
  Record<Difficulty, { a: [number, number]; b: [number, number] }>
> = {
  addition: {
    beginner: { a: [1, 20], b: [1, 20] },
    intermediate: { a: [10, 99], b: [10, 99] },
    advanced: { a: [100, 999], b: [100, 999] },
  },
  subtraction: {
    beginner: { a: [5, 30], b: [1, 20] },
    intermediate: { a: [50, 200], b: [10, 99] },
    advanced: { a: [500, 999], b: [100, 500] },
  },
  multiplication: {
    beginner: { a: [2, 12], b: [2, 12] },
    intermediate: { a: [5, 25], b: [5, 25] },
    advanced: { a: [12, 99], b: [12, 99] },
  },
  division: {
    beginner: { a: [2, 12], b: [2, 12] },
    intermediate: { a: [5, 25], b: [5, 25] },
    advanced: { a: [12, 50], b: [12, 50] },
  },
};

function computeAnswer(a: number, b: number, operation: Operation): number {
  switch (operation) {
    case "addition":
      return a + b;
    case "subtraction":
      return a - b;
    case "multiplication":
      return a * b;
    case "division":
      return a * b; // dividend stored as product; divisor is b
  }
}

function buildOperands(
  operation: Operation,
  difficulty: Difficulty
): { a: number; b: number } {
  const range = RANGES[operation][difficulty];

  if (operation === "subtraction") {
    let a = randInt(...range.a);
    let b = randInt(...range.b);
    if (b > a) [a, b] = [b, a];
    return { a, b };
  }

  if (operation === "division") {
    const b = randInt(...range.b);
    const quotient = randInt(...range.a);
    const a = b * quotient;
    return { a, b };
  }

  return {
    a: randInt(...range.a),
    b: randInt(...range.b),
  };
}

function questionKey(q: Pick<Question, "operandA" | "operandB" | "operation">): string {
  return `${q.operation}:${q.operandA}:${q.operandB}`;
}

/**
 * Generate a random question avoiding recent duplicates.
 * recentKeys: fingerprints of recently asked questions.
 */
export function generateQuestion(
  operation: Operation,
  difficulty: Difficulty,
  recentKeys: string[] = [],
  maxAttempts = 40
): Question {
  const symbol = OPERATION_SYMBOLS[operation];
  let attempt = 0;

  while (attempt < maxAttempts) {
    const { a, b } = buildOperands(operation, difficulty);
    const key = questionKey({ operandA: a, operandB: b, operation });

    if (!recentKeys.includes(key)) {
      const correctAnswer = computeAnswer(a, b, operation);
      const display =
        operation === "division" ? `${a} ${symbol} ${b}` : `${a} ${symbol} ${b}`;

      return {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        operandA: a,
        operandB: b,
        operation,
        difficulty,
        correctAnswer,
        display,
      };
    }
    attempt++;
  }

  // Fallback if pool is exhausted
  const { a, b } = buildOperands(operation, difficulty);
  return {
    id: `${Date.now()}-fallback`,
    operandA: a,
    operandB: b,
    operation,
    difficulty,
    correctAnswer: computeAnswer(a, b, operation),
    display: `${a} ${symbol} ${b}`,
  };
}

/** Keep last N question fingerprints to reduce repetition */
export function trackRecentKey(recentKeys: string[], key: string, limit = 12): string[] {
  return [key, ...recentKeys.filter((k) => k !== key)].slice(0, limit);
}

export function getQuestionFingerprint(q: Question): string {
  return questionKey(q);
}
