import type { GalleryTrip, Trip, TripData } from "./types";
import measured from "./generated/ratios.json";
import adk from "./trips/adk.json";
import at from "./trips/at.json";
import at23 from "./trips/at23.json";
import build from "./trips/build.json";
import gray from "./trips/gray.json";
import mi26 from "./trips/mi26.json";
import michigan from "./trips/michigan.json";
import nwmi23 from "./trips/nwmi23.json";
import pisgah from "./trips/pisgah.json";
import roan from "./trips/roan.json";
import tn26 from "./trips/tn26.json";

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

/** Gallery order: build progress, van trips newest first, then on-foot, bikepacking and pre-van trips. */
const order: TripData[] = [build, tn26, mi26, pisgah, adk, michigan, at, at23, nwmi23, gray, roan];

export const trips: Trip[] = order.map(withRatios);

export const galleryTrips: GalleryTrip[] = trips.map(({ slug, name, when, note, photos }) => ({
  slug,
  name,
  when,
  note,
  photos,
}));
