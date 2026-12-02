import { NEXT_HEADING, NEXT_ITEMS } from "@/data/next";

export function WhatsNext() {
  return (
    <section data-vb="whats-next" id="next" className="vb-whats-next px-(--pad) py-[clamp(40px,6vw,80px)]">
      <h2 className="mb-6">{NEXT_HEADING}</h2>
      {/* role="list" because Safari drops list semantics when the markers are removed. */}
      <ol role="list" className="grid max-w-215 list-none gap-2.5">
        {NEXT_ITEMS.map(({ lead, text }, i) => (
          <li key={lead} className="relative rounded-base border border-line bg-card py-3.5 pr-4.5 pl-15.5">
            {/* The list already gives the position, so the chip is hidden from screen readers. */}
            <span
              aria-hidden="true"
              className="absolute top-[13px] left-4 grid size-7.5 place-items-center rounded-[8px] bg-soft text-sm font-bold text-accent"
            >
              {i + 1}
            </span>
            <strong>{lead}</strong> {text}
          </li>
        ))}
      </ol>
    </section>
  );
}
