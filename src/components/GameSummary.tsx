import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Target, Clock, RotateCcw, Home } from "lucide-react";
import { Link } from "react-router-dom";

interface GameSummaryProps {
  score: number;
  totalAnswered: number;
  correctAnswers: number;
  totalTime: number;
  personalBest: number;
  onPlayAgain: () => void;
}

export default function GameSummary({
  score,
  totalAnswered,
  correctAnswers,
  totalTime,
  personalBest,
  onPlayAgain,
}: GameSummaryProps) {
  const accuracy = totalAnswered > 0 ? Math.round((correctAnswers / totalAnswered) * 100) : 0;
  const avgTime = totalAnswered > 0 ? (totalTime / totalAnswered).toFixed(1) : "0";
  const isNewBest = score > 0 && score >= personalBest;

  return (
    <Card className="mx-auto max-w-md animate-slide-in border-2">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">
          {isNewBest ? "🎉 New Personal Best!" : "⏰ Time's Up!"}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <span className="font-mono text-6xl font-bold text-primary">{score}</span>
          <p className="mt-1 text-sm text-muted-foreground">points scored</p>
        </div>

        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="rounded-lg bg-muted p-3">
            <Target className="mx-auto mb-1 h-5 w-5 text-secondary" />
            <p className="font-mono text-lg font-bold">{accuracy}%</p>
            <p className="text-xs text-muted-foreground">Accuracy</p>
          </div>
          <div className="rounded-lg bg-muted p-3">
            <Trophy className="mx-auto mb-1 h-5 w-5 text-accent" />
            <p className="font-mono text-lg font-bold">{correctAnswers}/{totalAnswered}</p>
            <p className="text-xs text-muted-foreground">Correct</p>
          </div>
          <div className="rounded-lg bg-muted p-3">
            <Clock className="mx-auto mb-1 h-5 w-5 text-primary" />
            <p className="font-mono text-lg font-bold">{avgTime}s</p>
            <p className="text-xs text-muted-foreground">Avg Time</p>
          </div>
        </div>

        <div className="flex gap-3">
          <Button onClick={onPlayAgain} className="flex-1 gap-2" size="lg">
            <RotateCcw className="h-4 w-4" /> Play Again
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link to="/"><Home className="h-4 w-4" /></Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
