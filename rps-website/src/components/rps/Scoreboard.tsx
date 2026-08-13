import { Trophy, Skull, Handshake, Flame, Crown, Percent } from "lucide-react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";
import type { Scores } from "@/lib/rps/types";

function Counter({ value }: { value: number }) {
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v).toString());
  useEffect(() => {
    const controls = animate(mv, value, { duration: 0.6, ease: "easeOut" });
    return controls.stop;
  }, [value, mv]);
  return <motion.span>{rounded}</motion.span>;
}

function Stat({
  icon: Icon,
  label,
  value,
  accent,
  suffix,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  accent: string;
  suffix?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-4 flex items-center gap-3"
    >
      <div className={`grid place-items-center w-10 h-10 rounded-xl ${accent}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="text-xl font-bold tabular-nums">
          <Counter value={value} />
          {suffix}
        </div>
      </div>
    </motion.div>
  );
}

export function Scoreboard({ scores }: { scores: Scores }) {
  const total = scores.wins + scores.losses + scores.draws;
  const winPct = total === 0 ? 0 : Math.round((scores.wins / total) * 100);
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
      <Stat icon={Trophy} label="Wins" value={scores.wins} accent="bg-[color-mix(in_oklab,var(--win)_25%,transparent)] text-[color:var(--win)]" />
      <Stat icon={Skull} label="Losses" value={scores.losses} accent="bg-[color-mix(in_oklab,var(--lose)_25%,transparent)] text-[color:var(--lose)]" />
      <Stat icon={Handshake} label="Draws" value={scores.draws} accent="bg-[color-mix(in_oklab,var(--draw)_25%,transparent)] text-[color:var(--draw)]" />
      <Stat icon={Percent} label="Win Rate" value={winPct} suffix="%" accent="bg-primary/20 text-primary" />
      <Stat icon={Flame} label="Streak" value={scores.streak} accent="bg-accent/20 text-accent" />
      <Stat icon={Crown} label="Best Streak" value={scores.bestStreak} accent="bg-[color-mix(in_oklab,var(--draw)_25%,transparent)] text-[color:var(--draw)]" />
    </div>
  );
}