import { ExternalIcon } from "./ExternalIcon";
import { GitHubIcon } from "./GitHubIcon";

// Copy comes from the static page's #panel section.
const PANEL = {
  heading: "Control panel",
  lede: "A dashboard I built for the van. It runs on a Raspberry Pi 4B in the electrical cabinet and works from my phone, in the van or from anywhere.",
  bullets: [
    "Live battery charge, voltage and temperature, read straight from the battery over Bluetooth",
    "Solar and charging status from the Victron gear",
    "Tap to switch circuits, or use the physical Bluetooth button",
    "Storage, camp, trail and in-town modes",
    "Starlink and fridge status, battery history, and interior and exterior cameras",
    "Everything runs locally: no cloud, no vendor accounts, no subscriptions",
  ],
  demo: { label: "Try the live demo", href: "https://van-control-panel.vercel.app/" },
  code: { label: "View the code", href: "https://github.com/theckeler/van-control-panel" },
  note: "The demo runs on simulated data, so it never touches the real van.",
  shotLabel: "Open the live demo",
  shotAlt: "The control panel dashboard showing battery charge, circuits, charging and devices, on demo data",
  desktop: { src: "/images/panel/dashboard.webp", width: 1082, height: 840 },
  phone: { src: "/images/panel/dashboard-phone.webp", width: 750, height: 1560 },
};

const BUTTON =
  "inline-flex min-h-tap items-center rounded-base border-[1.5px] border-accent px-4.5 text-[15px] font-semibold no-underline";

export function ControlPanel() {
  return (
    <section
      data-vb="control-panel"
      id="panel"
      className="vb-control-panel bg-surface px-(--pad) py-[clamp(40px,6vw,80px)]"
    >
      <div className="grid grid-cols-1 items-center gap-[clamp(24px,4vw,56px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 className="mb-3.5">{PANEL.heading}</h2>
          <p className="mb-4 max-w-[52ch] text-[17px]">{PANEL.lede}</p>
          <ul className="mb-5.5 grid list-none gap-[7px] pl-4">
            {PANEL.bullets.map((text) => (
              <li
                key={text}
                className="relative pl-3.5 before:absolute before:top-[.62em] before:left-0 before:size-[5px] before:rounded-full before:bg-accent before:content-['']"
              >
                {text}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={PANEL.demo.href}
              target="_blank"
              rel="noopener"
              className={`${BUTTON} bg-accent text-accent-ink hover:brightness-110`}
            >
              {PANEL.demo.label}
              <ExternalIcon />
            </a>
            <a
              href={PANEL.code.href}
              target="_blank"
              rel="noopener"
              className={`${BUTTON} bg-transparent text-accent hover:bg-soft`}
            >
              <span className="mr-2 inline-flex"><GitHubIcon /></span>
              {PANEL.code.label}
              <ExternalIcon />
            </a>
          </div>
          <p className="mt-3 text-[13px] text-muted">{PANEL.note}</p>
        </div>
        {/* A plain <picture> because next/image cannot swap crops. The phone crop carries its own size so the box is reserved. */}
        <a
          href={PANEL.demo.href}
          target="_blank"
          rel="noopener"
          aria-label={PANEL.shotLabel}
          className="block w-full overflow-hidden rounded-lg border border-line bg-card shadow-[0_18px_40px_-18px] shadow-scrim/35 transition-transform duration-200 hover:-translate-y-0.5 max-md:mx-auto max-md:max-w-85 motion-reduce:transition-none"
        >
          <picture>
            <source
              media="(max-width: 700px)"
              srcSet={PANEL.phone.src}
              width={PANEL.phone.width}
              height={PANEL.phone.height}
            />
            <img
              src={PANEL.desktop.src}
              alt={PANEL.shotAlt}
              loading="lazy"
              width={PANEL.desktop.width}
              height={PANEL.desktop.height}
              className="block h-auto w-full"
            />
          </picture>
        </a>
      </div>
    </section>
  );
}
