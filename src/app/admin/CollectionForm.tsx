import Link from "next/link";

export type CollectionFormValues = {
  id: string;
  title: string;
  description: string | null;
  brand: string | null;
  order: number;
};

const inputClass =
  "rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-accent-soft";

export function CollectionForm({
  action,
  collection,
  submitLabel = "Сохранить",
}: {
  action: (formData: FormData) => void;
  collection?: CollectionFormValues;
  submitLabel?: string;
}) {
  return (
    <form action={action} className="flex max-w-xl flex-col gap-5">
      {collection && <input type="hidden" name="id" value={collection.id} />}

      <label className="flex flex-col gap-2 text-sm">
        <span className="text-muted">Название коллекции</span>
        <input
          name="title"
          required
          defaultValue={collection?.title}
          className={inputClass}
        />
      </label>

      <label className="flex flex-col gap-2 text-sm">
        <span className="text-muted">Описание</span>
        <textarea
          name="description"
          rows={4}
          defaultValue={collection?.description ?? ""}
          className={inputClass}
        />
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm">
          <span className="text-muted">Бренд</span>
          <input
            name="brand"
            defaultValue={collection?.brand ?? ""}
            className={inputClass}
          />
        </label>
        <label className="flex flex-col gap-2 text-sm">
          <span className="text-muted">Порядок</span>
          <input
            name="order"
            type="number"
            defaultValue={collection?.order ?? 0}
            className={inputClass}
          />
        </label>
      </div>

      <div className="mt-2 flex items-center gap-4">
        <button
          type="submit"
          className="rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent-soft"
        >
          {submitLabel}
        </button>
        <Link href="/admin/collections" className="text-sm text-muted hover:text-foreground">
          Отмена
        </Link>
      </div>
    </form>
  );
}
