import Link from "next/link";
import type { Photo } from "@/data/types";

const HEADING = "Build progress";
const LINK_LABEL = "See the build progress";

/** The photos shown on the home page: the first ones in the build data, in order. The grid is built for four. */
function pickTeaser(photos: Photo[]): Photo[] {
  return photos.slice(0, 4);
}

/** A few build photos under the build cards, with a link to the rest. */
export function BuildTeaser({ photos }: { photos: Photo[] }) {
  return (
    <div data-vb="build-teaser" className="vb-build-teaser mt-10">
      <h3 className="mb-4 text-[clamp(18px,2vw,22px)]">{HEADING}</h3>
      <ul role="list" className="grid list-none grid-cols-2 gap-1.5 sm:gap-2.5 md:grid-cols-4">
        {pickTeaser(photos).map((photo) => (
          <li key={photo.file} className="aspect-4/3 overflow-hidden rounded-base bg-surface">
            <img
              src={`/images/thumb/${photo.file}.jpg`}
              alt={photo.caption}
              loading="lazy"
              decoding="async"
              className="block size-full object-cover"
            />
          </li>
        ))}
      </ul>
      <Link
        href="/build-log"
        className="mt-4 inline-flex min-h-tap items-center rounded-base border border-line bg-card px-4 font-medium no-underline hover:border-accent"
      >
        {LINK_LABEL}
      </Link>
    </div>
  );
}
