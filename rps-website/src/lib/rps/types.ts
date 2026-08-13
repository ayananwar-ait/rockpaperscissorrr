export type Choice = "rock" | "paper" | "scissors";
export type Result = "win" | "lose" | "draw";
export type Mode = "bo3" | "bo5" | "unlimited";

export interface Scores {
  wins: number;
  losses: number;
  draws: number;
  streak: number;
  bestStreak: number;
}

export interface MatchRecord {
  id: string;
  player: Choice;
  computer: Choice;
  result: Result;
  at: number;
}

export interface Settings {
  sound: boolean;
  animations: boolean;
  dark: boolean;
}

export const CHOICES: Choice[] = ["rock", "paper", "scissors"];

export const CHOICE_EMOJI: Record<Choice, string> = {
  rock: "🪨",
  paper: "📄",
  scissors: "✂️",
};

export const CHOICE_LABEL: Record<Choice, string> = {
  rock: "Rock",
  paper: "Paper",
  scissors: "Scissors",
};

export function decide(player: Choice, computer: Choice): Result {
  if (player === computer) return "draw";
  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    return "win";
  }
  return "lose";
}

export function modeTarget(mode: Mode): number | null {
  if (mode === "bo3") return 2;
  if (mode === "bo5") return 3;
  return null;
}

export const MODE_LABEL: Record<Mode, string> = {
  bo3: "Best of 3",
  bo5: "Best of 5",
  unlimited: "Unlimited",
};