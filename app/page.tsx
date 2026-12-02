import { TopBar } from "@/ui/TopBar";

// Placeholders, replaced one by one as components are ported. Keep the ids.
const PLACEHOLDERS = [
  { id: "build", title: "What's installed" },
  { id: "panel", title: "Control panel" },
  { id: "next", title: "What's next" },
  { id: "gallery", title: "Where it's been" },
];

export default function Home() {
  return (
    <>
      <TopBar />
      <header data-vb="hero" className="grid min-h-[min(86vh,820px)] items-end bg-scrim px-(--pad) py-20 text-photo">
        <h1 className="text-[clamp(38px,6.4vw,72px)]">2023 Sprinter 2500 AWD</h1>
      </header>
      <main>
        {PLACEHOLDERS.map(({ id, title }) => (
          <section key={id} id={id} className="min-h-screen px-(--pad) py-20 even:bg-surface">
            <h2>{title}</h2>
          </section>
        ))}
      </main>
    </>
  );
}
