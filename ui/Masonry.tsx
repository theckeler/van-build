"use client";

import { useLayoutEffect, useState } from "react";
import type { Photo } from "@/data/types";
import { PhotoTile } from "./PhotoTile";

/** Minimum window width for each column count, widest first. Below the last one there are 2. */
const COLUMN_QUERIES = [
  { query: "(min-width: 1240px)", columns: 5 },
  { query: "(min-width: 900px)", columns: 4 },
  { query: "(min-width: 640px)", columns: 3 },
];

/**
 * Until the width is known, wide screens keep the 2 column layout unseen, so the repack is not a visible shift
 * (opening /#gallery scored 0.39 without this). The timed reveal covers a script bundle that never arrives.
 * Phones and pages without scripting show the columns at once.
 */
const HIDE_UNTIL_MEASURED = `
@media (scripting: enabled) and (min-width: 640px) {
  .vb-masonry[data-unmeasured] { visibility: hidden; animation: vb-masonry-reveal 0s linear 3s forwards; }
}
@keyframes vb-masonry-reveal { to { visibility: visible; } }
`;

/** The server has no width, so it renders this many. */
const BASE_COLUMNS = 2;

/** Listens on the thresholds only, so a resize that stays between two of them does nothing. */
function useColumnCount() {
  const [count, setCount] = useState<number | null>(null);

  // A layout effect, so the repack lands before React's first client paint.
  useLayoutEffect(() => {
    const lists = COLUMN_QUERIES.map(({ query, columns }) => ({ media: window.matchMedia(query), columns }));
    const update = () => setCount(lists.find(({ media }) => media.matches)?.columns ?? BASE_COLUMNS);
    update();
    lists.forEach(({ media }) => media.addEventListener("change", update));
    return () => lists.forEach(({ media }) => media.removeEventListener("change", update));
  }, []);

  return { count: count ?? BASE_COLUMNS, measured: count !== null };
}

/** Drops each photo into the shortest column, so the columns end close to even. */
function pack(photos: Photo[], count: number) {
  const columns = Array.from({ length: count }, () => ({ height: 0, items: [] as { photo: Photo; at: number }[] }));
  photos.forEach((photo, at) => {
    const shortest = columns.reduce((best, column) => (column.height < best.height ? column : best));
    shortest.items.push({ photo, at });
    // Heights are in column widths.
    shortest.height += 1 / photo.ratio;
  });
  return columns.map((column) => column.items);
}

type Props = {
  photos: Photo[];
  /** Index of the first photo in the flat list of every gallery photo. */
  startIndex?: number;
  onOpen?: (index: number) => void;
};

export function Masonry({ photos, startIndex = 0, onOpen }: Props) {
  const { count, measured } = useColumnCount();

  return (
    <div
      data-vb="masonry"
      data-unmeasured={measured ? undefined : ""}
      className="vb-masonry flex items-start gap-1.5 sm:gap-2.5"
    >
      <style href="vb-masonry" precedence="default">
        {HIDE_UNTIL_MEASURED}
      </style>
      {pack(photos, count).map((items, column) => (
        <div key={column} className="flex flex-1 flex-col gap-1.5 sm:gap-2.5">
          {items.map(({ photo, at }) => (
            <PhotoTile key={photo.file} photo={photo} index={startIndex + at} onOpen={onOpen} />
          ))}
        </div>
      ))}
    </div>
  );
}
