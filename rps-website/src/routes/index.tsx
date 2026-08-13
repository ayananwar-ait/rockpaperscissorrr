import { createFileRoute } from "@tanstack/react-router";
import { RPSApp } from "@/components/rps/RPSApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rock Paper Scissors Arena — Challenge the Computer" },
      {
        name: "description",
        content:
          "A premium Rock Paper Scissors game with glassmorphism design, streak tracking, best-of modes, and confetti victories.",
      },
      { property: "og:title", content: "Rock Paper Scissors Arena" },
      {
        property: "og:description",
        content: "Challenge the Computer in a polished, animated RPS arena.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return <RPSApp />;
}
