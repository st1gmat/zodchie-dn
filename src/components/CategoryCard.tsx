import Link from "next/link";
import Image from "next/image";
import { CategoryIcon } from "@/components/CategoryIcon";

export type CategoryCardView = {
  slug: string;
  title: string;
  description?: string | null;
  icon: string | null;
  iconColor: string | null;
  imageUrl: string | null;
};

/**
 * Catalog tile. With a background set in the admin the photo sits behind the
 * whole card, veiled at rest and coming forward on hover; without one the tile
 * stays plain. Used for top-level categories and for subcategories alike.
 */
export function CategoryCard({ category }: { category: CategoryCardView }) {
  return (
    <Link
      href={`/catalog/${category.slug}`}
      className="group relative flex min-h-[13rem] flex-col justify-end overflow-hidden rounded-2xl border border-border bg-background p-6 transition-colors hover:border-accent-strong"
    >
      {category.imageUrl && (
        <>
          <Image
            src={category.imageUrl}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          {/* Rest state keeps the photo faint; hover lets it come forward. */}
          <div className="absolute inset-0 bg-background/85 transition-colors duration-500 group-hover:bg-background/40" />
          {/* Holds the title readable once the veil lifts. */}
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </>
      )}

      <div className="relative">
        <CategoryIcon
          id={category.icon ?? ""}
          color={category.iconColor}
          className="h-8 w-8 text-accent-soft transition-colors group-hover:text-accent"
        />
        <h2 className="mt-5 text-base font-medium text-foreground">
          {category.title}
        </h2>
        {category.description && (
          <p className="mt-1 text-sm text-muted">{category.description}</p>
        )}
      </div>
    </Link>
  );
}
