"use client";

import Image from "next/image";
import { useId, useState } from "react";

/**
 * File input for a single image, with a live preview. Posts inside the parent
 * form, so it works on create (no id yet) and on edit alike:
 *  - `image`       — the new file, if one was picked;
 *  - `removeImage` — "on" when the existing image should be dropped.
 */
export function ImageField({
  name = "image",
  currentUrl,
  hint,
}: {
  name?: string;
  currentUrl?: string | null;
  hint?: string;
}) {
  const inputId = useId();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [removed, setRemoved] = useState(false);

  // Object URLs have to be revoked by hand, or each pick leaks a blob.
  function showPreview(file: File | null) {
    setPreviewUrl((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return file ? URL.createObjectURL(file) : null;
    });
  }

  const shown = previewUrl ?? (removed ? null : currentUrl ?? null);

  return (
    <div className="flex flex-col gap-3">
      {removed && <input type="hidden" name="removeImage" value="on" />}

      <div className="flex items-start gap-4">
        <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-xl border border-border bg-surface">
          {shown ? (
            // Blob previews aren't optimizable, so plain <img> for those.
            previewUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={previewUrl} alt="" className="h-full w-full object-cover" />
            ) : (
              <Image src={shown} alt="" fill sizes="128px" className="object-cover" />
            )
          ) : (
            <span className="flex h-full items-center justify-center text-xs text-muted">
              нет фона
            </span>
          )}
        </div>

        <div className="flex flex-col items-start gap-2">
          <label
            htmlFor={inputId}
            className="cursor-pointer rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-accent-soft hover:text-accent-soft"
          >
            {shown ? "Заменить фон" : "Выбрать фон"}
          </label>
          <input
            id={inputId}
            type="file"
            name={name}
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="sr-only"
            onChange={(e) => {
              showPreview(e.target.files?.[0] ?? null);
              setRemoved(false);
            }}
          />

          {shown && (
            <button
              type="button"
              onClick={() => {
                showPreview(null);
                setRemoved(true);
                // Clear the input too, otherwise the picked file still posts.
                const input = document.getElementById(inputId);
                if (input instanceof HTMLInputElement) input.value = "";
              }}
              className="text-sm text-muted transition-colors hover:text-red-600"
            >
              Убрать фон
            </button>
          )}

          {hint && <p className="max-w-xs text-xs text-muted">{hint}</p>}
        </div>
      </div>
    </div>
  );
}
