import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { forkliftCategories, getForkliftDetail } from "@/data/forklifts";
import { photos } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

const all = forkliftCategories.flatMap((c) => c.items.map((item) => ({ category: c, item })));

export function generateStaticParams() {
  return all.map(({ item }) => ({ slug: item.slug! }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = all.find((e) => e.item.slug === slug);
  return { title: entry ? `${entry.item.title} ${entry.item.subtitle ?? ""}`.trim() : "Forklift" };
}

export default async function ForkliftProductPage({ params }: Props) {
  const { slug } = await params;
  const entry = all.find((e) => e.item.slug === slug);
  if (!entry) notFound();
  const detail = getForkliftDetail(slug);
  const { category, item } = entry;

  return (
    <ProductDetail
      d={{
        title: item.title,
        eyebrow: category.name,
        crumbs: [{ label: "Sales", href: "/sales" }, { label: "Forklift", href: "/sales/forklift" }, { label: item.title }],
        backHref: "/sales/forklift",
        backLabel: "All forklifts",
        tags: detail?.models.length ? detail.models : item.subtitle ? item.subtitle.split("/").map((s) => s.trim()) : [],
        intro: detail?.intro || undefined,
        features: detail?.features,
        featureImages: detail?.featureImages,
        images: detail?.images.length ? detail.images : [item.image],
        specs: detail?.specs,
        fallback: photos.warehouse,
        noSpecsNote: "The full specification sheet for this model is available on request — our team will send it with your quote.",
        related: category.items
          .filter((i) => i.slug !== slug)
          .map((i) => ({ title: i.title, subtitle: i.subtitle, image: i.image, href: i.href! })),
        relatedTitle: `More in ${category.name}`,
      }}
    />
  );
}
