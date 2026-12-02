import type { GalleryTrip, Trip, TripData } from "./types";
import measured from "./generated/ratios.json";
import adk from "./trips/adk.json";
import at from "./trips/at.json";
import build from "./trips/build.json";
import michigan from "./trips/michigan.json";
import pisgah from "./trips/pisgah.json";

const ratios: Record<string, number> = measured;

function withRatios(trip: TripData): Trip {
  return {
    ...trip,
    photos: trip.photos.map((photo) => {
      const ratio = ratios[photo.file];
      if (!ratio) throw new Error(`${trip.slug}: no image file for photo "${photo.file}"`);
      return { ...photo, ratio };
    }),
  };
}

/** Gallery order, same as the static site. */
const order: TripData[] = [build, pisgah, adk, michigan, at];

export const trips: Trip[] = order.map(withRatios);

export const galleryTrips: GalleryTrip[] = trips.map(({ slug, name, when, note, photos }) => ({
  slug,
  name,
  when,
  note,
  photos,
}));
