import Image from "next/image";

// Copy and photo come from the static site's header. The photo is a scene, so the alt names it.
const HERO = {
  src: "/images/full/pg-05.jpg",
  alt: "The van parked at a ridge overlook at sunset, Pisgah National Forest",
  kicker: "DIY overland build",
  title: "2023 Sprinter 2500 AWD",
  sub: 'VS30 · 144" wheelbase · High roof',
  lede: "Built for mountain bike and kayak trips and self-sufficient dispersed camping around the Midwest and Northeast. Everything below is installed unless noted.",
};

export function Hero() {
  return (
    // data-vb="hero" is how the top bar finds the hero. Keep it on the root.
    <header
      data-vb="hero"
      className="vb-hero relative grid min-h-[min(86vh,820px)] items-end text-photo"
    >
      <Image
        src={HERO.src}
        alt={HERO.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[60%_50%]"
      />
      {/* Dark scrim for the text. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-scrim/80 from-18% via-scrim/35 via-50% to-transparent to-75%"
      />
      {/* Bottom fade into the page. Above the scrim, below the text. The 1px inset closes a seam. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px z-1 h-[clamp(90px,14vw,180px)] bg-linear-to-t from-bg from-0% via-bg/70 via-35% to-transparent to-100%"
      />
      <div className="relative z-2 px-(--pad) pb-[clamp(100px,15vw,200px)]">
        <div className="max-w-195">
          <p className="mb-3.5 inline-block rounded-full bg-photo-accent px-3 py-1 text-[13px] font-semibold text-photo-accent-ink">
            {HERO.kicker}
          </p>
          <h1 className="text-[clamp(38px,6.4vw,72px)] tracking-[-0.025em]">{HERO.title}</h1>
          <p className="mt-2.5 mb-4 text-[clamp(16px,2vw,20px)] opacity-90">{HERO.sub}</p>
          <p className="max-w-[58ch] text-[17px] opacity-90">{HERO.lede}</p>
        </div>
      </div>
    </header>
  );
}
