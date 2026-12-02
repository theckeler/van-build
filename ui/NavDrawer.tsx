"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  links: { id: string; label: string }[];
  /** Goes in front of the section links: "/" on pages other than home. */
  base: string;
  active: string | null;
};

/** Called when a touch ends inside the open drawer, with how far the finger moved in px. */
function isCloseSwipe(dx: number, dy: number): boolean {
  // A mostly horizontal swipe back toward the left edge, past the same 50px the photo viewer uses.
  return dx < -50 && Math.abs(dx) > Math.abs(dy);
}

/** Phone navigation: a hamburger button and a drawer from the left. Hidden from `md` up. */
export function NavDrawer({ links, base, active }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [open, setOpen] = useState(false);
  const close = () => ref.current?.close();

  useEffect(() => {
    if (!open) return;
    ref.current?.showModal();
    document.body.style.overflow = "hidden";
    // Turning a phone sideways can cross into the inline nav, so the drawer should not stay behind.
    const wide = window.matchMedia("(min-width: 701px)");
    const onWide = () => wide.matches && close();
    wide.addEventListener("change", onWide);
    return () => {
      wide.removeEventListener("change", onWide);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div data-vb="nav-drawer" className="vb-nav-drawer md:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="grid min-h-tap min-w-tap place-items-center rounded-lg border border-photo/40 bg-scrim/35 backdrop-blur-sm group-data-solid/top-bar:border-line group-data-solid/top-bar:bg-card"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      <dialog
        ref={ref}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        // The panel fills the dialog, so a click on the dialog itself is a click on the backdrop.
        onClick={(event) => event.target === event.currentTarget && close()}
        onTouchStart={(event) => {
          const first = event.changedTouches[0];
          touch.current = first ? { x: first.clientX, y: first.clientY } : null;
        }}
        onTouchEnd={(event) => {
          const last = event.changedTouches[0];
          if (touch.current && last && isCloseSwipe(last.clientX - touch.current.x, last.clientY - touch.current.y)) close();
        }}
        className="m-0 mr-auto h-dvh max-h-none w-[min(80vw,300px)] border-r border-line bg-bg p-0 text-ink transition-transform duration-200 backdrop:bg-scrim/60 starting:open:-translate-x-full motion-reduce:transition-none"
      >
        <div className="flex h-full flex-col gap-2 overflow-y-auto p-3">
          {/* First in the dialog, so showModal() focuses it. */}
          <button type="button" aria-label="Close menu" onClick={close} className="grid min-h-tap min-w-tap place-items-center self-start rounded-lg border border-line bg-card">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <nav aria-label="Sections" className="flex flex-col gap-1">
            {links.map(({ id, label }) => (
              <a
                key={id}
                href={`${base}#${id}`}
                aria-current={id === active ? "location" : undefined}
                onClick={close}
                className="flex min-h-tap items-center rounded-lg px-3 text-[17px] font-medium no-underline aria-[current=location]:bg-accent aria-[current=location]:text-accent-ink"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </dialog>
    </div>
  );
}
