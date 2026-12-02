"use client";

import { useState } from "react";
import type { GalleryTrip } from "@/data/types";
import { Lightbox, toSlides } from "./Lightbox";
import { Masonry } from "./Masonry";

/** One trip's masonry and photo viewer, for its own page. */
export function TripPhotos({ trip }: { trip: GalleryTrip }) {
  const [openedAt, setOpenedAt] = useState<number | null>(null);

  return (
    <div data-vb="trip-photos" className="vb-trip-photos">
      <Masonry photos={trip.photos} onOpen={setOpenedAt} />
      {openedAt !== null && <Lightbox slides={toSlides(trip)} openedAt={openedAt} onClose={() => setOpenedAt(null)} />}
    </div>
  );
}
