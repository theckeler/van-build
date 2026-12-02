import gear from "@/data/gear.json";

type Category = { category: string; weight: string; items: { name: string; weight: string; qty: number }[] };

const lists: Record<string, Category[]> = gear;

/** The trip's gear by category, closed by default so it does not push the photos down. */
export function PackList({ slug, url }: { slug: string; url?: string }) {
  const categories = lists[slug];
  if (!categories) return null;
  const count = categories.reduce((sum, { items }) => sum + items.length, 0);

  return (
    <div data-vb="pack-list" className="vb-pack-list relative mt-4">
    <details className="group/pack-list rounded-base border-[1.5px] border-accent bg-card">
      <summary className={`flex min-h-16 cursor-pointer list-none items-center justify-between gap-3 rounded-base py-2.5 pl-4 hover:bg-soft [&::-webkit-details-marker]:hidden ${url ? "pr-16" : "pr-2.5"}`}>
        <span>
          <span className="block font-semibold">What was in the pack</span>
          <span className="block text-[13px] text-muted">{count} items</span>
        </span>
        {/* The disclosure already announces open or closed, so this chip is visual only. */}
        <span aria-hidden="true" className="flex size-tap flex-none items-center justify-center gap-1.5 rounded-full bg-accent text-sm font-semibold text-accent-ink sm:size-auto sm:py-2 sm:pr-2.5 sm:pl-3.5">
          {/* Phones show the chevron alone. */}
          <span className="hidden sm:inline">
            <span className="group-open/pack-list:hidden">Show</span>
            <span className="hidden group-open/pack-list:inline">Hide</span>
          </span>
          <svg viewBox="0 0 24 24" className="size-4 transition-transform duration-200 group-open/pack-list:rotate-180 motion-reduce:transition-none" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </summary>
      <div className="grid gap-x-8 gap-y-5 border-t border-line p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {categories.map(({ category, weight, items }) => (
          <section key={category}>
            <h3 className="mb-1.5 flex justify-between gap-3 border-b border-line pb-1 text-[15px] font-semibold">
              <span>{category}</span>
              <span className="whitespace-nowrap text-accent">{weight}</span>
            </h3>
            <ul className="list-none text-sm">
              {items.map((item) => (
                <li key={item.name} className="flex justify-between gap-3 py-0.5">
                  <span>
                    {item.name}
                    {item.qty > 1 && <span className="text-muted"> × {item.qty}</span>}
                  </span>
                  <span className="whitespace-nowrap text-muted">
                    {item.weight}
                    {item.qty > 1 && " each"}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </details>
      {/* Outside the summary, because a link cannot sit inside another control. */}
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener"
          aria-label="Full gear list on LighterPack (opens in a new tab)"
          title="Full gear list on LighterPack"
          className="absolute top-2.5 right-2.5 grid size-tap place-items-center rounded-full border-[1.5px] border-accent text-accent hover:bg-soft"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* A backpack with the leaving-the-site arrow at its corner. */}
            <path d="M12 21H6a2 2 0 0 1-2-2v-7a6 6 0 0 1 12 0M8 6V5a2 2 0 0 1 4 0v1M8 15h5M16 14h5v5M21 14l-6 6" />
          </svg>
        </a>
      )}
    </div>
  );
}
