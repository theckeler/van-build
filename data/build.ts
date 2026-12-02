// What's installed. An item is a list of parts: plain text or a link, so links can sit inside a sentence.
// Build facts live in CLAUDE.md. Keep this file in step with them.

export type Part = string | { text: string; href: string };

export type BuildCard = {
  title: string;
  items: Part[][];
  /** Shows a GitHub icon button, top right of the card. */
  repoUrl?: string;
};

export const BUILD_HEADING = "What's installed";

export const REPO_LABEL = "View the control panel code on GitHub";

export const BUILD_CARDS: BuildCard[] = [
  {
    title: "Suspension, wheels & tires",
    items: [
      [{ text: "Agile Off-Road RIP Kit", href: "https://www.agileoffroad.com/sprinter-rip-kits/" }, " with Bilstein B6"],
      [{ text: "Agile rear differential cover", href: "https://agileoffroad.com/product/sprinter-rear-differential-cover/" }],
      [{ text: "Agile Off-Road full skid plate", href: "https://agileoffroad.com/products/2023-awd-sprinter-skid-plate" }, ", in orange"],
      ["Black Rhino Overland wheel and tire package"],
    ],
  },
  {
    title: "Exterior",
    items: [
      [{ text: "Owl Vans side ladder", href: "https://owlvans.com/products/sprinter-side-ladder-owl" }],
      ["Roambuilt side steps"],
      ["Nilight LED light bar"],
      ["Orange accents: ditch lights, steps, badge, recovery shackle"],
      [{ text: "Garmin PowerSwitch", href: "https://www.bestbuy.com/site/6455652.p" }, " for aux lighting and accessories"],
    ],
  },
  {
    title: "Roof",
    items: [
      ["White Top Adventures rack, crossbars and deck panels"],
      [{ text: "Renogy 200W ShadowFlux solar", href: "https://www.renogy.com/products/200w-n-type-high-efficiency-solar-panel" }],
      ["Starlink Mini"],
      [{ text: "Maxxfan Deluxe", href: "https://maxxair.com/Products/fans/maxxfan-deluxe-00-07500K" }],
    ],
  },
  {
    title: "Interior & rear doors",
    items: [
      [{ text: "Dometic CFX2 28L fridge", href: "https://www.dometic.com/product/cfx2-28-electric-cooler-97000040395" }],
      ["12V USB-C PD outlets"],
      ["Floor L-track (working, but not permanently mounted yet)"],
      [{ text: "White Top Adventures MOLLE panel", href: "https://thevanmart.com/products/sprinter-rear-door-molle-panel" }],
      ["White Top Adventures upper storage panels"],
    ],
  },
  {
    title: "Power",
    items: [
      ["Power Queen LiFePO4 house battery"],
      ["Victron SmartSolar MPPT"],
      ["Victron Blue Smart IP22 shore charger"],
      [
        {
          text: "Victron Orion-Tr 30A DC-DC",
          href: "https://www.westmarine.com/victron-victron-energy-orion-tr-12-12-30a-360w-isolated-dc-dc-converter-21362595.html",
        },
        ", auto-triggered when the engine runs",
      ],
      ["Blue Sea distribution, Anderson SB50 throughout"],
    ],
  },
  {
    title: "Control & automation",
    repoUrl: "https://github.com/theckeler/van-control-panel",
    items: [
      [
        "Self-hosted ",
        { text: "control panel app", href: "https://github.com/theckeler/van-control-panel" },
        " (React + FastAPI) on a Raspberry Pi 4B",
      ],
      [
        "Four ",
        { text: "Shelly 1 Gen4", href: "https://us.shelly.com/products/shelly-1-gen4-ul-certified" },
        " smart relays: USB, garage lights and two not assigned yet",
      ],
      ["Shelly BLU RC Button 4 for physical Bluetooth control"],
    ],
  },
];
