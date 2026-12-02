import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { getTractorDetail, tractors } from "@/data/tractors";
import { photos } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return tractors.map((t) => ({ slug: t.slug! }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = tractors.find((x) => x.slug === slug);
  return { title: t ? `TYM ${t.name} Tractor` : "Tractor" };
}

export default async function TractorPage({ params }: Props) {
  const { slug } = await params;
  const t = tractors.find((x) => x.slug === slug);
  if (!t) notFound();
  const detail = getTractorDetail(slug);

  return (
    <ProductDetail
      d={{
        title: t.name,
        eyebrow: `TYM · Series ${t.series} · ${t.type} Tractors`,
        crumbs: [{ label: "Sales", href: "/sales" }, { label: "Tractors", href: "/sales/tractors" }, { label: t.name }],
        backHref: "/sales/tractors",
        backLabel: "All tractors",
        badges: t.isNew ? ["New"] : [],
        intro: detail?.intro,
        highlights: [
          { label: "Engine power", value: `${t.hp} hp` },
          { label: "Power (kW)", value: `${t.kw} kW` },
        ],
        features: detail?.features,
        images: detail?.images.length ? detail.images : [t.image],
        specs: detail?.specs,
        fallback: photos.field,
        noSpecsNote: "Full specifications for this tractor are available on request.",
        related: tractors
          .filter((x) => x.series === t.series && x.slug !== slug)
          .concat(tractors.filter((x) => x.series !== t.series && x.type === t.type && x.slug !== slug))
          .slice(0, 4)
          .map((x) => ({ title: x.name, subtitle: `${x.hp} hp | ${x.kw} kW`, image: x.image, href: `/sales/tractors/${x.slug}` })),
        relatedTitle: "Related tractors",
      }}
    />
  );
}
