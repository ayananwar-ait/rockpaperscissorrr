import { AnimatePresence, motion } from "framer-motion";
import { CHOICE_EMOJI, CHOICE_LABEL, type MatchRecord } from "@/lib/rps/types";
import { History } from "lucide-react";

const resultStyles: Record<MatchRecord["result"], { label: string; cls: string }> = {
  win: { label: "WIN", cls: "bg-[color-mix(in_oklab,var(--win)_25%,transparent)] text-[color:var(--win)]" },
  lose: { label: "LOSS", cls: "bg-[color-mix(in_oklab,var(--lose)_25%,transparent)] text-[color:var(--lose)]" },
  draw: { label: "DRAW", cls: "bg-[color-mix(in_oklab,var(--draw)_25%,transparent)] text-[color:var(--draw)]" },
};

export function MatchHistory({ history }: { history: MatchRecord[] }) {
  return (
    <section className="glass rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <History className="w-4 h-4 text-muted-foreground" />
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Match History
        </h2>
        <span className="ml-auto text-xs text-muted-foreground">Last {history.length} / 10</span>
      </div>
      {history.length === 0 ? (
        <p className="text-sm text-muted-foreground py-6 text-center">
          No matches yet. Play your first round.
        </p>
      ) : (
        <ul className="space-y-2">
          <AnimatePresence initial={false}>
            {history.map((m) => {
              const r = resultStyles[m.result];
              return (
                <motion.li
                  key={m.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/5 px-3 py-2"
                >
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-md tracking-wider ${r.cls}`}>
                    {r.label}
                  </span>
                  <span className="text-base" aria-label={CHOICE_LABEL[m.player]}>
                    {CHOICE_EMOJI[m.player]}
                  </span>
                  <span className="text-xs text-muted-foreground">vs</span>
                  <span className="text-base" aria-label={CHOICE_LABEL[m.computer]}>
                    {CHOICE_EMOJI[m.computer]}
                  </span>
                  <span className="ml-auto text-xs text-muted-foreground tabular-nums">
                    {new Date(m.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}
    </section>
  );
}