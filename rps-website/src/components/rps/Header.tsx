import { Settings as SettingsIcon, Swords } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  onOpenSettings: () => void;
  onHome: () => void;
}

export function Header({ onOpenSettings, onHome }: Props) {
  return (
    <header className="flex items-center justify-between px-4 sm:px-6 py-4">
      <motion.button
        onClick={onHome}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2 rounded-xl px-3 py-2 hover:bg-white/5 transition-colors"
        aria-label="Home"
      >
        <div className="grid place-items-center w-9 h-9 rounded-xl bg-[image:var(--gradient-primary)] glow-primary">
          <Swords className="w-5 h-5 text-primary-foreground" />
        </div>
        <span className="hidden sm:block font-semibold tracking-tight text-gradient">RPS Arena</span>
      </motion.button>
      <motion.button
        onClick={onOpenSettings}
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ scale: 1.05, rotate: 30 }}
        whileTap={{ scale: 0.95 }}
        className="grid place-items-center w-10 h-10 rounded-xl glass"
        aria-label="Open settings"
      >
        <SettingsIcon className="w-5 h-5 text-foreground/80" />
      </motion.button>
    </header>
  );
}