"use client";

import { useState } from "react";
import type { GalleryTrip } from "@/data/types";
import { ALL_TRIPS, TripFilters } from "./TripFilters";
import { TripSection } from "./TripSection";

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
        <TripSection
          key={trip.slug}
          trip={trip}
          startIndex={startIndex}
          hidden={selected !== ALL_TRIPS && selected !== trip.slug}
        />
      ))}
    </section>
  );
}
