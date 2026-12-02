"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NavDrawer } from "./NavDrawer";
import { ThemeToggle } from "./ThemeToggle";
import { VanIcon } from "./VanIcon";

const LINKS = [
  { id: "build", label: "The build" },
  { id: "panel", label: "Panel" },
  { id: "next", label: "What's next" },
  { id: "adventures", label: "Adventures" },
  { id: "gallery", label: "Gallery" },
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

/** On the home page there is nowhere to navigate, so Home scrolls back up and drops the section hash. */
function scrollHome(event: React.MouseEvent) {
  // Modified clicks keep their usual meaning, such as opening a new tab.
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  history.replaceState(history.state, "", "/");
  // Smooth or instant comes from the page's scroll-behavior, which respects reduced motion.
  window.scrollTo({ top: 0 });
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
      <div className="flex items-center gap-2">
        <Link
          href="/"
          aria-label="Home"
          onClick={base === "" ? scrollHome : undefined}
          className="grid min-h-tap min-w-tap flex-none place-items-center rounded-lg border border-photo/40 bg-scrim/35 backdrop-blur-sm focus-visible:-outline-offset-4 focus-visible:outline-current group-data-solid/top-bar:border-line group-data-solid/top-bar:bg-card"
        >
          <VanIcon />
        </Link>
        <NavDrawer links={LINKS} base={base} active={active} />
        <nav aria-label="Sections" className="hidden gap-2 md:flex">
        {LINKS.map(({ id, label }) => (
          <a
            key={id}
            href={`${base}#${id}`}
            aria-current={id === active ? "location" : undefined}
            className={`inline-flex min-h-tap min-w-tap flex-none items-center justify-center rounded-lg border px-3 text-[15px] font-medium no-underline backdrop-blur-sm focus-visible:-outline-offset-4 focus-visible:outline-current lg:px-4 ${
              id === active
                ? "border-photo-accent bg-photo-accent text-photo-accent-ink group-data-solid/top-bar:border-accent group-data-solid/top-bar:bg-accent group-data-solid/top-bar:text-accent-ink"
                : "border-photo/40 bg-scrim/35 group-data-solid/top-bar:border-line group-data-solid/top-bar:bg-card"
            }`}
          >
            {label}
          </a>
        ))}
        </nav>
      </div>
      <ThemeToggle />
    </div>
  );
}
