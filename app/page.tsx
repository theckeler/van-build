import { buildLog, trips } from "@/data/trips";
import { Adventures } from "@/ui/Adventures";
import { BuildCards } from "@/ui/BuildCards";
import { BuildTeaser } from "@/ui/BuildTeaser";
import { ControlPanel } from "@/ui/ControlPanel";
import { Hero } from "@/ui/Hero";
import { TopBar } from "@/ui/TopBar";
import { WhatsNext } from "@/ui/WhatsNext";

export default function Home() {
  return (
    <>
      <TopBar />
      <Hero />
      <main>
        <BuildCards>
          <BuildTeaser photos={buildLog.photos} />
        </BuildCards>
        <ControlPanel />
        <WhatsNext />
        <Adventures trips={trips} />
      </main>
    </>
  );
}
