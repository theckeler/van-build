import type { Trip } from "@/data/types";

const DISTANCES = [
  { key: "ridden", label: "Ridden" },
  { key: "hiked", label: "Hiked" },
  { key: "paddled", label: "Paddled" },
] as const;

function statRows(stats: Trip["stats"]) {
  if (!stats) return [];
  const rows: { label: string; value: string }[] = DISTANCES.filter(({ key }) => stats[key] > 0).map(({ key, label }) => ({
    label,
    value: `${stats[key].toLocaleString("en-US")} ${stats.unit}`,
  }));
  if (stats.ascentFt > 0) rows.push({ label: "Ascent", value: `${stats.ascentFt.toLocaleString("en-US")} ft` });
  return rows;
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 max-w-[70ch]">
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
    <div data-vb="trip-details" className="vb-trip-details">
      {trip.where.length > 0 && (
        <Block title="Where">
          <ul>
            {trip.where.map(({ trailSystem, town, state }) => (
              <li key={`${trailSystem} ${town}`}>
                {trailSystem} <span className="text-muted">· {town}, {state}</span>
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
      {writeup && (
        <section className="mt-10 max-w-[70ch] whitespace-pre-line">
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
