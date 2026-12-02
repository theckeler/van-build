type Props = { name: string; when: string; note: string };

export function TripHeader({ name, when, note }: Props) {
  return (
    <header data-vb="trip-header" className="vb-trip-header mb-4.5">
      <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-2">
        <h1 className="text-[clamp(28px,3.6vw,40px)]">{name}</h1>
        <span className="rounded-full bg-soft px-2.5 py-[3px] text-[13px] font-semibold whitespace-nowrap text-accent">
          {when}
        </span>
      </div>
      <p className="max-w-[70ch] text-muted">{note}</p>
    </header>
  );
}
