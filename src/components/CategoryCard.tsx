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
export function CategoryCard({
  category,
  // Set on the first row of a grid so the above-the-fold background loads eagerly
  // (it's usually the page's Largest Contentful Paint); leave off for the rest.
  priority = false,
}: {
  category: CategoryCardView;
  priority?: boolean;
}) {
  const hasImage = Boolean(category.imageUrl);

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
            priority={priority}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          {/* Rest state keeps the photo faint; hover lets it come forward. */}
          <div className="absolute inset-0 bg-background/85 transition-colors duration-500 group-hover:bg-background/40" />
          {/* At rest: a light base so the dark title reads on the whitish veil. */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background/80 via-background/40 to-transparent transition-opacity duration-500 group-hover:opacity-0" />
          {/* On hover: a dark scrim so the white title reads over any photo. */}
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </>
      )}

      <div className="relative">
        <CategoryIcon
          id={category.icon ?? ""}
          color={category.iconColor}
          className={`h-8 w-8 text-accent-soft transition-colors group-hover:text-accent ${
            hasImage ? "drop-shadow-sm" : ""
          }`}
        />
        <h2
          className={`mt-5 text-base font-medium text-foreground transition-colors ${
            hasImage ? "drop-shadow-sm group-hover:text-white" : ""
          }`}
        >
          {category.title}
        </h2>
        {category.description && (
          <p
            className={`mt-1 text-sm text-muted transition-colors ${
              hasImage ? "group-hover:text-white/85" : ""
            }`}
          >
            {category.description}
          </p>
        )}
      </div>
    </Link>
  );
}
