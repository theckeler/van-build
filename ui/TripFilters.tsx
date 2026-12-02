"use client";

import type { GalleryTrip } from "@/data/types";

export const ALL_TRIPS = "all";

/** The trip name up to its first ":" or ",". */
const shortName = (name: string) => name.replace(/[:,].*$/, "");

type Props = {
  trips: GalleryTrip[];
  /** A trip slug, or ALL_TRIPS. */
  selected: string;
  onSelect: (selected: string) => void;
};

export function TripFilters({ trips, selected, onSelect }: Props) {
  const options = [
    { id: ALL_TRIPS, label: "All trips" },
    ...trips.map((trip) => ({ id: trip.slug, label: shortName(trip.name) })),
  ];

  return (
    <div data-vb="trip-filters" role="group" aria-label="Filter by trip" className="vb-trip-filters flex flex-wrap gap-2">
      {options.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          aria-pressed={id === selected}
          onClick={() => onSelect(id)}
          className="min-h-tap rounded-full border border-line bg-card px-4 text-[14px] leading-[normal] font-medium aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-ink"
        >
          {label}
        </button>
      ))}
    </div>
  );
}
