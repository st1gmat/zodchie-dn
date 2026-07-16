"use client";

import { useId, useState } from "react";
import { CategoryIcon, ICON_GROUPS } from "@/components/CategoryIcon";

// Handy preset colors; the last control is a free-form color input.
const PRESET_COLORS = [
  "#346a9c", // фирменный синий (accent-strong)
  "#4585bd", // светло-синий
  "#0ea5e9", // голубой
  "#0d9488", // бирюзовый
  "#16a34a", // зелёный
  "#ca8a04", // золотой
  "#ea580c", // оранжевый
  "#dc2626", // красный
  "#db2777", // розовый
  "#7c3aed", // фиолетовый
  "#475569", // графитовый
  "#1e2a38", // тёмный
];

const DEFAULT_PREVIEW_COLOR = "#346a9c";

export function IconPicker({
  defaultIcon,
  defaultColor,
}: {
  defaultIcon?: string | null;
  defaultColor?: string | null;
}) {
  const [icon, setIcon] = useState(defaultIcon ?? "");
  const [color, setColor] = useState(defaultColor ?? "");
  const colorInputId = useId();

  const previewColor = color || undefined;

  return (
    <div className="flex flex-col gap-4">
      {/* Persisted values */}
      <input type="hidden" name="icon" value={icon} />
      <input type="hidden" name="iconColor" value={color} />

      {/* Live preview */}
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-background">
          {icon ? (
            <CategoryIcon id={icon} color={previewColor} className="h-9 w-9 text-accent-soft" />
          ) : (
            <span className="text-xs text-muted">нет</span>
          )}
        </div>
        <div className="text-sm text-muted">
          {icon ? (
            <>
              Иконка выбрана.{" "}
              <button
                type="button"
                onClick={() => setIcon("")}
                className="text-accent-strong hover:underline"
              >
                Убрать
              </button>
            </>
          ) : (
            "Иконка не выбрана — категория будет без значка."
          )}
        </div>
      </div>

      {/* Color controls */}
      <div className="flex flex-col gap-2">
        <span className="text-sm text-muted">Цвет иконки</span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setColor("")}
            title="Цвет по умолчанию"
            className={`flex h-7 items-center rounded-full border px-3 text-xs transition-colors ${
              color === ""
                ? "border-accent-strong text-accent-strong"
                : "border-border text-muted hover:border-accent-soft"
            }`}
          >
            По умолчанию
          </button>
          {PRESET_COLORS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setColor(preset)}
              title={preset}
              aria-label={`Цвет ${preset}`}
              className={`h-7 w-7 rounded-full border-2 transition-transform hover:scale-110 ${
                color.toLowerCase() === preset.toLowerCase()
                  ? "border-foreground"
                  : "border-transparent"
              }`}
              style={{ backgroundColor: preset }}
            />
          ))}
          <label
            htmlFor={colorInputId}
            className="flex h-7 cursor-pointer items-center gap-2 rounded-full border border-border px-3 text-xs text-muted hover:border-accent-soft"
          >
            <span
              className="h-4 w-4 rounded-full border border-border"
              style={{ backgroundColor: color || DEFAULT_PREVIEW_COLOR }}
            />
            Свой
            <input
              id={colorInputId}
              type="color"
              value={color || DEFAULT_PREVIEW_COLOR}
              onChange={(e) => setColor(e.target.value)}
              className="sr-only"
            />
          </label>
        </div>
      </div>

      {/* Icon grid */}
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-background p-4">
        {ICON_GROUPS.map((group) => (
          <div key={group.group} className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-muted">
              {group.group}
            </span>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => {
                const active = icon === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setIcon(item.id)}
                    title={item.label}
                    aria-label={item.label}
                    aria-pressed={active}
                    className={`flex w-20 flex-col items-center gap-1.5 rounded-xl border px-1 py-2 transition-colors ${
                      active
                        ? "border-accent-strong bg-accent-soft/10"
                        : "border-border hover:border-accent-soft"
                    }`}
                  >
                    <CategoryIcon
                      id={item.id}
                      color={active ? previewColor : undefined}
                      className={`h-7 w-7 ${active ? "text-accent-soft" : "text-foreground"}`}
                    />
                    <span
                      className={`w-full truncate text-center text-[11px] leading-tight ${
                        active ? "text-accent-strong" : "text-muted"
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
