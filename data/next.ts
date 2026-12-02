// What's next. Copy comes from the static page's #next section.

export type NextItem = {
  /** Shown bold, at the start of the item. */
  lead: string;
  text: string;
};

export const NEXT_HEADING = "What's next";

export const NEXT_ITEMS: NextItem[] = [
  {
    lead: "Rear garage and bed.",
    text: "Flatline bike tray on the driver side, Canyon Cargo tray on the passenger side, 80/20 side cabinets and a queen bed platform above.",
  },
  { lead: "Walls and ceiling.", text: "Insulation, panels and a wall and ceiling mounting system." },
  { lead: "Victron Orion XS 50A.", text: "Replacing the Orion-Tr 30A." },
  { lead: "Owl Vans Adax Pro bumper", text: "with a winch." },
  { lead: "More battery.", text: "Expanding toward dual 280Ah in parallel." },
  { lead: "Dometic RTX 2000", text: "rooftop AC, long term." },
];
