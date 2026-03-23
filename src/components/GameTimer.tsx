import { Progress } from "@/components/ui/progress";

interface GameTimerProps {
  timeLeft: number;
  totalTime: number;
}

export default function GameTimer({ timeLeft, totalTime }: GameTimerProps) {
  const pct = (timeLeft / totalTime) * 100;
  const isLow = timeLeft <= 10;

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-sm font-medium">
        <span className={isLow ? "text-destructive animate-pulse font-bold" : "text-muted-foreground"}>
          ⏱ {timeLeft}s
        </span>
      </div>
      <Progress
        value={pct}
        className={`h-3 transition-all ${isLow ? "[&>div]:bg-destructive" : "[&>div]:bg-primary"}`}
      />
    </div>
  );
}
