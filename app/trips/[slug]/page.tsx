import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { trips } from "@/data/trips";
import { TopBar } from "@/ui/TopBar";
import { TripDetails } from "@/ui/TripDetails";
import { TripHeader } from "@/ui/TripHeader";
import { TripPhotos } from "@/ui/TripPhotos";

/** Gallery groups that are not trips, such as build progress, get no page. */
const pages = trips.filter((trip) => trip.isTrip);

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return pages.map(({ slug }) => ({ slug }));
}

async function findTrip({ params }: Props) {
  const { slug } = await params;
  return pages.find((trip) => trip.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { name, note, photos } = await findTrip(props);
  const cover = photos[0];
  return {
    title: `${name} · Sprinter Build Sheet`,
    description: note,
    openGraph: { title: name, description: note, images: cover ? [`/images/full/${cover.file}.jpg`] : [] },
  };
}

export default async function TripPage(props: Props) {
  const trip = await findTrip(props);
  const { slug, name, when, note, photos } = trip;

  return (
    <>
      <TopBar base="/" />
      {/* A fixed top padding clears the bar, so nothing moves when its height is measured. */}
      <main className="px-(--pad) pt-24 pb-[clamp(40px,6vw,80px)]">
        <TripHeader name={name} when={when} note={note} />
        <TripPhotos trip={{ slug, name, when, note, photos }} />
        <TripDetails trip={trip} />
      </main>
    </>
  );
}
