/** Shape of data/trips/<slug>.json. See example.json for the privacy rules. null means not known yet. */
export type TripData = {
  slug: string;
  name: string;
  when: string;
  /** Shown under the trip title in the gallery. */
  note: string;
  /** False for gallery groups that are not trips, such as build progress. They get no trip page. */
  isTrip: boolean;
  vanTrip: boolean | null;
  tag: string | null;
  states: string[];
  nightsOut: number | null;
  where: { trailSystem: string; town: string; state: string }[];
  stats: { ridden: number; hiked: number; paddled: number; unit: string; ascentFt: number } | null;
  sources: string[];
  confirmedByTodd: boolean;
  photos: PhotoData[];
  writeup: string;
  howTheVanDid: string;
};

export type PhotoData = { file: string; caption: string };

/** ratio is width / height, measured from the thumbnail at build time. */
export type Photo = PhotoData & { ratio: number };

export type Trip = Omit<TripData, "photos"> & { photos: Photo[] };

/** What the gallery needs from a trip. Other fields stay out of the page payload. */
export type GalleryTrip = Pick<Trip, "slug" | "name" | "when" | "note" | "photos">;
