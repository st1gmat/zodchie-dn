import Link from "next/link";
import { listIcons } from "@/lib/uploads";
import { IconPicker } from "@/app/admin/IconPicker";
import { ImageField } from "@/app/admin/ImageField";

export type CategoryFormValues = {
  id: string;
  title: string;
  description: string | null;
  icon: string | null;
  iconColor: string | null;
  imageUrl: string | null;
  order: number;
  parentId: string | null;
};

export type ParentOption = { id: string; title: string };

const inputClass =
  "rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-accent-soft";

export async function CategoryForm({
  action,
  category,
  parents,
}: {
  action: (formData: FormData) => void;
  category?: CategoryFormValues;
  parents: ParentOption[];
}) {
  return (
    <form action={action} className="flex max-w-xl flex-col gap-5">
      {category && <input type="hidden" name="id" value={category.id} />}

      <label className="flex flex-col gap-2 text-sm">
        <span className="text-muted">Название</span>
        <input
          name="title"
          required
          defaultValue={category?.title}
          className={inputClass}
        />
      </label>

      <label className="flex flex-col gap-2 text-sm">
        <span className="text-muted">Описание</span>
        <input
          name="description"
          defaultValue={category?.description ?? ""}
          className={inputClass}
        />
      </label>

      <label className="flex flex-col gap-2 text-sm">
        <span className="text-muted">Родительская категория</span>
        <select
          name="parentId"
          defaultValue={category?.parentId ?? ""}
          className={inputClass}
        >
          <option value="">— верхний уровень —</option>
          {parents.map((parent) => (
            <option key={parent.id} value={parent.id}>
              {parent.title}
            </option>
          ))}
        </select>
      </label>

      <div className="flex flex-col gap-2 text-sm">
        <span className="text-muted">Иконка</span>
        <IconPicker
          library={await listIcons()}
          defaultIcon={category?.icon ?? null}
          defaultColor={category?.iconColor ?? null}
        />
      </div>

      <div className="flex flex-col gap-2 text-sm">
        <span className="text-muted">Фон плитки в каталоге</span>
        <ImageField
          currentUrl={category?.imageUrl ?? null}
          hint="Фото подложки для карточки категории. В каталоге оно приглушено, а при наведении становится ярче. Без фона карточка остаётся обычной."
        />
      </div>

      <label className="flex max-w-[12rem] flex-col gap-2 text-sm">
        <span className="text-muted">Порядок</span>
        <input
          name="order"
          type="number"
          defaultValue={category?.order ?? 0}
          className={inputClass}
        />
      </label>

      <div className="mt-2 flex items-center gap-4">
        <button
          type="submit"
          className="rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent-soft"
        >
          Сохранить
        </button>
        <Link href="/admin/categories" className="text-sm text-muted hover:text-foreground">
          Отмена
        </Link>
      </div>
    </form>
  );
}
