import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { Header } from "./Header";
import { Home } from "./Home";
import { GameArea } from "./GameArea";
import { Scoreboard } from "./Scoreboard";
import { MatchHistory } from "./MatchHistory";
import { SettingsModal } from "./SettingsModal";
import { Loading } from "./Loading";
import { Particles } from "./Particles";
import { sounds } from "@/lib/rps/sounds";
import {
  CHOICES,
  decide,
  modeTarget,
  type Choice,
  type MatchRecord,
  type Mode,
  type Result,
  type Scores,
  type Settings,
} from "@/lib/rps/types";

type Screen = "home" | "play";
type Phase = "idle" | "shaking" | "revealed" | "matchOver";

const SCORES_KEY = "rps:scores";
const SETTINGS_KEY = "rps:settings";
const HISTORY_KEY = "rps:history";
const MODE_KEY = "rps:mode";

const defaultScores: Scores = { wins: 0, losses: 0, draws: 0, streak: 0, bestStreak: 0 };
const defaultSettings: Settings = { sound: true, animations: true, dark: true };

function loadJSON<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...(JSON.parse(raw) as T) };
  } catch {
    return fallback;
  }
}

export function RPSApp() {
  const [loading, setLoading] = useState(true);
  const [screen, setScreen] = useState<Screen>("home");
  const [phase, setPhase] = useState<Phase>("idle");
  const [player, setPlayer] = useState<Choice | null>(null);
  const [computer, setComputer] = useState<Choice | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  const [scores, setScores] = useState<Scores>(defaultScores);
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [history, setHistory] = useState<MatchRecord[]>([]);
  const [mode, setMode] = useState<Mode>("unlimited");

  const [matchWins, setMatchWins] = useState(0);
  const [matchLosses, setMatchLosses] = useState(0);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [shaking, setShaking] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // hydrate
  useEffect(() => {
    setScores(loadJSON(SCORES_KEY, defaultScores));
    setSettings(loadJSON(SETTINGS_KEY, defaultSettings));
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      if (raw) setHistory(JSON.parse(raw) as MatchRecord[]);
      const m = localStorage.getItem(MODE_KEY);
      if (m === "bo3" || m === "bo5" || m === "unlimited") setMode(m);
    } catch {
      /* ignore */
    }
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  // persist
  useEffect(() => {
    localStorage.setItem(SCORES_KEY, JSON.stringify(scores));
  }, [scores]);
  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);
  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }, [history]);
  useEffect(() => {
    localStorage.setItem(MODE_KEY, mode);
  }, [mode]);

  // theme class
  useEffect(() => {
    document.documentElement.classList.toggle("dark", settings.dark);
  }, [settings.dark]);

  const target = useMemo(() => modeTarget(mode), [mode]);

  const fireConfetti = useCallback(() => {
    if (!settings.animations) return;
    void confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#a78bfa", "#7dd3fc", "#f472b6", "#fde68a"],
    });
  }, [settings.animations]);

  const triggerShake = useCallback(() => {
    if (!settings.animations) return;
    setShaking(true);
    setTimeout(() => setShaking(false), 600);
  }, [settings.animations]);

  const play = useCallback(
    (choice: Choice) => {
      if (phase === "shaking" || phase === "matchOver") return;
      if (settings.sound) sounds.click();
      setPlayer(choice);
      setComputer(null);
      setResult(null);
      setPhase("shaking");

      const computerChoice = CHOICES[Math.floor(Math.random() * 3)];
      const delay = settings.animations ? 1500 : 250;

      window.setTimeout(() => {
        const res = decide(choice, computerChoice);
        setComputer(computerChoice);
        setResult(res);
        setPhase("revealed");

        if (settings.sound) {
          if (res === "win") sounds.win();
          else if (res === "lose") sounds.lose();
          else sounds.draw();
        }
        if (res === "win") fireConfetti();
        if (res === "lose") triggerShake();

        setScores((prev) => {
          const wins = prev.wins + (res === "win" ? 1 : 0);
          const losses = prev.losses + (res === "lose" ? 1 : 0);
          const draws = prev.draws + (res === "draw" ? 1 : 0);
          const streak = res === "win" ? prev.streak + 1 : 0;
          const bestStreak = Math.max(prev.bestStreak, streak);
          return { wins, losses, draws, streak, bestStreak };
        });

        setHistory((prev) => {
          const rec: MatchRecord = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            player: choice,
            computer: computerChoice,
            result: res,
            at: Date.now(),
          };
          return [rec, ...prev].slice(0, 10);
        });

        if (target) {
          const nextWins = matchWins + (res === "win" ? 1 : 0);
          const nextLosses = matchLosses + (res === "lose" ? 1 : 0);
          setMatchWins(nextWins);
          setMatchLosses(nextLosses);
          if (nextWins >= target || nextLosses >= target) {
            setPhase("matchOver");
            if (nextWins >= target) fireConfetti();
          }
        }
      }, delay);
    },
    [phase, settings.sound, settings.animations, fireConfetti, triggerShake, target, matchWins, matchLosses],
  );

  const playAgain = useCallback(() => {
    setPlayer(null);
    setComputer(null);
    setResult(null);
    setPhase("idle");
    setMatchWins(0);
    setMatchLosses(0);
  }, []);

  const resetScore = useCallback(() => {
    setScores(defaultScores);
    setHistory([]);
    playAgain();
  }, [playAgain]);

  const changeMode = useCallback(
    (m: Mode) => {
      setMode(m);
      setMatchWins(0);
      setMatchLosses(0);
      if (phase === "matchOver") {
        setPhase("idle");
        setPlayer(null);
        setComputer(null);
        setResult(null);
      }
    },
    [phase],
  );

  // keyboard shortcuts
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (settingsOpen) return;
      if (screen !== "play") return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const k = e.key.toLowerCase();
      if (k === "r") play("rock");
      else if (k === "p") play("paper");
      else if (k === "s") play("scissors");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [play, screen, settingsOpen]);

  if (loading) return <Loading />;

  return (
    <div
      ref={rootRef}
      className={`relative min-h-screen flex flex-col ${shaking ? "animate-screen-shake" : ""}`}
    >
      <Particles count={18} />
      <div className="relative z-10 flex flex-col flex-1 max-w-6xl w-full mx-auto">
        <Header onOpenSettings={() => setSettingsOpen(true)} onHome={() => setScreen("home")} />

        <main className="flex-1 flex flex-col px-4 sm:px-6 pb-8">
          <AnimatePresence mode="wait">
            {screen === "home" ? (
              <Home
                key="home"
                onStart={() => {
                  setScreen("play");
                  playAgain();
                }}
                mode={mode}
                onModeChange={changeMode}
              />
            ) : (
              <motion.div
                key="play"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid gap-6 lg:grid-cols-3 mt-2"
              >
                <div className="lg:col-span-2 space-y-6">
                  <GameArea
                    phase={phase}
                    player={player}
                    computer={computer}
                    result={result}
                    mode={mode}
                    matchWins={matchWins}
                    matchLosses={matchLosses}
                    matchTarget={target}
                    animations={settings.animations}
                    onPick={play}
                    onPlayAgain={playAgain}
                    onResetScore={resetScore}
                    onModeChange={changeMode}
                  />
                  <Scoreboard scores={scores} />
                </div>
                <div className="lg:col-span-1">
                  <MatchHistory history={history} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className="px-6 py-5 text-center text-xs text-muted-foreground">
          Built with <span className="text-[color:var(--lose)]">❤</span> using React + Tailwind
        </footer>
      </div>

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        onChange={setSettings}
      />
    </div>
  );
}