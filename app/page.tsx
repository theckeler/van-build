import { galleryTrips } from "@/data/trips";
import { BuildCards } from "@/ui/BuildCards";
import { ControlPanel } from "@/ui/ControlPanel";
import { Gallery } from "@/ui/Gallery";
import { Hero } from "@/ui/Hero";
import { TopBar } from "@/ui/TopBar";
import { WhatsNext } from "@/ui/WhatsNext";

export default function Home() {
  return (
    <>
      <TopBar />
      <Hero />
      <main>
        <BuildCards />
        <ControlPanel />
        <WhatsNext />
        <Gallery trips={galleryTrips} />
      </main>
    </>
  );
}
