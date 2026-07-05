import { CollectionForm } from "@/app/admin/CollectionForm";
import { createCollection } from "@/app/admin/actions";

export default function NewCollection() {
  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">
        Новая коллекция
      </h1>
      <p className="mt-2 max-w-xl text-sm text-muted">
        Заполните основное и нажмите «Создать» — затем откроется страница
        коллекции, где можно загрузить интерьерное фото.
      </p>
      <div className="mt-6">
        <CollectionForm action={createCollection} submitLabel="Создать и продолжить" />
      </div>
    </div>
  );
}
