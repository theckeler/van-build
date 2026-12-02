"use client";

import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/data/types";

type Props = {
  photo: Photo;
  /** Position in the flat list of every gallery photo, across trips. */
  index: number;
  onOpen?: (index: number) => void;
};

export function PhotoTile({ photo, index, onOpen }: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  // The error event can fire before hydration, so look once on mount.
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <button
      type="button"
      data-vb="photo-tile"
      data-index={index}
      aria-label={`Open photo: ${photo.caption}`}
      onClick={() => onOpen?.(index)}
      // A photo that fails to load hides its tile instead of leaving a hole.
      hidden={failed}
      style={{ aspectRatio: photo.ratio }}
      className="vb-photo-tile group/photo-tile relative block w-full cursor-zoom-in overflow-hidden rounded-base bg-surface"
    >
      <img
        ref={ref}
        src={`/images/thumb/${photo.file}.jpg`}
        alt={photo.caption}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="block size-full object-cover transition-transform duration-300 group-hover/photo-tile:scale-105 motion-reduce:transition-none"
      />
      <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-scrim/70 to-transparent px-3 pt-7 pb-2.5 text-left text-sm text-photo opacity-0 transition-opacity duration-250 group-hover/photo-tile:opacity-100 group-focus-visible/photo-tile:opacity-100 motion-reduce:transition-none [@media(hover:none)]:hidden">
        {photo.caption}
      </span>
    </button>
  );
}
