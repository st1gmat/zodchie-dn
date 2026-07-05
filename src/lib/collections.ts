import { prisma } from "@/lib/db";
import type { ProductCardView } from "@/lib/catalog";

export type CollectionCardView = {
  slug: string;
  title: string;
  brand: string | null;
  imageUrl: string | null;
  count: number;
};

/** Collections in a category (for the Плитка listing), with item counts. */
export async function getCategoryCollections(
  categoryId: string,
): Promise<CollectionCardView[]> {
  const collections = await prisma.collection.findMany({
    where: { categoryId },
    orderBy: { order: "asc" },
    select: {
      slug: true,
      title: true,
      brand: true,
      imageUrl: true,
      _count: { select: { products: true } },
    },
  });
  return collections.map((collection) => ({
    slug: collection.slug,
    title: collection.title,
    brand: collection.brand,
    imageUrl: collection.imageUrl,
    count: collection._count.products,
  }));
}

export type CollectionOptionView = { id: string; title: string; brand: string | null };

/** Collections for the product form <select> (ordered like the storefront). */
export async function getCollectionOptions(): Promise<CollectionOptionView[]> {
  return prisma.collection.findMany({
    orderBy: [{ order: "asc" }, { title: "asc" }],
    select: { id: true, title: true, brand: true },
  });
}

export type CollectionDetail = {
  slug: string;
  title: string;
  description: string | null;
  brand: string | null;
  imageUrl: string | null;
  categorySlug: string | null;
  products: ProductCardView[];
};

/** A single collection with its products (the tiles/decors it groups). */
export async function getCollectionDetail(
  slug: string,
): Promise<CollectionDetail | null> {
  const collection = await prisma.collection.findUnique({
    where: { slug },
    select: {
      slug: true,
      title: true,
      description: true,
      brand: true,
      imageUrl: true,
      category: { select: { slug: true } },
      products: {
        orderBy: { order: "asc" },
        select: {
          id: true,
          slug: true,
          title: true,
          price: true,
          inStock: true,
          images: { orderBy: { order: "asc" }, take: 8, select: { url: true } },
          category: { select: { slug: true } },
        },
      },
    },
  });

  if (!collection) return null;

  return {
    slug: collection.slug,
    title: collection.title,
    description: collection.description,
    brand: collection.brand,
    imageUrl: collection.imageUrl,
    categorySlug: collection.category?.slug ?? null,
    products: collection.products.map((product) => ({
      id: product.id,
      slug: product.slug,
      title: product.title,
      price: product.price,
      inStock: product.inStock,
      images: product.images.map((image) => image.url),
      categorySlug: product.category.slug,
    })),
  };
}
