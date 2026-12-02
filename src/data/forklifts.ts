// Product lineup sourced from https://www.tailift-usa.com/en (Products menu)

const T = "https://www.tailift-usa.com/storage/media/usa";
const P = "https://www.tailift-usa.com/en/product";

export type ExplorerItem = {
  slug?: string;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  href?: string;
};

export type ExplorerCategory = {
  name: string;
  image: string;
  href?: string;
  items: ExplorerItem[];
};

const rawCategories: ExplorerCategory[] = [
  {
    name: "Internal Combustion Forklifts Pneumatic Tire",
    image: `${T}/product/01-internal-combustion-forklifts-pneumatic-tire/menu_internal-combustion-forklifts-pneumatic-tire.png`,
    href: "https://www.tailift-usa.com/en/product-cate-first/ic-forklifts-with-pneumatic-tire",
    items: [
      {
        title: "Z Series 3600 - 8000 lbs",
        subtitle: "PFG18/ PFG25/ PFG30/ PFG36",
        image: `${T}/product/01-internal-combustion-forklifts-pneumatic-tire/Z_Series_ZFG18P-36P/menu_Z_Series_ZFG18P-36P.png`,
        href: `${P}/Z-Series-PFG18-36`,
      },
      {
        title: "Z Series 3,600-8,000 lbs",
        subtitle: "PFD18/PFD25/ PFD30/ PFD36",
        image: `${T}/menu_Z_Series.png`,
        href: `${P}/Z-Series-PFD25-36`,
      },
      {
        title: "9,000-12,000 LPG",
        subtitle: "PFG40/ PFG45/ PFG50/ PFG55",
        image: `${T}/product/01-internal-combustion-forklifts-pneumatic-tire/Z_Series_ZFG40P-50P/menu_Z_Series_ZFG40P-50P.png`,
        href: `${P}/Z-Series-PFG40-50`,
      },
      {
        title: "9,000-12,000 Diesel",
        subtitle: "PFD40/ PFD45/ PFD50/ PFD55",
        image: `${T}/product/01-internal-combustion-forklifts-pneumatic-tire/Z_Series_ZFD40P-50P/menu_Z_Series_ZFD40P-50P.png`,
        href: `${P}/Z-Series-PFD40-50`,
      },
      {
        title: "15,500 Diesel",
        subtitle: "PFD70",
        image: `${T}/Pictures/PFD70/PFD70-Left.png`,
        href: `${P}/PFD70`,
      },
    ],
  },
  {
    name: "Internal Combustion Forklifts Cushion Tire",
    image: `${T}/product/02-internal-combustion-forklifts-cushion-tire/menu_internal-combustion-forklifts-cushion-tire.png`,
    href: "https://www.tailift-usa.com/en/product-cate-first/ic-forklifts-with-cushion-tire",
    items: [
      {
        title: "Z Series 3,600-6,000 lbs",
        subtitle: "PFG18C/ PFG25C/ PFG30C",
        image: `${T}/PFG25C-Left.png`,
        href: `${P}/Z-Series-PFG18C-30C`,
      },
      {
        title: "Z Series 8000 - 12000 Lbs",
        subtitle: "PFG36C-BCS / PFG45C-BCS / PFG55C-BCS (Box Car Specials)",
        image: `${T}/PFG36C-BCS_PFG45C-BCS_PFG55C-BCS-Box-Car-Special-1-Photoroom.png`,
        href: `${P}/box-car-specials`,
      },
    ],
  },
  {
    name: "Electric Forklifts",
    image: `${T}/NEW-Lithium.png`,
    href: "https://www.tailift-usa.com/en/product-cate-first/electric-forklifts",
    items: [
      {
        title: "Z Series 4 Wheel",
        subtitle: "ZFB18P / ZFB20P / ZFB25P / ZFB30P / ZFB35P",
        image: `${T}/product/Lithium/FB25-Side.png`,
        href: `${P}/Z-Series-ZFB15-35`,
      },
      {
        title: "Z Series 3 Wheel",
        subtitle: "ZFBT18/ ZFBT20",
        image: `${T}/product/03-electric-forklifts/Z_Series_ZFBT18-20/menu_Z_Series_ZFBT18-20.png`,
        href: `${P}/Z-Series-ZFBT18-20`,
      },
      {
        title: "3 Wheel Stand Up",
        subtitle: "T-CPD20SR-18",
        image: `${T}/product/03-electric-forklifts/T-CPD/menu_T-CPD.png`,
        href: `${P}/T-CPD`,
      },
      {
        title: "Lithium",
        subtitle: "ZFBT18 / ZFBT20 / ZFB18 / ZFB20 / ZFB25 / ZFB30 / ZFB35 / ZFB25C",
        image: `${T}/Pictures/Lithium/Lithium-Resize.png`,
        href: `${P}/Lithium`,
      },
      {
        title: "New Energy Truck",
        subtitle: "PFB25",
        image: `${T}/PFB25-1-Photoroom.png`,
        href: `${P}/new-energy-truck`,
      },
    ],
  },
  {
    name: "Electric Pallet Jacks/ Stackers",
    image: `${T}/product/04-electric-pallet-jacksstackers/menu_electric-pallet-jacksstackers.png`,
    href: "https://www.tailift-usa.com/en/product-cate-first/electric-pallet-jacks-stackers",
    items: [
      {
        title: "T-CTD",
        subtitle: "T-CTD10R-E/ T-CTD12R-E/ T-CTD15R-E",
        image: `${T}/product/04-electric-pallet-jacksstackers/T-CTD/menu_T-CTD.png`,
        href: `${P}/T-CTD`,
      },
      {
        title: "Electric Walkie Pallet Truck",
        subtitle: "CBD18KD",
        image: `${T}/product/04-electric-pallet-jacksstackers/CBD18KD.png`,
        href: `${P}/CBD18KD`,
      },
    ],
  },
  {
    name: "Reach Trucks",
    image: `${T}/product/05-reach-trucks/menu_reach-trucks.png`,
    href: "https://www.tailift-usa.com/en/product-cate-first/reach-trucks",
    items: [
      {
        title: "T-CQDH",
        subtitle: "T-CQDH18C/ CQDH20C",
        image: `${T}/product/05-reach-trucks/T-CQDH/menu_T-CQDH.png`,
        href: `${P}/T-CQDH`,
      },
    ],
  },
  {
    name: "Order Pickers",
    image: `${T}/product/06-order-pickers/menu_order-pickers.png`,
    href: "https://www.tailift-usa.com/en/product-cate-first/order-pickers",
    items: [
      {
        title: "T-OPS",
        subtitle: "T-OPS15",
        image: `${T}/product/06-order-pickers/T-OPS/menu_T-OPS.png`,
        href: `${P}/T-OPS`,
      },
    ],
  },
  {
    name: "Hand Pallet Jacks",
    image: `${T}/product/07-hand-pallet-jacks/menu_hand-pallet-jacks.png`,
    href: "https://www.tailift-usa.com/en/product-cate-first/hand-pallet-jacks",
    items: [
      {
        title: "T-DF-III",
        subtitle: "T-DF-III-25/ T-DF-III-30",
        image: `${T}/product/07-hand-pallet-jacks/T-DF-III/menu_T-DF-III.png`,
        href: `${P}/T-DF-III`,
      },
    ],
  },
  {
    name: "Semi Rough Terrain Truck",
    image: `${T}/SRT-model.png`,
    href: "https://www.tailift-usa.com/en/product-cate-first/dc202bcdf104c88a5edaf19c1b5b3b45",
    items: [
      {
        title: "Semi Rough Terrain Truck 5,000-7,800 lbs",
        subtitle: "SRT",
        image: `${T}/SRT-model.png`,
        href: `${P}/semi-rough-terrain-truck`,
      },
    ],
  },
  {
    name: "Tailift VNA",
    image: `${T}/Tailift-VNA-Truck-3.png`,
    href: "https://www.tailift-usa.com/en/product-cate-first/tailift-vna",
    items: [
      {
        title: "VNA 3,300 - 4,400 Lbs",
        subtitle: "17N / 20S",
        image: `${T}/Tailift-VNA-Truck-3.png`,
        href: `${P}/vna-trucks`,
      },
    ],
  },
];

// ---- Internal product pages -------------------------------------------------
// Details (specs, features, hi-res images) were collected from the Tailift USA
// product pages and are hosted locally so visitors never leave this website.
import generated from "./generated/forklifts.json";

export type SpecGroup = { group: string; columns?: string[]; rows: string[][] };
export type ForkliftDetail = {
  slug: string;
  title: string;
  models: string[];
  intro: string;
  features: string[];
  images: string[];
  featureImages?: string[];
  specs: SpecGroup[];
};

export const forkliftDetails = generated as ForkliftDetail[];
export const getForkliftDetail = (slug: string) => forkliftDetails.find((p) => p.slug === slug);

export const forkliftCategories: ExplorerCategory[] = rawCategories.map((c) => ({
  ...c,
  href: undefined,
  items: c.items.map((it) => {
    const slug = (it.href ?? "").split("/").pop()!.toLowerCase();
    const detail = getForkliftDetail(slug);
    return {
      ...it,
      slug,
      href: `/sales/forklift/${slug}`,
      image: detail?.images[0] ?? it.image,
    };
  }),
}));
