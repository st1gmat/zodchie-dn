import Link from "next/link";
import Image from "next/image";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { pluralize } from "@/lib/format";
import type { CollectionCardView } from "@/lib/collections";

export function CollectionCard({ collection }: { collection: CollectionCardView }) {
  return (
    <Link
      href={`/collections/${collection.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-accent-strong"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface">
        {collection.imageUrl ? (
          <Image
            src={collection.imageUrl}
            alt={collection.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <ImagePlaceholder />
        )}
        {collection.brand && (
          <span className="absolute left-3 top-3 rounded-full bg-card/85 px-3 py-1 text-xs font-medium text-muted backdrop-blur">
            {collection.brand}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 border-t border-border p-5">
        <h3 className="font-medium leading-snug text-foreground">
          {collection.title}
        </h3>
        <p className="mt-auto text-sm text-muted">
          {collection.count}{" "}
          {pluralize(collection.count, "товар", "товара", "товаров")}
        </p>
      </div>
    </Link>
  );
}
