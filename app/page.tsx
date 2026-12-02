import { BuildCards } from "@/ui/BuildCards";
import { ControlPanel } from "@/ui/ControlPanel";
import { Hero } from "@/ui/Hero";
import { TopBar } from "@/ui/TopBar";

// Placeholders, replaced one by one as components are ported. Keep the ids.
const PLACEHOLDERS = [
  { id: "next", title: "What's next" },
  { id: "gallery", title: "Where it's been" },
];

export default function Home() {
  return (
    <>
      <TopBar />
      <Hero />
      <main>
        <BuildCards />
        <ControlPanel />
        {PLACEHOLDERS.map(({ id, title }) => (
          <section key={id} id={id} className="min-h-screen px-(--pad) py-20 even:bg-surface">
            <h2>{title}</h2>
          </section>
        ))}
      </main>
    </>
  );
}
