"use client";

import { useEffect, useRef, useState } from "react";
import type { GalleryTrip } from "@/data/types";

type Slide = {
  /** Position in the flat list of every gallery photo, the same number the tile carries in data-index. */
  index: number;
  file: string;
  alt: string;
  caption: string;
};

/** Finger travel, in px, that counts as a swipe. */
const SWIPE = 50;

const BUTTON = "size-14 cursor-pointer rounded-lg text-photo leading-none";
const ARROW = `${BUTTON} text-[44px] max-sm:absolute max-sm:bottom-2`;

export function toSlides(trip: GalleryTrip, startIndex = 0): Slide[] {
  const name = trip.name.split(":")[0];
  return trip.photos.map((photo, at) => ({
    index: startIndex + at,
    file: photo.file,
    alt: photo.caption,
    caption: `${photo.caption} · ${name}, ${trip.when}`,
  }));
}

type Props = {
  /** The photos that can be stepped through, in order. */
  slides: Slide[];
  /** Index of the tile that opened the viewer. Focus goes back to it. */
  openedAt: number;
  onClose: () => void;
};

/** Mounted only while a photo is open. */
export function Lightbox({ slides, openedAt, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const [current, setCurrent] = useState(openedAt);
  const position = Math.max(0, slides.findIndex((slide) => slide.index === current));
  const slide = slides[position];

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = "";
    };
  }, []);

  const step = (by: number) => setCurrent(slides[(position + by + slides.length) % slides.length]?.index ?? current);
  const close = () => ref.current?.close();

  const handleClose = () => {
    // The event arrives late. In development the effect has reopened the dialog by then.
    if (ref.current?.open) return;
    onClose();
    // Looked up again because a repack while the viewer is open remounts tiles.
    document.querySelector<HTMLElement>(`[data-vb="photo-tile"][data-index="${openedAt}"]`)?.focus();
  };

  return (
    <dialog
      ref={ref}
      data-vb="lightbox"
      aria-label="Photo viewer"
      onClose={handleClose}
      onClick={(event) => {
        // The empty space beside the photo belongs to the figure but reads as backdrop.
        const target = event.target as Element;
        if (target === event.currentTarget || target.tagName === "FIGURE") close();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}
      onTouchStart={(event) => {
        // Two fingers is a pinch zoom, not a swipe.
        touchX.current = event.touches.length === 1 ? (event.touches[0]?.clientX ?? null) : null;
      }}
      onTouchEnd={(event) => {
        const end = event.changedTouches[0];
        if (touchX.current === null || !end) return;
        const moved = end.clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(moved) > SWIPE) step(moved < 0 ? 1 : -1);
      }}
      className="vb-lightbox fixed inset-0 size-full max-h-none max-w-none grid-cols-1 items-center overscroll-contain bg-scrim/95 backdrop:bg-transparent open:grid sm:grid-cols-[auto_1fr_auto]"
    >
      {/* First in the dialog, so showModal() focuses it. */}
      <button type="button" aria-label="Close" onClick={close} className={`${BUTTON} absolute top-2 right-2 text-[36px]`}>
        ×
      </button>
      <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={`${ARROW} max-sm:left-2`}>
        ‹
      </button>
      {slide && (
        // The phone layout leaves room under the caption for the two arrows.
        <figure className="grid max-h-dvh grid-cols-[minmax(0,1fr)] justify-items-center gap-3 px-2 pt-14 pb-18 sm:pb-4">
          <img
            src={`/images/full/${slide.file}.jpg`}
            alt={slide.alt}
            className="max-h-[calc(100dvh-180px)] w-auto max-w-full rounded-lg sm:max-h-[calc(100dvh-120px)]"
          />
          <figcaption aria-live="polite" className="text-center text-[15px] text-photo">
            {slide.caption}
          </figcaption>
        </figure>
      )}
      <button type="button" aria-label="Next photo" onClick={() => step(1)} className={`${ARROW} max-sm:right-2`}>
        ›
      </button>
    </dialog>
  );
}
