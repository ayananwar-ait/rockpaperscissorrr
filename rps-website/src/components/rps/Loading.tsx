import { motion } from "framer-motion";

export function Loading() {
  const items = ["🪨", "📄", "✂️"];
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-[image:var(--gradient-bg)]">
      <div className="flex flex-col items-center gap-6">
        <div className="flex gap-4 text-4xl">
          {items.map((i, idx) => (
            <motion.span
              key={i}
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, delay: idx * 0.15 }}
            >
              {i}
            </motion.span>
          ))}
        </div>
        <div className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
          Loading Arena
        </div>
      </div>
    </div>
  );
}