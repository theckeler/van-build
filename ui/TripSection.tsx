import type { GalleryTrip } from "@/data/types";
import { Masonry } from "./Masonry";

type Props = {
  trip: GalleryTrip;
  /** Index of this trip's first photo in the flat list of every gallery photo. */
  startIndex: number;
  hidden?: boolean;
  onOpen?: (index: number) => void;
};

export function TripSection({ trip, startIndex, hidden, onOpen }: Props) {
  return (
    <section data-vb="trip-section" data-trip={trip.slug} hidden={hidden} className="vb-trip-section mb-14">
      {/* Sticks under the top bar until this section ends. No ancestor may set overflow hidden or auto. */}
      <div className="sticky top-(--bar-h,60px) z-4 mb-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1.5 bg-bg/90 py-2.5 backdrop-blur-[10px]">
        <h3 className="text-[clamp(20px,2.4vw,26px)]">{trip.name}</h3>
        <span className="rounded-full bg-soft px-2.5 py-[3px] text-[13px] font-semibold whitespace-nowrap text-accent">
          {trip.when}
        </span>
      </div>
      <p className="mb-4.5 max-w-[70ch] text-muted">{trip.note}</p>
      <Masonry photos={trip.photos} startIndex={startIndex} onOpen={onOpen} />
    </section>
  );
}
