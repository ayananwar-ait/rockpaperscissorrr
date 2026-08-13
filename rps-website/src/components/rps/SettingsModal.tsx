import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX, Sparkles, Moon, Sun, X, Keyboard } from "lucide-react";
import type { Settings } from "@/lib/rps/types";

interface Props {
  open: boolean;
  onClose: () => void;
  settings: Settings;
  onChange: (s: Settings) => void;
}

function Toggle({
  active,
  onClick,
  label,
  description,
  iconOn,
  iconOff,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  description: string;
  iconOn: React.ReactNode;
  iconOff: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 rounded-xl glass p-3 hover:bg-white/10 transition-colors text-left"
      aria-pressed={active}
    >
      <div className="grid place-items-center w-10 h-10 rounded-lg bg-primary/20 text-primary">
        {active ? iconOn : iconOff}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium">{label}</div>
        <div className="text-xs text-muted-foreground">{description}</div>
      </div>
      <div
        className={`relative w-11 h-6 rounded-full transition-colors ${
          active ? "bg-primary" : "bg-white/10"
        }`}
      >
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className={`absolute top-0.5 ${active ? "right-0.5" : "left-0.5"} w-5 h-5 bg-white rounded-full shadow`}
        />
      </div>
    </button>
  );
}

export function SettingsModal({ open, onClose, settings, onChange }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="relative glass rounded-3xl p-6 w-full max-w-md"
            role="dialog"
            aria-modal="true"
            aria-label="Settings"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold">Settings</h2>
              <button
                onClick={onClose}
                className="grid place-items-center w-9 h-9 rounded-lg hover:bg-white/10"
                aria-label="Close settings"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <Toggle
                active={settings.sound}
                onClick={() => onChange({ ...settings, sound: !settings.sound })}
                label="Sound effects"
                description="Clicks, reveals and victory chimes"
                iconOn={<Volume2 className="w-5 h-5" />}
                iconOff={<VolumeX className="w-5 h-5" />}
              />
              <Toggle
                active={settings.animations}
                onClick={() => onChange({ ...settings, animations: !settings.animations })}
                label="Animations"
                description="Shake, confetti and transitions"
                iconOn={<Sparkles className="w-5 h-5" />}
                iconOff={<Sparkles className="w-5 h-5 opacity-40" />}
              />
              <Toggle
                active={settings.dark}
                onClick={() => onChange({ ...settings, dark: !settings.dark })}
                label="Dark mode"
                description="Use the dark gradient theme"
                iconOn={<Moon className="w-5 h-5" />}
                iconOff={<Sun className="w-5 h-5" />}
              />
            </div>
            <div className="mt-5 rounded-xl bg-white/[0.04] border border-white/5 p-4">
              <div className="flex items-center gap-2 mb-2 text-sm font-medium">
                <Keyboard className="w-4 h-4" /> Keyboard shortcuts
              </div>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li className="flex justify-between"><span>Rock</span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-foreground">R</kbd></li>
                <li className="flex justify-between"><span>Paper</span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-foreground">P</kbd></li>
                <li className="flex justify-between"><span>Scissors</span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-foreground">S</kbd></li>
              </ul>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}