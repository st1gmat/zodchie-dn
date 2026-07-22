import type { Metadata } from "next";
import { getCategories } from "@/lib/categories";
import { CategoryCard } from "@/components/CategoryCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Каталог — Зодчие",
  description: "Каталог сантехники и инженерного оборудования: смесители, унитазы, ванны, трубы, водонагреватели и другое.",
};

// Render on each request (reads the DB) — avoids needing a database at build time.
export const dynamic = "force-dynamic";

export default async function CatalogPage() {
  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <Breadcrumbs items={[{ label: "Главная", href: "/" }, { label: "Каталог" }]} />

      <h1 className="mt-6 text-3xl font-semibold tracking-tight text-foreground">
        Каталог
      </h1>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((category, index) => (
          <CategoryCard key={category.id} category={category} priority={index < 4} />
        ))}
      </div>
    </div>
  );
}
