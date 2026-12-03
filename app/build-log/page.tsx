import type { Metadata } from "next";
import { buildLog } from "@/data/trips";
import { TopBar } from "@/ui/TopBar";
import { TripHeader } from "@/ui/TripHeader";
import { TripPhotos } from "@/ui/TripPhotos";

const { slug, name, when, note, photos } = buildLog;
const cover = photos[0];

export const metadata: Metadata = {
  title: `${name} · Sprinter Build Sheet`,
  description: note,
  openGraph: { title: name, description: note, images: cover ? [`/images/full/${cover.file}.jpg`] : [] },
};

export default function BuildLogPage() {
  return (
    <>
      <TopBar base="/" />
      {/* A fixed top padding clears the bar, so nothing moves when its height is measured. */}
      <main className="px-(--pad) pt-24 pb-[clamp(40px,6vw,80px)]">
        <TripHeader name={name} when={when} note={note} />
        <TripPhotos trip={{ slug, name, when, note, photos }} />
      </main>
    </>
  );
}
