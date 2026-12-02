import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { aerialCategories, getAerial } from "@/data/aerial";
import { photos } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return aerialCategories.flatMap((c) => c.items.map((i) => ({ slug: i.slug! })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = getAerial(slug);
  return { title: e ? `JLG ${e.item.title}` : "Aerial Lift" };
}

export default async function AerialPage({ params }: Props) {
  const { slug } = await params;
  const e = getAerial(slug);
  if (!e) notFound();
  const { item, category, siblings } = e;

  return (
    <ProductDetail
      d={{
        title: item.title,
        eyebrow: `JLG · ${category}`,
        crumbs: [{ label: "Sales", href: "/sales" }, { label: "Aerial Lift", href: "/sales/aerial-lift" }, { label: item.title }],
        backHref: "/sales/aerial-lift",
        backLabel: "All aerial equipment",
        tags: item.subtitle ? [item.subtitle] : [],
        intro: item.description,
        images: [item.image],
        fallback: photos.construction,
        noSpecsNote: "Model lineups, platform heights, capacities and pricing for this equipment are available from our team — request a quote and we will send the details. Rentals are available too.",
        related: siblings.map((i) => ({ title: i.title, subtitle: i.subtitle, image: i.image, href: i.href! })),
        relatedTitle: `More ${category}`,
      }}
    />
  );
}
