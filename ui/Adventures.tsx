import Link from "next/link";
import type { Trip } from "@/data/types";

/** Miles by sport, only once the trip's data is confirmed. */
function summary({ stats, confirmedByTodd }: Trip) {
  if (!confirmedByTodd || !stats) return "";
  return (["ridden", "hiked", "paddled"] as const)
    .filter((key) => stats[key] > 0)
    .map((key) => `${stats[key].toLocaleString("en-US")} ${stats.unit} ${key}`)
    .join(" · ");
}

function TripCard({ trip, small }: { trip: Trip; small?: boolean }) {
  const cover = trip.cover ?? trip.photos[0]?.file;
  const miles = summary(trip);

  return (
    <li>
      <Link
        href={`/trips/${trip.slug}`}
        className="group/trip-card flex h-full flex-col overflow-hidden rounded-base border border-line bg-card no-underline hover:border-accent"
      >
        <span className="block aspect-4/3 overflow-hidden bg-surface">
          {/* The title below names the card, so the cover is decorative. */}
          {cover && (
            <img
              src={`/images/thumb/${cover}.jpg`}
              alt=""
              loading="lazy"
              decoding="async"
              className="block size-full object-cover transition-transform duration-300 group-hover/trip-card:scale-105 motion-reduce:transition-none"
            />
          )}
        </span>
        <span className={`flex flex-col items-start gap-1.5 ${small ? "p-3" : "p-4"}`}>
          <span className={`font-semibold text-balance ${small ? "text-[15px]" : "text-[19px]"}`}>{trip.name}</span>
          <span className="text-[13px] text-muted">{trip.when}</span>
          {miles && <span className="text-[13px] text-muted">{miles}</span>}
          {trip.tag && <span className="rounded-full bg-soft px-2.5 py-[3px] text-[12px] font-semibold text-accent">{trip.tag}</span>}
        </span>
      </Link>
    </li>
  );
}

/** Trip cards on the home page: van trips lead, everything else follows smaller. */
export function Adventures({ trips }: { trips: Trip[] }) {
  const pages = trips.filter((trip) => trip.isTrip);
  const van = pages.filter((trip) => trip.vanTrip);
  const other = pages.filter((trip) => !trip.vanTrip);

  return (
    <section data-vb="adventures" id="adventures" className="vb-adventures px-(--pad) py-[clamp(40px,6vw,80px)]">
      <h2 className="mb-6">Adventures</h2>
      <ul role="list" className="grid list-none gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {van.map((trip) => (
          <TripCard key={trip.slug} trip={trip} />
        ))}
      </ul>
      {other.length > 0 && (
        <>
          <h3 className="mt-10 mb-4 text-[clamp(18px,2vw,22px)]">On foot, by bike and before the van</h3>
          <ul role="list" className="grid list-none grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-5">
            {other.map((trip) => (
              <TripCard key={trip.slug} trip={trip} small />
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
