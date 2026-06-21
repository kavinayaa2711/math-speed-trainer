import { useEffect, useRef, useState } from "react";

/** Elapsed milliseconds since mount, updating every 100ms */
export function useElapsedTimer(active: boolean, resetKey?: string | number) {
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef<number>(Date.now());

  useEffect(() => {
    startRef.current = Date.now();
    setElapsed(0);
  }, [resetKey]);

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => {
      setElapsed(Date.now() - startRef.current);
    }, 100);
    return () => clearInterval(id);
  }, [active, resetKey]);

  return elapsed;
}

/** Time a single question from when it appears until answer submitted */
export function useQuestionTimer(questionId: string | null) {
  const startRef = useRef<number>(Date.now());

  useEffect(() => {
    if (questionId) startRef.current = Date.now();
  }, [questionId]);

  const getElapsed = () => Date.now() - startRef.current;
  return getElapsed;
}
