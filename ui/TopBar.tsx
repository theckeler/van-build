"use client";

import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const LINKS = [
  { id: "build", short: "Build", long: "The build" },
  { id: "panel", short: "Panel", long: "Panel" },
  { id: "next", short: "Next", long: "What's next" },
  { id: "gallery", short: "Gallery", long: "Gallery" },
];

/** A section counts as active once its top passes this line, just under the bar. */
const ACTIVE_LINE = 120;

function useBarState(ref: React.RefObject<HTMLElement | null>, startSolid: boolean) {
  const [solid, setSolid] = useState(startSolid);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;

    const update = () => {
      const hero = document.querySelector<HTMLElement>('[data-vb="hero"]');
      setSolid(!hero || window.scrollY > hero.offsetHeight - bar.offsetHeight - 10);

      const passed = LINKS.filter(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= ACTIVE_LINE;
      });
      setActive(passed.at(-1)?.id ?? null);
    };

    // Trip titles stick just under the bar, so they need its height.
    const measure = new ResizeObserver(() => {
      document.documentElement.style.setProperty("--bar-h", `${bar.offsetHeight}px`);
      update();
    });

    measure.observe(bar);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      measure.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ref]);

  return { solid, active };
}

/** base goes in front of the section links: "/" on pages other than home. */
export function TopBar({ base = "" }: { base?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // Other pages have no hero, so the bar is solid from the first paint.
  const { solid, active } = useBarState(ref, base !== "");

  return (
    <div
      ref={ref}
      data-vb="top-bar"
      data-solid={solid || undefined}
      className="vb-top-bar group/top-bar fixed inset-x-0 top-0 z-6 flex items-center justify-between gap-1 border-b border-transparent px-2 py-2 text-photo transition-colors duration-250 sm:gap-3 sm:px-(--pad) sm:py-2.5 data-solid:border-line data-solid:bg-bg/88 data-solid:text-ink data-solid:backdrop-blur-md motion-reduce:transition-none"
    >
      {/* The nav scrolls sideways on very narrow phones, so focus rings sit inside the links. */}
      <nav aria-label="Sections" className="flex gap-1 overflow-x-auto [scrollbar-width:none] sm:gap-2">
        {LINKS.map(({ id, short, long }) => (
          <a
            key={id}
            href={`${base}#${id}`}
            aria-current={id === active ? "location" : undefined}
            className={`inline-flex min-h-tap min-w-tap flex-none items-center justify-center rounded-lg border px-2 text-[13px] font-medium no-underline backdrop-blur-sm focus-visible:-outline-offset-4 focus-visible:outline-current sm:px-3 sm:text-[15px] md:px-4 ${
              id === active
                ? "border-photo-accent bg-photo-accent text-photo-accent-ink group-data-solid/top-bar:border-accent group-data-solid/top-bar:bg-accent group-data-solid/top-bar:text-accent-ink"
                : "border-photo/40 bg-scrim/35 group-data-solid/top-bar:border-line group-data-solid/top-bar:bg-card"
            }`}
          >
            {short === long ? (
              short
            ) : (
              <>
                <span className="sm:hidden">{short}</span>
                <span className="hidden sm:inline">{long}</span>
              </>
            )}
          </a>
        ))}
      </nav>
      <ThemeToggle />
    </div>
  );
}
