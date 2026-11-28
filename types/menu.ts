export type MenuItem = {
  id: string;
  name: string;
  /** Beskrivning hämtad från Six7:s Foodora-sida. */
  description?: string;
  /** Visas som "från X kr". Hämtat från Foodora, kan ändras där. */
  price?: string;
  /** Sökväg i public/. Utan bild visas Six7-märket. */
  image?: string;
  imageAlt?: string;
};

export type FoodoraCategory = {
  id: string;
  label: string;
  items: { name: string; description?: string; price: string }[];
};
