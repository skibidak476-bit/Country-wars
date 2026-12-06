import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Geography War" },
      { name: "description", content: "Strategická hra: vyber mapu, roztoč kola a založ svůj stát." },
    ],
  }),
  component: Index,
});

// The game is a self-contained page in public/game; see AGENTS.md.
function Index() {
  return (
    <iframe
      src="/game/index.html"
      title="Geography War"
      className="block h-screen w-full border-0"
      style={{ backgroundColor: "#0e1a24" }}
    />
  );
}
