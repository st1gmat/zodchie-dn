import Link from "next/link";
import { prisma } from "@/lib/db";
import { ConfirmSubmit } from "@/app/admin/ConfirmSubmit";
import { deleteCollection } from "@/app/admin/actions";

export default async function CollectionsAdmin() {
  const collections = await prisma.collection.findMany({
    orderBy: [{ order: "asc" }, { title: "asc" }],
    select: {
      id: true,
      title: true,
      brand: true,
      imageUrl: true,
      _count: { select: { products: true } },
    },
  });

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Коллекции
        </h1>
        <Link
          href="/admin/collections/new"
          className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent-soft"
        >
          Добавить коллекцию
        </Link>
      </div>

      <p className="mt-2 text-sm text-muted">
        Коллекции плитки. Добавьте интерьерное фото и описание — они показываются
        на странице коллекции.
      </p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-surface/60 text-left text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Название</th>
              <th className="px-4 py-3 font-medium">Бренд</th>
              <th className="px-4 py-3 font-medium">Товаров</th>
              <th className="px-4 py-3 font-medium">Фото</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {collections.map((collection) => (
              <tr key={collection.id}>
                <td className="px-4 py-3 text-foreground">{collection.title}</td>
                <td className="px-4 py-3 text-muted">{collection.brand ?? "—"}</td>
                <td className="px-4 py-3 text-muted">{collection._count.products}</td>
                <td className="px-4 py-3 text-muted">
                  {collection.imageUrl ? "Есть" : "—"}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-3">
                    <Link
                      href={`/admin/collections/${collection.id}`}
                      className="text-accent-soft hover:text-accent"
                    >
                      Изменить
                    </Link>
                    <form action={deleteCollection}>
                      <input type="hidden" name="id" value={collection.id} />
                      <ConfirmSubmit
                        message={`Удалить коллекцию «${collection.title}»? Товары останутся.`}
                        className="text-muted hover:text-red-600"
                      >
                        Удалить
                      </ConfirmSubmit>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {collections.length === 0 && (
        <p className="mt-6 text-sm text-muted">Коллекций пока нет.</p>
      )}
    </div>
  );
}
