import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollectionDetail } from "@/lib/collections";
import { ProductCard } from "@/components/ProductCard";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { pluralize } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollectionDetail(slug);
  if (!collection) return { title: "Коллекция не найдена — Зодчие" };
  return {
    title: `${collection.title} — Коллекция — Зодчие`,
    description:
      collection.description ??
      `Коллекция ${collection.title}${collection.brand ? ` — ${collection.brand}` : ""}.`,
  };
}

export default async function CollectionPage({
  params,
}: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const collection = await getCollectionDetail(slug);
  if (!collection) notFound();

  const crumbs: Crumb[] = [
    { label: "Главная", href: "/" },
    { label: "Каталог", href: "/catalog" },
    { label: "Плитка и керамогранит", href: "/catalog/plitka" },
    { label: collection.title },
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <Breadcrumbs items={crumbs} />

      {/* Interior photo + collection meta */}
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface">
          {collection.imageUrl ? (
            <Image
              src={collection.imageUrl}
              alt={collection.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          ) : (
            <ImagePlaceholder />
          )}
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            {collection.title}
          </h1>
          {collection.description && (
            <p className="mt-4 leading-relaxed text-muted">
              {collection.description}
            </p>
          )}
          <p className="mt-4 text-muted">
            {collection.products.length}{" "}
            {pluralize(collection.products.length, "товар", "товара", "товаров")}{" "}
            в коллекции
          </p>
          {collection.brand && (
            <span className="mt-5 inline-flex w-fit rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-medium text-foreground">
              {collection.brand}
            </span>
          )}
        </div>
      </div>

      <h2 className="mt-12 text-xl font-semibold tracking-tight text-foreground">
        Товары в коллекции
      </h2>

      {collection.products.length === 0 ? (
        <p className="mt-6 text-muted">В этой коллекции пока нет товаров.</p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {collection.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
