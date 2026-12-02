import type { Trip } from "@/data/types";
import { ExternalIcon } from "./ExternalIcon";
import { PackList } from "./PackList";

const DISTANCES = [
  { key: "ridden", label: "Ridden" },
  { key: "hiked", label: "Hiked" },
  { key: "paddled", label: "Paddled" },
] as const;

const LINK =
  "inline-flex min-h-tap items-center underline decoration-accent/55 decoration-[1.5px] underline-offset-[3px] hover:text-accent hover:decoration-accent";

/** Zoomed out far enough to show the area around a place, not a spot in it. */
function gaiaArea(lonLat: number[]) {
  return `https://www.gaiagps.com/map/?loc=10/${lonLat.map((n) => n.toFixed(1)).join("/")}`;
}

function statRows(stats: Trip["stats"]) {
  if (!stats) return [];
  const rows: { label: string; value: string }[] = DISTANCES.filter(({ key }) => stats[key] > 0).map(({ key, label }) => ({
    label,
    value: `${stats[key].toLocaleString("en-US")} ${stats.unit}`,
  }));
  if (stats.ascentFt > 0) rows.push({ label: "Ascent", value: `${stats.ascentFt.toLocaleString("en-US")} ft` });
  if (stats.packBaseLb) rows.push({ label: "Pack base weight", value: `${stats.packBaseLb.toFixed(1)} lb` });
  return rows;
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6 max-w-[70ch]">
      <h2 className="mb-3 text-[clamp(20px,2.4vw,26px)]">{title}</h2>
      {children}
    </section>
  );
}

/** Nothing here shows until Todd has confirmed the trip's data, and each block only if it has some. */
export function TripDetails({ trip }: { trip: Trip }) {
  if (!trip.confirmedByTodd) return null;

  const rows = statRows(trip.stats);
  const writeup = trip.writeup.trim();
  const van = trip.howTheVanDid.trim();
  if (!trip.where.length && !rows.length && !writeup && !van) return null;

  return (
    <div data-vb="trip-details" className="vb-trip-details mb-8">
      {trip.where.length > 0 && (
        <Block title="Where">
          <ul>
            {trip.where.map(({ trailSystem, town, state, area }) => (
              <li key={`${trailSystem} ${town}`}>
                {area ? (
                  <a href={gaiaArea(area)} target="_blank" rel="noopener" title={`Map of the ${trailSystem} area on Gaia GPS`} className={LINK}>
                    {trailSystem}
                    <ExternalIcon />
                  </a>
                ) : (
                  trailSystem
                )}{" "}
                <span className="text-muted">· {town}, {state}</span>
              </li>
            ))}
          </ul>
        </Block>
      )}
      {rows.length > 0 && (
        <Block title="Stats">
          <dl className="flex flex-wrap gap-x-8 gap-y-3">
            {rows.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="text-xl font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </Block>
      )}
      {/* Outside the text blocks, so it spans the same width as the photos. */}
      {rows.length > 0 && <PackList slug={trip.slug} url={trip.stats?.packListUrl} />}
      {writeup && (
        <section className="mt-6 max-w-[70ch] whitespace-pre-line">
          <p>{writeup}</p>
        </section>
      )}
      {van && (
        <Block title="How the van did">
          <p className="whitespace-pre-line">{van}</p>
        </Block>
      )}
    </div>
  );
}
