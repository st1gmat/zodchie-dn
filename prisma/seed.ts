import "dotenv/config";
import { readFileSync } from "node:fs";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { slugify } from "../src/lib/slug";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

// Real catalog, generated from the 1C export (memory/товары.xls) by
// prisma/data/generate_catalog.py. Committed so the seed runs anywhere without
// the .xls or its Python toolchain. Regenerate that JSON when the export changes.
type SeedCategory = {
  slug: string;
  title: string;
  description: string | null;
  icon: string | null;
  parent: string | null;
  order: number;
};
type SeedCollection = {
  key: string;
  title: string;
  brand: string | null;
  order: number;
};
type SeedProduct = {
  title: string;
  article: string | null;
  brand: string | null;
  unit: string | null;
  categorySlug: string;
  collection: string | null; // collection key, or null
  size: string | null; // e.g. "325×1000"
};
type Catalog = {
  categories: SeedCategory[];
  collections: SeedCollection[];
  products: SeedProduct[];
};

const catalog: Catalog = JSON.parse(
  readFileSync(new URL("./data/catalog.json", import.meta.url), "utf-8"),
);

// Slugs come from (long, sometimes duplicated) names, so we truncate and
// disambiguate per registry to keep them unique and URL-friendly.
function makeUniqueSlug(registry: Map<string, number>, title: string): string {
  const base = slugify(title).slice(0, 80) || "tovar";
  const seen = registry.get(base) ?? 0;
  registry.set(base, seen + 1);
  return seen === 0 ? base : `${base}-${seen + 1}`;
}

async function chunked<T>(rows: T[], size: number, run: (batch: T[]) => Promise<unknown>) {
  for (let i = 0; i < rows.length; i += size) {
    await run(rows.slice(i, i + size));
  }
}

async function main() {
  // Fresh reseed. Order respects FKs (products before their categories).
  await prisma.productImage.deleteMany();
  await prisma.productAttribute.deleteMany();
  await prisma.product.deleteMany();
  await prisma.collection.deleteMany();
  await prisma.categoryAttribute.deleteMany();
  await prisma.category.deleteMany();

  // Categories: two-level, type-based taxonomy. Heads precede their children in
  // the array, so a child's parent id is already in the map when we reach it.
  const categoryIdBySlug = new Map<string, string>();
  for (const category of catalog.categories) {
    const created = await prisma.category.create({
      data: {
        slug: category.slug,
        title: category.title,
        description: category.description ?? undefined,
        icon: category.icon ?? undefined,
        order: category.order,
        parentId: category.parent
          ? categoryIdBySlug.get(category.parent)
          : undefined,
      },
      select: { id: true, slug: true },
    });
    categoryIdBySlug.set(created.slug, created.id);
  }

  // Tile collections (auto-grouped). Live under the плитка category; interior
  // photo + description are added later in the admin.
  const collectionSlugs = new Map<string, number>();
  const collectionIdByKey = new Map<string, string>();
  const plitkaId = categoryIdBySlug.get("plitka");
  for (const collection of catalog.collections) {
    const created = await prisma.collection.create({
      data: {
        slug: makeUniqueSlug(collectionSlugs, collection.title),
        title: collection.title,
        brand: collection.brand ?? null,
        order: collection.order,
        categoryId: plitkaId,
      },
      select: { id: true },
    });
    collectionIdByKey.set(collection.key, created.id);
  }

  // Products. Prices aren't in the export → 0, shown as «Цена по запросу».
  const productSlugs = new Map<string, number>();
  const items = catalog.products.map((product, index) => {
    const categoryId = categoryIdBySlug.get(product.categorySlug);
    if (!categoryId) throw new Error(`Unknown category: ${product.categorySlug}`);
    const slug = makeUniqueSlug(productSlugs, product.title);
    return {
      slug,
      unit: product.unit,
      size: product.size,
      record: {
        slug,
        title: product.title,
        price: 0,
        inStock: true,
        brand: product.brand ?? null,
        article: product.article ?? null,
        categoryId,
        collectionId: product.collection
          ? collectionIdByKey.get(product.collection) ?? null
          : null,
        order: index,
      },
    };
  });

  await chunked(items, 1000, (batch) =>
    prisma.product.createMany({ data: batch.map((item) => item.record) }),
  );

  // Characteristics (Размер, Единица измерения). createMany can't return ids, so
  // map slug→id after insert, then bulk-insert the attributes.
  const created = await prisma.product.findMany({ select: { id: true, slug: true } });
  const idBySlug = new Map(created.map((p) => [p.slug, p.id]));
  const attributes = items.flatMap((item) => {
    const productId = idBySlug.get(item.slug) as string;
    const rows: { name: string; value: string; order: number; productId: string }[] = [];
    if (item.size) rows.push({ name: "Размер", value: item.size, order: 0, productId });
    if (item.unit) {
      rows.push({
        name: "Единица измерения",
        value: item.unit === "м2" ? "м²" : item.unit,
        order: 1,
        productId,
      });
    }
    return rows;
  });
  await chunked(attributes, 1000, (batch) =>
    prisma.productAttribute.createMany({ data: batch }),
  );

  console.log(
    `Seeded ${catalog.categories.length} categories, ${catalog.collections.length} collections, ${items.length} products.`,
  );
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
