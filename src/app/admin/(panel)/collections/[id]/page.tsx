import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { CollectionForm } from "@/app/admin/CollectionForm";
import {
  updateCollection,
  setCollectionImage,
  removeCollectionImage,
} from "@/app/admin/actions";

export default async function EditCollection({
  params,
}: PageProps<"/admin/collections/[id]">) {
  const { id } = await params;

  const collection = await prisma.collection.findUnique({
    where: { id },
    select: {
      id: true,
      title: true,
      description: true,
      brand: true,
      order: true,
      imageUrl: true,
      products: {
        orderBy: { order: "asc" },
        select: { id: true, title: true },
      },
    },
  });

  if (!collection) notFound();

  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Коллекция: {collection.title}
        </h1>
        <div className="mt-6">
          <CollectionForm action={updateCollection} collection={collection} />
        </div>
      </div>

      {/* Interior photo */}
      <div>
        <h2 className="text-lg font-semibold text-foreground">Интерьерное фото</h2>
        <p className="mt-1 text-sm text-muted">
          Главное фото коллекции (интерьер с плиткой).
        </p>

        {collection.imageUrl ? (
          <div className="mt-4 flex items-start gap-4">
            <div className="relative h-40 w-56 overflow-hidden rounded-xl border border-border bg-surface">
              <Image
                src={collection.imageUrl}
                alt={collection.title}
                fill
                sizes="224px"
                className="object-cover"
              />
            </div>
            <form action={removeCollectionImage}>
              <input type="hidden" name="id" value={collection.id} />
              <button
                type="submit"
                className="rounded-full border border-border px-4 py-2 text-sm text-muted transition-colors hover:border-red-300 hover:text-red-600"
              >
                Удалить фото
              </button>
            </form>
          </div>
        ) : (
          <form action={setCollectionImage} className="mt-4 flex items-center gap-3">
            <input type="hidden" name="id" value={collection.id} />
            <input
              type="file"
              name="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              required
              className="text-sm text-muted"
            />
            <button
              type="submit"
              className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent-soft"
            >
              Загрузить
            </button>
          </form>
        )}
      </div>

      {/* Products in this collection */}
      <div>
        <h2 className="text-lg font-semibold text-foreground">
          Товары в коллекции ({collection.products.length})
        </h2>
        {collection.products.length === 0 ? (
          <p className="mt-2 text-sm text-muted">
            Пока нет товаров. Привязать товар можно на его странице — поле
            «Коллекция».
          </p>
        ) : (
          <ul className="mt-3 flex flex-col gap-1 text-sm">
            {collection.products.map((product) => (
              <li key={product.id}>
                <Link
                  href={`/admin/products/${product.id}`}
                  className="text-accent-soft hover:text-accent"
                >
                  {product.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
