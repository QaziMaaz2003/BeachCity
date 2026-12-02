// Tractors sourced from https://tym.world/en/products/tractors
const M = "https://tym-infocaster.euwest01.umbraco.io/media";

export type Tractor = {
  slug?: string;
  name: string;
  hp: string;
  kw: string;
  series: number;
  type: "Sub-Compact" | "Compact" | "Compact Utility" | "Utility";
  isNew?: boolean;
  image: string;
};

export const seriesInfo: { series: number; type: Tractor["type"]; href: string }[] = [
  { series: 1, type: "Sub-Compact", href: "https://tym.world/en/products/tractors/series-1" },
  { series: 2, type: "Sub-Compact", href: "https://tym.world/en/products/tractors/series-2" },
  { series: 3, type: "Compact", href: "https://tym.world/en/products/tractors/series-3" },
  { series: 4, type: "Compact", href: "https://tym.world/en/products/tractors/series-4" },
  { series: 5, type: "Compact Utility", href: "https://tym.world/en/products/tractors/series-5" },
  { series: 6, type: "Utility", href: "https://tym.world/en/products/tractors/series-6" },
];

const rawTractors: Tractor[] = [
  { name: "T1019 (T194)", hp: "19", kw: "14.2", series: 1, type: "Sub-Compact", image: `${M}/rejdkjyj/t194_optimized.png` },
  { name: "T1025 (T255)", hp: "25.3", kw: "18.9", series: 1, type: "Sub-Compact", image: `${M}/3bujdjfi/t255_optimized.png` },

  { name: "T2024 (2500)", hp: "24", kw: "18", series: 2, type: "Sub-Compact", image: `${M}/y1tdqm5v/2500_2500l_optimized.png` },
  { name: "T2026 (2500L)", hp: "24", kw: "18", series: 2, type: "Sub-Compact", image: `${M}/y1tdqm5v/2500_2500l_optimized.png` },
  { name: "T2025P (T25)", hp: "24.7", kw: "18.4", series: 2, type: "Sub-Compact", image: `${M}/hbgillw5/t25-intl.png` },

  { name: "T3025 (F25)", hp: "24.5", kw: "18.3", series: 3, type: "Compact", image: `${M}/ztqn3fhq/f25_f36_f50_optimized.png` },
  { name: "T3035 (F36)", hp: "34.7", kw: "26", series: 3, type: "Compact", image: `${M}/ztqn3fhq/f25_f36_f50_optimized.png` },
  { name: "T3035 (F36C)", hp: "34.7", kw: "26", series: 3, type: "Compact", image: `${M}/awpp4md5/f36c_f50c_optimized.png` },
  { name: "T3039 (T395)", hp: "36.9", kw: "27.5", series: 3, type: "Compact", image: `${M}/y22hft5v/t355_f395_optimized.png` },
  { name: "T3047 (T475)", hp: "45.3", kw: "34", series: 3, type: "Compact", image: `${M}/xd1cpm1x/t475_optimized.png` },
  { name: "T3048 (F50)", hp: "48", kw: "36", series: 3, type: "Compact", image: `${M}/ztqn3fhq/f25_f36_f50_optimized.png` },
  { name: "T3048 (F50C)", hp: "48", kw: "36", series: 3, type: "Compact", image: `${M}/awpp4md5/f36c_f50c_optimized.png` },

  { name: "T4049 (T495)", hp: "45.3", kw: "34", series: 4, type: "Compact", image: `${M}/ppqn3mjc/t495_t575_optimized.png` },
  { name: "T4048 (5025)", hp: "48", kw: "36", series: 4, type: "Compact", image: `${M}/pdongtk1/5025_6225_optimized.png` },
  { name: "T4048 (5025C)", hp: "48", kw: "36", series: 4, type: "Compact", image: `${M}/qgfbncvk/5025c_6225c_optimized.png` },
  { name: "T4057 (T575)", hp: "55", kw: "41", series: 4, type: "Compact", image: `${M}/ppqn3mjc/t495_t575_optimized.png` },
  { name: "T4058 (6225)", hp: "57.3", kw: "43", series: 4, type: "Compact", image: `${M}/pdongtk1/5025_6225_optimized.png` },
  { name: "T4058 (6225C)", hp: "57.3", kw: "43", series: 4, type: "Compact", image: `${M}/qgfbncvk/5025c_6225c_optimized.png` },

  { name: "T5068 (T68)", hp: "67", kw: "50", series: 5, type: "Compact Utility", isNew: true, image: `${M}/bawj5jvy/t5075_features-image-shadow_optimized_v2.png` },
  { name: "T5075 (T78)", hp: "74", kw: "55.4", series: 5, type: "Compact Utility", isNew: true, image: `${M}/xwslpmdh/t68_t78_optimized.png` },

  { name: "T6115 (T115)", hp: "111", kw: "83", series: 6, type: "Utility", isNew: true, image: `${M}/dzrahgve/t115_featuredimage_v4.png` },
  { name: "T6130", hp: "127", kw: "95", series: 6, type: "Utility", isNew: true, image: `${M}/odwfzjzz/t6130_feature-front-left_optimized_v2.png` },
];

export const tymIntro = {
  heading: "Meet the tractors that meet and exceed your needs",
  text: "From routine yard work to challenging commercial jobs and everything in between, you'll find the right tractor in this list.",
  company:
    "TYM creates tractors that bring together alluring form, advanced function and accessible value. Through our expertise in design, engineering and manufacturing, the company helps owners overcome every obstacle as they shape the world around them.",
  explore: "https://explore.tym.world/",
};

// ---- Internal tractor pages -------------------------------------------------
// Specs, features and images were collected from the TYM tractor pages and are
// hosted locally so visitors never leave this website.
import generatedDetails from "./generated/tractors.json";
import generatedCards from "./generated/tractor-cards.json";

export type TractorDetail = {
  name: string;
  slug: string;
  intro: string;
  features: string[];
  images: string[];
  specs: { group: string; rows: string[][] }[];
};

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export const tractorDetails = generatedDetails as TractorDetail[];
export const getTractorDetail = (slug: string) => tractorDetails.find((t) => t.slug === slug);

export const tractors: Tractor[] = rawTractors.map((t) => ({
  ...t,
  slug: slugify(t.name),
  image: (generatedCards as Record<string, string | null>)[t.name] ?? t.image,
}));
