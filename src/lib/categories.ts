import { prisma } from "@/lib/db";

export type SubcategoryView = {
  icon?: string | null;
  iconColor?: string | null;
  id: string;
  slug: string;
  title: string;
};

export type CategoryView = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  icon: string | null;
  iconColor: string | null;
  imageUrl: string | null;
  children: SubcategoryView[];
};

/** Top-level categories (with their subcategories) for the landing page. */
export async function getCategories(): Promise<CategoryView[]> {
  const categories = await prisma.category.findMany({
    where: { parentId: null },
    orderBy: { order: "asc" },
    select: {
      id: true,
      slug: true,
      title: true,
      description: true,
      icon: true,
      iconColor: true,
      imageUrl: true,
      children: {
        orderBy: { order: "asc" },
        select: { id: true, slug: true, title: true, imageUrl: true, icon: true, iconColor: true },
      },
    },
  });

  return categories.map(({ children, ...category }) => ({
    ...category,
    // A category with no background of its own borrows the first one found on a
    // subcategory, so the catalog grid fills in without setting every tile by
    // hand. Uploading a background to the category itself overrides this.
    imageUrl:
      category.imageUrl ?? children.find((child) => child.imageUrl)?.imageUrl ?? null,
    children: children.map(({ id, slug, title, icon, iconColor }) => ({ id, slug, title, icon, iconColor })),
  }));
}

export type CategoryOption = { id: string; title: string; depth: number };

/** Flat parent-then-children list for admin <select> inputs (children indented). */
export async function getCategoryOptions(): Promise<CategoryOption[]> {
  const parents = await prisma.category.findMany({
    where: { parentId: null },
    orderBy: { order: "asc" },
    select: {
      id: true,
      title: true,
      children: {
        orderBy: { order: "asc" },
        select: { id: true, title: true },
      },
    },
  });

  const options: CategoryOption[] = [];
  for (const parent of parents) {
    options.push({ id: parent.id, title: parent.title, depth: 0 });
    for (const child of parent.children) {
      options.push({ id: child.id, title: child.title, depth: 1 });
    }
  }
  return options;
}
