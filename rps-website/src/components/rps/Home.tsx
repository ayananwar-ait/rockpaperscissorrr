import { motion } from "framer-motion";
import { Play, Hand, Scissors, Square } from "lucide-react";
import { Particles } from "./Particles";
import { MODE_LABEL, type Mode } from "@/lib/rps/types";

interface Props {
  onStart: () => void;
  mode: Mode;
  onModeChange: (m: Mode) => void;
}

export function Home({ onStart, mode, onModeChange }: Props) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      className="relative flex-1 grid place-items-center px-4 py-10"
    >
      <Particles count={28} />
      <div className="relative z-10 max-w-2xl w-full text-center">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 16 }}
          className="inline-flex items-center gap-3 mb-8 px-4 py-2 rounded-full glass"
        >
          <Hand className="w-4 h-4 text-primary" />
          <Square className="w-3.5 h-3.5 text-accent" />
          <Scissors className="w-4 h-4 text-[color:var(--draw)]" />
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Player vs Computer
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.05]"
        >
          <span className="text-gradient">Rock Paper Scissors</span>
          <br />
          <span className="text-foreground">Arena</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-5 text-lg sm:text-xl text-muted-foreground"
        >
          Challenge the Computer
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex flex-col items-center gap-5"
        >
          <div className="flex flex-wrap justify-center gap-2">
            {(Object.keys(MODE_LABEL) as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => onModeChange(m)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  mode === m
                    ? "bg-[image:var(--gradient-primary)] text-primary-foreground glow-primary"
                    : "glass hover:bg-white/10"
                }`}
              >
                {MODE_LABEL[m]}
              </button>
            ))}
          </div>
          <motion.button
            onClick={onStart}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-[image:var(--gradient-primary)] text-primary-foreground font-semibold text-lg glow-primary"
          >
            <Play className="w-5 h-5 fill-current" />
            Start Game
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
}