import { useState, useCallback, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { generateArithmeticProblem, type Difficulty } from "@/lib/mathProblems";
import { addToLeaderboard, getPersonalBest } from "@/lib/leaderboard";
import { useGameTimer } from "@/hooks/useGameTimer";
import GameTimer from "@/components/GameTimer";
import GameSummary from "@/components/GameSummary";
import { Zap, Flame } from "lucide-react";

const GAME_DURATION = 60;

export default function ArithmeticGame() {
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [gameState, setGameState] = useState<"setup" | "playing" | "finished">("setup");
  const [problem, setProblem] = useState(generateArithmeticProblem("medium"));
  const [userAnswer, setUserAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useGameTimer(GAME_DURATION);

  const startGame = useCallback(() => {
    setScore(0); setStreak(0); setTotalAnswered(0); setCorrectAnswers(0);
    setProblem(generateArithmeticProblem(difficulty));
    setUserAnswer(""); setFeedback(null);
    setGameState("playing");
    timer.start();
  }, [difficulty, timer]);

  useEffect(() => {
    if (timer.isFinished && gameState === "playing") {
      setGameState("finished");
      addToLeaderboard({
        score, accuracy: totalAnswered > 0 ? Math.round((correctAnswers / totalAnswered) * 100) : 0,
        difficulty, date: new Date().toISOString(), mode: "arithmetic",
      });
    }
  }, [timer.isFinished, gameState, score, totalAnswered, correctAnswers, difficulty]);

  useEffect(() => {
    if (gameState === "playing") inputRef.current?.focus();
  }, [gameState, problem]);

  const submitAnswer = useCallback(() => {
    if (!userAnswer.trim()) return;
    const num = parseFloat(userAnswer);
    const correct = num === problem.answer;
    setTotalAnswered((t) => t + 1);
    if (correct) {
      const streakBonus = Math.min(streak, 5);
      setScore((s) => s + 10 + streakBonus * 2);
      setStreak((s) => s + 1);
      setCorrectAnswers((c) => c + 1);
      setFeedback("correct");
    } else {
      setStreak(0);
      setFeedback("wrong");
    }
    setTimeout(() => {
      setFeedback(null);
      setProblem(generateArithmeticProblem(difficulty));
      setUserAnswer("");
    }, 300);
  }, [userAnswer, problem.answer, streak, difficulty]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") submitAnswer();
  };

  if (gameState === "finished") {
    return (
      <div className="container mx-auto px-4 py-12">
        <GameSummary
          score={score} totalAnswered={totalAnswered} correctAnswers={correctAnswers}
          totalTime={GAME_DURATION} personalBest={getPersonalBest("arithmetic")}
          onPlayAgain={() => { timer.reset(); setGameState("setup"); }}
        />
      </div>
    );
  }

  if (gameState === "setup") {
    return (
      <div className="container mx-auto flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <Zap className="mx-auto mb-2 h-10 w-10 text-accent" />
            <CardTitle className="text-2xl">Arithmetic Speed Challenge</CardTitle>
            <p className="text-sm text-muted-foreground">Solve as many problems as you can in {GAME_DURATION} seconds!</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="mb-2 text-sm font-medium">Difficulty</p>
              <div className="flex gap-2">
                {(["easy", "medium", "hard"] as Difficulty[]).map((d) => (
                  <Button key={d} variant={difficulty === d ? "default" : "outline"} className="flex-1 capitalize"
                    onClick={() => setDifficulty(d)}>
                    {d}
                  </Button>
                ))}
              </div>
            </div>
            <Button onClick={startGame} size="lg" className="w-full gap-2 text-base">
              <Zap className="h-4 w-4" /> Start Challenge
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <GameTimer timeLeft={timer.timeLeft} totalTime={GAME_DURATION} />

        <div className="flex items-center justify-between text-sm">
          <span className="font-mono font-bold text-primary">Score: {score}</span>
          {streak > 1 && (
            <span className="flex items-center gap-1 text-accent font-semibold">
              <Flame className="h-4 w-4" /> {streak}x streak!
            </span>
          )}
        </div>

        <Card className={`transition-all ${feedback === "correct" ? "animate-pulse-success border-success" : feedback === "wrong" ? "animate-pulse-destructive border-destructive" : ""}`}>
          <CardContent className="p-8 text-center">
            <p className="font-mono text-4xl font-bold tracking-wide">{problem.question}</p>
          </CardContent>
        </Card>

        <div className="flex gap-2">
          <Input ref={inputRef} type="number" value={userAnswer} onChange={(e) => setUserAnswer(e.target.value)}
            onKeyDown={handleKeyDown} placeholder="Your answer..." className="font-mono text-lg text-center" autoFocus />
          <Button onClick={submitAnswer} size="lg">Submit</Button>
        </div>
      </div>
    </div>
  );
}
