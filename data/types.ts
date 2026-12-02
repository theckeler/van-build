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
  /** Photo shown on the home page card. Defaults to the first photo. */
  cover?: string;
  states: string[];
  nightsOut: number | null;
  /** area is a rough [lon, lat] of the public area, one decimal at most, for a map link. Never a camp, a track or a spot. */
  where: { trailSystem: string; town: string; state: string; area?: number[] }[];
  /** packBaseLb is pack weight without food and water. packListUrl is the shared gear list it came from. */
  stats: { ridden: number; hiked: number; paddled: number; unit: string; ascentFt: number; packBaseLb?: number; packListUrl?: string } | null;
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
