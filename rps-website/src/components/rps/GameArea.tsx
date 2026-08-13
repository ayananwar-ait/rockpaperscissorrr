import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, RefreshCw, Trophy } from "lucide-react";
import {
  CHOICE_EMOJI,
  CHOICE_LABEL,
  CHOICES,
  MODE_LABEL,
  type Choice,
  type Mode,
  type Result,
} from "@/lib/rps/types";

type Phase = "idle" | "shaking" | "revealed" | "matchOver";

interface Props {
  phase: Phase;
  player: Choice | null;
  computer: Choice | null;
  result: Result | null;
  mode: Mode;
  matchWins: number;
  matchLosses: number;
  matchTarget: number | null;
  animations: boolean;
  onPick: (c: Choice) => void;
  onPlayAgain: () => void;
  onResetScore: () => void;
  onModeChange: (m: Mode) => void;
}

const resultCopy: Record<Result, { title: string; cls: string }> = {
  win: { title: "You Win 🎉", cls: "text-[color:var(--win)]" },
  lose: { title: "You Lose 😢", cls: "text-[color:var(--lose)]" },
  draw: { title: "Draw 🤝", cls: "text-[color:var(--draw)]" },
};

function Hand({ choice, shaking, label }: { choice: Choice | null; shaking: boolean; label: string }) {
  return (
    <div className="flex-1 flex flex-col items-center gap-3">
      <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{label}</div>
      <div className="relative grid place-items-center w-32 h-32 sm:w-44 sm:h-44 rounded-3xl glass">
        <AnimatePresence mode="wait">
          <motion.div
            key={(choice ?? "?") + (shaking ? "-s" : "")}
            initial={{ scale: 0.5, opacity: 0, rotate: -20 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.5, opacity: 0, rotate: 20 }}
            transition={{ type: "spring", stiffness: 280, damping: 18 }}
            className={`text-6xl sm:text-7xl ${shaking ? "animate-shake-hand" : ""}`}
          >
            {shaking ? "✊" : choice ? CHOICE_EMOJI[choice] : "❔"}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function GameArea({
  phase,
  player,
  computer,
  result,
  mode,
  matchWins,
  matchLosses,
  matchTarget,
  animations,
  onPick,
  onPlayAgain,
  onResetScore,
  onModeChange,
}: Props) {
  const disabled = phase === "shaking" || phase === "matchOver";
  return (
    <section className="glass rounded-3xl p-5 sm:p-8 relative overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(MODE_LABEL) as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => onModeChange(m)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                mode === m
                  ? "bg-[image:var(--gradient-primary)] text-primary-foreground"
                  : "bg-white/5 hover:bg-white/10 text-muted-foreground"
              }`}
            >
              {MODE_LABEL[m]}
            </button>
          ))}
        </div>
        {matchTarget && (
          <div className="text-xs sm:text-sm text-muted-foreground">
            Match: <span className="text-foreground font-semibold tabular-nums">{matchWins}</span>
            <span className="opacity-50"> – </span>
            <span className="text-foreground font-semibold tabular-nums">{matchLosses}</span>
            <span className="opacity-50"> · first to {matchTarget}</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 sm:gap-6">
        <Hand choice={player} shaking={phase === "shaking" && animations} label="You" />
        <div className="text-3xl sm:text-5xl font-black text-muted-foreground/50 select-none">
          VS
        </div>
        <Hand choice={computer} shaking={phase === "shaking" && animations} label="Computer" />
      </div>

      <div className="mt-6 min-h-[3.5rem] grid place-items-center">
        <AnimatePresence mode="wait">
          {phase === "revealed" && result && (
            <motion.div
              key={result}
              initial={{ scale: 0.7, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className={`text-2xl sm:text-3xl font-black ${resultCopy[result].cls}`}
            >
              {resultCopy[result].title}
            </motion.div>
          )}
          {phase === "matchOver" && (
            <motion.div
              key="matchover"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-1"
            >
              <div className="flex items-center gap-2 text-2xl font-black">
                <Trophy className="w-6 h-6 text-[color:var(--draw)]" />
                {matchWins > matchLosses ? "Match Won" : "Match Lost"}
              </div>
              <div className="text-xs text-muted-foreground">
                Final: {matchWins} – {matchLosses}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
        {CHOICES.map((c) => (
          <motion.button
            key={c}
            onClick={() => onPick(c)}
            disabled={disabled}
            whileHover={disabled ? {} : { scale: 1.04, y: -3 }}
            whileTap={disabled ? {} : { scale: 0.96 }}
            className="group flex flex-col items-center gap-2 rounded-2xl glass py-5 sm:py-6 disabled:opacity-50 disabled:cursor-not-allowed transition-shadow hover:shadow-[0_0_30px_var(--ring)]"
            aria-label={CHOICE_LABEL[c]}
          >
            <span className="text-4xl sm:text-5xl">{CHOICE_EMOJI[c]}</span>
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-muted-foreground group-hover:text-foreground">
              {CHOICE_LABEL[c]}
            </span>
          </motion.button>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={onPlayAgain}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-medium transition-colors"
        >
          <RefreshCw className="w-4 h-4" /> Play Again
        </button>
        <button
          onClick={onResetScore}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-medium text-muted-foreground transition-colors"
        >
          <RotateCcw className="w-4 h-4" /> Reset Score
        </button>
      </div>
    </section>
  );
}