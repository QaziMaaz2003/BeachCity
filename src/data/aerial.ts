// Equipment sourced from https://www.jlg.com/en (Equipment section)
import type { ExplorerCategory } from "./forklifts";

import imageMap from "./generated/aerial-images.json";

const img = (id: number) => (imageMap as Record<string, string>)[String(id)];

const base = "https://www.jlg.com/en/equipment";

const rawAerial: ExplorerCategory[] = [
  {
    name: "Boom Lifts",
    image: img(147910),
    href: `${base}/boom-lifts`,
    items: [
      { title: "Articulating Boom Lifts", subtitle: "Model shown: 450AJ", image: img(142273), href: `${base}/boom-lifts/articulating-boom-lifts` },
      { title: "Telescopic Boom Lifts", subtitle: "Model shown: 860SJ", image: img(140441), href: `${base}/boom-lifts/telescopic-boom-lifts` },
      { title: "Compact Crawlers", subtitle: "Compact crawler booms", image: img(148255), href: `${base}/boom-lifts` },
      { title: "Toucan Mast Lifts", subtitle: "Model shown: T20E", image: img(139741), href: `${base}/boom-lifts` },
      { title: "Towable Boom Lifts", subtitle: "Model shown: ET350", image: img(149763), href: `${base}/boom-lifts` },
    ],
  },
  {
    name: "Scissor Lifts",
    image: img(147908),
    href: `${base}/scissor-lifts`,
    items: [
      { title: "Micro-Sized Series", subtitle: "Model shown: ES1930M", image: img(182006), href: `${base}/scissor-lifts` },
      { title: "ES Series", subtitle: "Model shown: ES2632", image: img(149766), href: `${base}/scissor-lifts/es-series` },
      { title: "ERT Series", subtitle: "Model shown: ERT2669", image: img(149764), href: `${base}/scissor-lifts` },
      { title: "RT Series", subtitle: "Model shown: RT3369", image: img(149760), href: `${base}/scissor-lifts` },
    ],
  },
  {
    name: "Telehandlers",
    image: img(147911),
    href: `${base}/telehandlers`,
    items: [
      { title: "JLG Telehandlers", subtitle: "Model shown: E313", image: img(146631), href: `${base}/telehandlers/jlg-telehandlers` },
      { title: "SkyTrak Telehandlers", subtitle: "Model shown: SkyTrak 6034", image: img(149759), href: `${base}/telehandlers` },
      { title: "Rotating Telehandlers", subtitle: "Rotating series", image: img(148597), href: `${base}/telehandlers` },
    ],
  },
  {
    name: "Low Level Access",
    image: img(148578),
    href: `${base}/low-level-access`,
    items: [
      { title: "Non-Powered EcoLifts", subtitle: "Eco-friendly, non-powered", image: img(148143), href: `${base}/low-level-access` },
      { title: "Push-Around Lifts", subtitle: "Model shown: 830P", image: img(151763), href: `${base}/low-level-access` },
    ],
  },
  {
    name: "Vertical Lifts",
    image: img(147909),
    href: `${base}/vertical-lifts`,
    items: [
      { title: "Driveable Vertical Mast Lifts", subtitle: "Model shown: E18MCL", image: img(149769), href: `${base}/vertical-lifts/driveable-vertical-mast-lifts` },
      { title: "Push-Around Vertical Mast Lifts", subtitle: "Model shown: 25AM", image: img(149767), href: `${base}/vertical-lifts` },
    ],
  },
  {
    name: "Stock Pickers",
    image: img(148579),
    href: `${base}/stock-pickers`,
    items: [
      { title: "Driveable Stock Pickers", subtitle: "Model shown: 10MSP", image: img(149768), href: `${base}/stock-pickers` },
    ],
  },
];

// ---- Internal equipment pages ----------------------------------------------
import { slugify } from "../lib/slug";

const categoryText: Record<string, string> = {
  "Boom Lifts": "JLG boom lifts reach over and up to put crews and materials exactly where the work is — available as articulating, telescopic, compact crawler, mast, and towable models.",
  "Scissor Lifts": "JLG scissor lifts deliver long-lasting performance for a more productive day. With over 400,000+ scissor lifts sold, the next model is waiting for you.",
  Telehandlers: "Available in two brands, JLG telehandlers and SkyTrak telehandlers reach the greatest heights of performance. Choose a telehandler that's built to tackle the most demanding terrain.",
  "Low Level Access": "For light maintenance and facility work, low-level access satisfies your need for a safe, efficient and simple ladder alternative. JLG helps you get the job done with solutions that range from push arounds to the eco-friendly, non-powered EcoLifts.",
  "Vertical Lifts": "Tackle jobs efficiently with a driveable or push around man lift. These high lifts are an alternative to ladders that allow you to access maintenance and repair work.",
  "Stock Pickers": "JLG stock pickers bring order-picking and stock access up to height in warehouses and distribution centers.",
};

export type AerialEntry = { category: string; item: ExplorerCategory["items"][number]; siblings: ExplorerCategory["items"] };

export const aerialCategories: ExplorerCategory[] = rawAerial.map((c) => ({
  ...c,
  href: undefined,
  items: c.items.map((it) => {
    const slug = slugify(it.title);
    return { ...it, slug, href: `/sales/aerial-lift/${slug}`, description: categoryText[c.name] };
  }),
}));

export const getAerial = (slug: string): AerialEntry | undefined => {
  for (const c of aerialCategories) {
    const item = c.items.find((i) => i.slug === slug);
    if (item) return { category: c.name, item, siblings: c.items.filter((i) => i.slug !== slug) };
  }
};
