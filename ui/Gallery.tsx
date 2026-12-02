"use client";

import { useState } from "react";
import type { GalleryTrip } from "@/data/types";
import { Masonry } from "./Masonry";
import { ALL_TRIPS, TripFilters } from "./TripFilters";

const HEADING = "Where it's been";

/** Pairs each trip with the flat index of its first photo, for the photo viewer. */
function withStartIndex(trips: GalleryTrip[]) {
  let next = 0;
  return trips.map((trip) => {
    const startIndex = next;
    next += trip.photos.length;
    return { trip, startIndex };
  });
}

export function Gallery({ trips }: { trips: GalleryTrip[] }) {
  const [selected, setSelected] = useState(ALL_TRIPS);

  return (
    <section data-vb="gallery" id="gallery" className="vb-gallery px-(--pad) py-[clamp(40px,6vw,80px)]">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <h2>{HEADING}</h2>
        <TripFilters trips={trips} selected={selected} onSelect={setSelected} />
      </div>
      {withStartIndex(trips).map(({ trip, startIndex }) => (
        // Hidden rather than removed, so photo indexes stay put and nothing repacks or reloads.
        <section
          key={trip.slug}
          data-trip={trip.slug}
          hidden={selected !== ALL_TRIPS && selected !== trip.slug}
          className="mb-14"
        >
          <div className="mb-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1.5 py-2.5">
            <h3 className="text-[clamp(20px,2.4vw,26px)]">{trip.name}</h3>
            <span className="rounded-full bg-soft px-2.5 py-[3px] text-[13px] font-semibold whitespace-nowrap text-accent">
              {trip.when}
            </span>
          </div>
          <p className="mb-4.5 max-w-[70ch] text-muted">{trip.note}</p>
          <Masonry photos={trip.photos} startIndex={startIndex} />
        </section>
      ))}
    </section>
  );
}
