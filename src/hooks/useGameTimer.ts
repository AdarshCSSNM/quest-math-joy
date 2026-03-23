import { useState, useEffect, useCallback, useRef } from "react";

export function useGameTimer(totalTime: number) {
  const [timeLeft, setTimeLeft] = useState(totalTime);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    if (!isRunning) return;
    intervalRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(intervalRef.current);
          setIsRunning(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const start = useCallback(() => {
    setTimeLeft(totalTime);
    setIsRunning(true);
  }, [totalTime]);

  const reset = useCallback(() => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setTimeLeft(totalTime);
  }, [totalTime]);

  return { timeLeft, isRunning, isFinished: timeLeft === 0 && !isRunning, start, reset };
}
