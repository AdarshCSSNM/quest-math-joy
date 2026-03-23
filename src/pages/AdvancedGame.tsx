import { useState, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { generateAdvancedProblem, type Difficulty } from "@/lib/mathProblems";
import { addToLeaderboard, getPersonalBest } from "@/lib/leaderboard";
import { useGameTimer } from "@/hooks/useGameTimer";
import GameTimer from "@/components/GameTimer";
import GameSummary from "@/components/GameSummary";
import { Brain, Flame } from "lucide-react";

const GAME_DURATION = 90;

export default function AdvancedGame() {
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [gameState, setGameState] = useState<"setup" | "playing" | "finished">("setup");
  const [problem, setProblem] = useState(generateAdvancedProblem("medium"));
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const timer = useGameTimer(GAME_DURATION);

  const startGame = useCallback(() => {
    setScore(0); setStreak(0); setTotalAnswered(0); setCorrectAnswers(0);
    setProblem(generateAdvancedProblem(difficulty));
    setFeedback(null); setSelectedChoice(null);
    setGameState("playing");
    timer.start();
  }, [difficulty, timer]);

  useEffect(() => {
    if (timer.isFinished && gameState === "playing") {
      setGameState("finished");
      addToLeaderboard({
        score, accuracy: totalAnswered > 0 ? Math.round((correctAnswers / totalAnswered) * 100) : 0,
        difficulty, date: new Date().toISOString(), mode: "advanced",
      });
    }
  }, [timer.isFinished, gameState, score, totalAnswered, correctAnswers, difficulty]);

  const selectAnswer = useCallback((choice: number) => {
    if (feedback) return;
    setSelectedChoice(choice);
    setTotalAnswered((t) => t + 1);
    const correct = choice === problem.answer;
    if (correct) {
      setScore((s) => s + 15 + Math.min(streak, 5) * 3);
      setStreak((s) => s + 1);
      setCorrectAnswers((c) => c + 1);
      setFeedback("correct");
    } else {
      setStreak(0);
      setFeedback("wrong");
    }
    setTimeout(() => {
      setFeedback(null); setSelectedChoice(null);
      setProblem(generateAdvancedProblem(difficulty));
    }, 600);
  }, [feedback, problem.answer, streak, difficulty]);

  if (gameState === "finished") {
    return (
      <div className="container mx-auto px-4 py-12">
        <GameSummary
          score={score} totalAnswered={totalAnswered} correctAnswers={correctAnswers}
          totalTime={GAME_DURATION} personalBest={getPersonalBest("advanced")}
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
            <Brain className="mx-auto mb-2 h-10 w-10 text-primary" />
            <CardTitle className="text-2xl">Advanced Math Challenge</CardTitle>
            <p className="text-sm text-muted-foreground">Matrices, probability, statistics & combinatorics — {GAME_DURATION}s!</p>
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
              <Brain className="h-4 w-4" /> Start Challenge
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const topicColors: Record<string, string> = {
    matrix: "bg-primary text-primary-foreground",
    probability: "bg-secondary text-secondary-foreground",
    statistics: "bg-accent text-accent-foreground",
    combinatorics: "bg-destructive text-destructive-foreground",
  };

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-lg space-y-6">
        <GameTimer timeLeft={timer.timeLeft} totalTime={GAME_DURATION} />

        <div className="flex items-center justify-between text-sm">
          <span className="font-mono font-bold text-primary">Score: {score}</span>
          <Badge className={topicColors[problem.topic] || ""}>{problem.topic}</Badge>
          {streak > 1 && (
            <span className="flex items-center gap-1 text-accent font-semibold">
              <Flame className="h-4 w-4" /> {streak}x
            </span>
          )}
        </div>

        <Card>
          <CardContent className="p-6 text-center">
            <p className="whitespace-pre-line font-mono text-xl font-bold leading-relaxed md:text-2xl">
              {problem.question}
            </p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-3">
          {problem.choices?.map((choice, i) => {
            let variant: "outline" | "default" | "destructive" = "outline";
            if (feedback && selectedChoice === choice) {
              variant = feedback === "correct" ? "default" : "destructive";
            }
            if (feedback && choice === problem.answer && feedback === "wrong") {
              variant = "default";
            }
            return (
              <Button key={i} variant={variant} size="lg"
                className={`font-mono text-lg h-14 ${feedback && choice === problem.answer ? "bg-success text-success-foreground hover:bg-success" : ""}`}
                onClick={() => selectAnswer(choice)} disabled={!!feedback}>
                {choice}
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
