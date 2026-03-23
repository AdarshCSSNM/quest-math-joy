export interface LeaderboardEntry {
  score: number;
  accuracy: number;
  difficulty: string;
  date: string;
  mode: string;
}

const STORAGE_KEY = "mathgames_leaderboard";

export function getLeaderboard(): LeaderboardEntry[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export function addToLeaderboard(entry: LeaderboardEntry) {
  const board = getLeaderboard();
  board.push(entry);
  board.sort((a, b) => b.score - a.score);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(board.slice(0, 50)));
}

export function getTopScores(mode: string, limit = 10): LeaderboardEntry[] {
  return getLeaderboard().filter((e) => e.mode === mode).slice(0, limit);
}

export function getPersonalBest(mode: string): number {
  const scores = getLeaderboard().filter((e) => e.mode === mode);
  return scores.length > 0 ? scores[0].score : 0;
}
