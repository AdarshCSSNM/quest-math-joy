import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getTopScores, getPersonalBest } from "@/lib/leaderboard";
import { Trophy, Zap, Brain } from "lucide-react";

export default function Leaderboard() {
  const [mode, setMode] = useState<"arithmetic" | "advanced">("arithmetic");
  const scores = getTopScores(mode);
  const best = getPersonalBest(mode);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="text-center">
          <Trophy className="mx-auto mb-3 h-10 w-10 text-accent" />
          <h1 className="text-3xl font-bold">Leaderboard</h1>
          <p className="text-muted-foreground">Your top local scores</p>
        </div>

        <div className="flex justify-center gap-2">
          <Button variant={mode === "arithmetic" ? "default" : "outline"} className="gap-2"
            onClick={() => setMode("arithmetic")}>
            <Zap className="h-4 w-4" /> Arithmetic
          </Button>
          <Button variant={mode === "advanced" ? "default" : "outline"} className="gap-2"
            onClick={() => setMode("advanced")}>
            <Brain className="h-4 w-4" /> Advanced
          </Button>
        </div>

        {best > 0 && (
          <Card className="border-accent bg-accent/5 text-center">
            <CardContent className="py-4">
              <p className="text-sm text-muted-foreground">Personal Best</p>
              <p className="font-mono text-3xl font-bold text-accent">{best}</p>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Top Scores</CardTitle>
          </CardHeader>
          <CardContent>
            {scores.length === 0 ? (
              <p className="py-8 text-center text-muted-foreground">No scores yet. Start playing!</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">#</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Accuracy</TableHead>
                    <TableHead>Difficulty</TableHead>
                    <TableHead className="text-right">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {scores.map((entry, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-bold">{i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : i + 1}</TableCell>
                      <TableCell className="font-mono font-bold">{entry.score}</TableCell>
                      <TableCell>{entry.accuracy}%</TableCell>
                      <TableCell className="capitalize">{entry.difficulty}</TableCell>
                      <TableCell className="text-right text-sm text-muted-foreground">
                        {new Date(entry.date).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
