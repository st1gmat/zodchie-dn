// Vector artwork from the Zodchie set. Existing category IDs stay valid.
import type { ReactNode } from "react";

type Drawing = { id: string; label: string; group: string; shapes: ReactNode };

const drawings: Drawing[] = [
  {
    id: "faucets", label: "Смесители", group: "Сантехника",
    shapes: <>
      <path d="M4 13h8V9h8v4h3a5 5 0 0 1 5 5v3h-6v-3H4z M16 9V5 M10 5h12 M6 13v5 M25 24c-1.6 2-2 2.5-2 3.5a2 2 0 0 0 4 0c0-1-.4-1.5-2-3.5" />
    </>,
  },
  {
    id: "toilets", label: "Унитазы", group: "Сантехника",
    shapes: <>
      <rect x="5" y="3.5" width="9" height="13" rx="2" />
      <path d="M14 13h12a2 2 0 0 1 0 4H14 M5 16v3q0 4 6 6h2l-1 4h12l-2-7q4-2 5-5 M8 7h3" />
    </>,
  },
  {
    id: "baths", label: "Ванны", group: "Сантехника",
    shapes: <>
      <path d="M3 16h26 M5 16v5a5 5 0 0 0 5 5h12a5 5 0 0 0 5-5v-5 M9 26l-1 3 M23 26l1 3 M8 16V7a3 3 0 0 1 6 0v2h3 M14 9h3" />
    </>,
  },
  {
    id: "sinks", label: "Раковины", group: "Сантехника",
    shapes: <>
      <path d="M4 15h24v3c0 5-5 8-12 8S4 23 4 18z M7 19h18 M16 15V7a4 4 0 0 1 8 0v2h-4 M10 15v-3h-3 M16 26v3" />
    </>,
  },
  {
    id: "bidet", label: "Биде", group: "Сантехника",
    shapes: <>
      <path d="M5 13h22a1.5 1.5 0 0 1 0 3H5a1.5 1.5 0 0 1 0-3Z M6 16q0 8 7 9l-1 4h12l-2-6q4-2 4-7 M9 13V6h6v3h-3v4 M9 6V3 M9 19h12" />
    </>,
  },
  {
    id: "shower", label: "Душ", group: "Сантехника",
    shapes: <>
      <path d="M5 5l5 5 M9 16a7 7 0 0 1 10-10l3 3-10 10z M12 19l10-10 M18 19l-1 3 M23 14l3-1 M22 23l-1 3 M26 19l3-1 M27 25l2-2" />
    </>,
  },
  {
    id: "showerCabin", label: "Душевая кабина", group: "Сантехника",
    shapes: <>
      <rect x="5" y="3" width="22" height="25" rx="1.5" />
      <path d="M16 3v25 M7 25h18 M13 16v3 M19 16v3 M8 7h3 M9 7v4 M9 11l3 2" />
    </>,
  },
  {
    id: "kitchen", label: "Кухонная мойка", group: "Сантехника",
    shapes: <>
      <rect x="3" y="10" width="26" height="18" rx="2" />
      <rect x="6" y="13" width="13" height="12" rx="2" />
      <circle cx="12.5" cy="19" r="1.7" />
      <path d="M22 14h4 M22 17h4 M22 20h4 M22 23h4 M12 10V6a3 3 0 0 1 6 0v2h-3" />
    </>,
  },
  {
    id: "drain", label: "Трапы (точечные)", group: "Сантехника",
    shapes: <>
      <rect x="4" y="4" width="24" height="24" rx="3" />
      <rect x="7" y="7" width="18" height="18" rx="1.4" />
      <path d="M11 10v12 M16 10v12 M21 10v12" />
    </>,
  },
  {
    id: "linear-drain", label: "Линейные трапы", group: "Сантехника",
    shapes: <>
      <rect x="3" y="11" width="26" height="10" rx="2" />
      <rect x="5.5" y="13.5" width="21" height="5" rx="0.5" />
      <path d="M9 14v4 M14 14v4 M19 14v4 M24 14v4" />
    </>,
  },
  {
    id: "mirror", label: "Зеркала", group: "Сантехника",
    shapes: <>
      <ellipse cx="16" cy="14" rx="9" ry="11" />
      <path d="M12 12l5-5 M12 18l9-9 M16 25v4 M11 29h10" />
    </>,
  },
  {
    id: "soap", label: "Дозаторы", group: "Сантехника",
    shapes: <>
      <rect x="9" y="12" width="14" height="16" rx="3" />
      <path d="M12 12V8h8v4 M16 8V4h10 M26 4v3 M13 19h6" />
    </>,
  },
  {
    id: "towel-warmer", label: "Полотенцесушители", group: "Сантехника",
    shapes: <>
      <path d="M7 4v24 M25 4v24 M7 7h18 M7 13h18 M7 19h18 M7 25h18 M4 8h3 M25 24h3" />
    </>,
  },
  {
    id: "pipes", label: "Трубы", group: "Инженерия",
    shapes: <>
      <path d="M4 6h5v12a3 3 0 0 0 3 3h7v-2h6v11h-6v-3h-7a9 9 0 0 1-9-9V6 M3 9h7 M19 22h6" />
      <rect x="2.5" y="3" width="8" height="4" rx="0.8" />
    </>,
  },
  {
    id: "valve", label: "Краны", group: "Инженерия",
    shapes: <>
      <rect x="3" y="13" width="5" height="10" rx="0.7" />
      <rect x="24" y="13" width="5" height="10" rx="0.7" />
      <path d="M8 16l5-3h6l5 3v4l-5 3h-6l-5-3z M16 13V7 M9 7h14 M9 7V4h14v3 M13 23v3h6v-3" />
    </>,
  },
  {
    id: "hose-simple", label: "Подводка (простая)", group: "Инженерия",
    shapes: <>
      <rect x="3" y="3" width="7" height="5" rx="0.7" />
      <rect x="22" y="24" width="7" height="5" rx="0.7" />
      <path d="M5 8v3a8 8 0 0 0 8 8h6a3 3 0 0 1 3 3v2 M8 8v3a5 5 0 0 0 5 5h6a6 6 0 0 1 6 6v2 M9 12l-3 2 M12 16l-1 3 M16 16l-1 3 M20 17l-2 2 M23 20l-3 1 M5 5.5h3 M24 26.5h3" />
    </>,
  },
  {
    id: "hose", label: "Подводка", group: "Инженерия",
    shapes: <>
      <rect x="3" y="3" width="8" height="5" rx="0.8" />
      <rect x="21" y="24" width="8" height="5" rx="0.8" />
      <path d="M5 8v2a8 8 0 0 0 8 8h6a4 4 0 0 1 4 4v2M9 8v2a4 4 0 0 0 4 4h6a8 8 0 0 1 8 8v2" />
      <path strokeWidth="0.95" d="M5.15 9.11L8.85 9.11 M8.95 10.91L5.34 11.72 M9.55 12.31L6.48 14.38 M10.62 13.40L8.51 16.44 M12.01 14.03L11.14 17.63 M13.78 14.15L13.78 17.85 M16.00 14.15L16.00 17.85 M18.22 14.15L18.22 17.85 M19.99 17.97L20.86 14.37 M21.38 18.60L23.49 15.56 M22.45 19.69L25.52 17.62 M23.05 21.09L26.66 20.28 M23.15 22.89L26.85 22.89" />
      <path strokeWidth="1.2" d="M5.3 5.5h3.4M23.3 26.5h3.4" />
    </>,
  },
  {
    id: "filter", label: "Фильтры", group: "Инженерия",
    shapes: <>
      <rect x="5" y="4" width="22" height="5" rx="1.2" />
      <path d="M8 9v14a6 6 0 0 0 6 6h4a6 6 0 0 0 6-6V9 M3 5h2v3H3z M27 5h2v3h-2z M12 12h8v10a4 4 0 0 1-8 0z M16 13v11" />
    </>,
  },
  {
    id: "pump", label: "Насосы", group: "Инженерия",
    shapes: <>
      <circle cx="15" cy="17" r="8" />
      <circle cx="15" cy="17" r="3" />
      <path d="M15 14l2-3 M18 17l3 2 M12 17l-2 3 M12 9V5h8v5 M12 5V3h8v2 M23 14h4v6h-4 M27 13h2v8h-2 M10 24l-3 5h18l-3-5" />
    </>,
  },
  {
    id: "gauge", label: "Манометры", group: "Инженерия",
    shapes: <>
      <circle cx="16" cy="14" r="11" />
      <path d="M16 6v2 M8 14h2 M22 14h2 M10.5 8.5l1.5 1.5 M21.5 8.5l-1.5 1.5 M16 14l5-5 M13 25v4h6v-4" />
      <circle cx="16" cy="14" r="1.3" />
    </>,
  },
  {
    id: "watermeter", label: "Счётчики", group: "Инженерия",
    shapes: <>
      <circle cx="16" cy="16" r="9" />
      <rect x="2.5" y="12" width="5" height="8" rx="0.8" />
      <rect x="24.5" y="12" width="5" height="8" rx="0.8" />
      <rect x="10" y="11" width="12" height="5" rx="0.8" />
      <path d="M14 12v3 M18 12v3 M16 20l3-2" />
      <circle cx="16" cy="20" r="1.3" />
    </>,
  },
  {
    id: "heating", label: "Отопление", group: "Инженерия",
    shapes: <>
      <rect x="5" y="5" width="4" height="22" rx="1.5" />
      <rect x="11" y="5" width="4" height="22" rx="1.5" />
      <rect x="17" y="5" width="4" height="22" rx="1.5" />
      <rect x="23" y="5" width="4" height="22" rx="1.5" />
      <path d="M9 8h2 M15 8h2 M21 8h2 M9 24h2 M15 24h2 M21 24h2 M2 9h3 M27 23h3" />
    </>,
  },
  {
    id: "boiler", label: "Водонагреватели", group: "Инженерия",
    shapes: <>
      <rect x="8" y="3" width="16" height="24" rx="5" />
      <path d="M8 9h16 M12 27v2 M20 27v2 M13 19h6 M13 22h6" />
      <circle cx="16" cy="14" r="2" />
    </>,
  },
  {
    id: "underfloor", label: "Тёплый пол", group: "Инженерия",
    shapes: <>
      <path d="M4 25h24 M7 22V10a3 3 0 0 1 6 0v7a3 3 0 0 0 6 0V10a3 3 0 0 1 6 0v12 M4 29h24 M7 4V2 M16 4V2 M25 4V2" />
    </>,
  },
  {
    id: "ventilation", label: "Вентиляция", group: "Инженерия",
    shapes: <>
      <rect x="3" y="3" width="26" height="26" rx="4" />
      <circle cx="16" cy="16" r="2" />
      <path d="M14 14c-6-4-1-10 2-8 3 1 3 5 2 8 M18 14c4-6 10-1 8 2-1 3-5 3-8 2 M18 18c6 4 1 10-2 8-3-1-3-5-2-8 M14 18c-4 6-10 1-8-2 1-3 5-3 8-2" />
    </>,
  },
  {
    id: "siphon", label: "Сифоны", group: "Инженерия",
    shapes: <>
      <path d="M8 3h10v4H8z M11 7v6h-3v11a3 3 0 0 0 3 3h9a3 3 0 0 0 3-3v-6h5v-6h-8v4h-5V7 M8 21h15 M12 27v2h7v-2 M25 12v6" />
    </>,
  },
  {
    id: "fittings", label: "Фитинги", group: "Инженерия",
    shapes: <>
      <path d="M4 12h7l4-4h5l4 4h4v8h-4l-4 4h-5l-4-4H4z M7 12v8 M25 12v8 M15 8v16 M20 8v16 M4 15h3 M4 18h3 M25 15h3 M25 18h3" />
    </>,
  },
  {
    id: "tile", label: "Плитка", group: "Плитка и отделка",
    shapes: <>
      <rect x="4" y="4" width="24" height="24" rx="1.5" />
      <path d="M16 4v24 M4 16h24 M8 12l4-4 M20 24l4-4" />
    </>,
  },
  {
    id: "porcelain-tile", label: "Керамогранит", group: "Плитка и отделка",
    shapes: <>
      <path d="M4 5h24v20H4z M4 25v3h24v-3 M18 5l-5 7 4 4-5 9 M17 16l5-2 6 2 M4 16l7-1 2-3" />
    </>,
  },
  {
    id: "mosaic", label: "Мозаика", group: "Плитка и отделка",
    shapes: <>
      <rect x="4" y="4" width="6" height="6" rx="0.85" />
      <rect x="13" y="4" width="6" height="6" rx="0.85" />
      <rect x="22" y="4" width="6" height="6" rx="0.85" />
      <rect x="4" y="13" width="6" height="6" rx="0.85" />
      <rect x="13" y="13" width="6" height="6" rx="0.85" />
      <rect x="22" y="13" width="6" height="6" rx="0.85" />
      <rect x="4" y="22" width="6" height="6" rx="0.85" />
      <rect x="13" y="22" width="6" height="6" rx="0.85" />
      <rect x="22" y="22" width="6" height="6" rx="0.85" />
    </>,
  },
  {
    id: "brick", label: "Кирпич", group: "Плитка и отделка",
    shapes: <>
      <rect x="3" y="5" width="26" height="22" rx="1.2" />
      <path d="M3 12.3h26 M3 19.7h26 M12 5v7 M21 5v7 M8 12.3v7.4 M17 12.3v7.4 M25 12.3v7.4 M12 19.7V27 M21 19.7V27" />
    </>,
  },
  {
    id: "panel", label: "Панели", group: "Плитка и отделка",
    shapes: <>
      <path d="M4 5h7v23H4z M12.5 5h7v23h-7z M21 5h7v23h-7z M7.5 8v17 M16 8v17 M24.5 8v17" />
    </>,
  },
  {
    id: "grout", label: "Затирка", group: "Плитка и отделка",
    shapes: <>
      <path d="M4 23l13-13 9 9-13 10H4z M17 10l3-3 2 2 5-5 3 3-5 5 2 2-3 3 M4 23h9 M7 29h21" />
    </>,
  },
  {
    id: "materials", label: "Материалы", group: "Плитка и отделка",
    shapes: <>
      <path d="M5 7h22l-2 4 2 15-3 3H8l-3-3 2-15z M7 11h18 M7 26h18 M12 17h8 M12 21h8 M9 7V4h14v3" />
    </>,
  },
  {
    id: "adhesive", label: "Плиточный клей", group: "Плитка и отделка",
    shapes: <>
      <path d="M4 11h24l-2 17H6z M3 7h26v4H3z M9 7V5a7 7 0 0 1 14 0v2 M12 17h8v6h-8z" />
    </>,
  },
  {
    id: "furniture", label: "Мебель для ванной", group: "Мебель и аксессуары",
    shapes: <>
      <rect x="4" y="12" width="24" height="3" rx="0.8" />
      <path d="M6 15v12h20V15 M16 15v12 M9 27v2 M23 27v2 M12 20v2 M20 20v2 M10 12v-2h12v2 M16 10V5a3 3 0 0 1 6 0v1h-3" />
    </>,
  },
  {
    id: "bathroom-cabinet", label: "Шкафы для ванной", group: "Мебель и аксессуары",
    shapes: <>
      <rect x="7" y="3" width="18" height="24" rx="1.8" />
      <path d="M7 18h18 M16 3v15 M13 11v3 M19 11v3 M13 22h6 M10 27v2 M22 27v2" />
    </>,
  },
  {
    id: "shelf", label: "Полки", group: "Мебель и аксессуары",
    shapes: <>
      <path d="M4 10h24v3H4z M4 23h24v3H4z M8 13v7 M24 13v7 M8 26v3 M24 26v3 M10 10V4h5v6 M19 10V6h5v4" />
    </>,
  },
  {
    id: "towel", label: "Полотенца", group: "Мебель и аксессуары",
    shapes: <>
      <path d="M4 6h24 M7 6v19h16V8q0-2-2-2 M23 12h3v16H12v-3 M7 20h16 M7 23h16" />
    </>,
  },
  {
    id: "hook", label: "Крючки", group: "Мебель и аксессуары",
    shapes: <>
      <circle cx="16" cy="6" r="3" />
      <path d="M16 9v12a6 6 0 0 1-12 0v-3 M4 18h3 M20 9l4 8a3 3 0 0 0 6-1v-1" />
    </>,
  },
  {
    id: "accessory", label: "Аксессуары", group: "Мебель и аксессуары",
    shapes: <>
      <path d="M4 15h10l-1 13H5z M7 15V5a1.5 1.5 0 0 1 3 0v10 M11 15V7l2-2 M19 16h9v12h-9z M21 16v-4h5v4 M23.5 12V8h5 M6 22h6" />
    </>,
  },
  {
    id: "hardware", label: "Фурнитура", group: "Мебель и аксессуары",
    shapes: <>
      <path d="M5 7h22v4H5z M8 11v12h4V11 M20 11v12h4V11 M5 23h10v4H5z M17 23h10v4H17z" />
    </>,
  },
  {
    id: "lighting", label: "Лампы", group: "Освещение и электрика",
    shapes: <>
      <path d="M11 23v-3c0-2-4-4-4-9a9 9 0 1 1 18 0c0 5-4 7-4 9v3z M11 26h10 M14 29h4 M16 23v-8l-3-3 M16 15l3-3" />
    </>,
  },
  {
    id: "wall-light", label: "Бра", group: "Освещение и электрика",
    shapes: <>
      <path d="M7 4v24 M4 5h3 M4 27h3 M7 18h9v-4 M11 14h15l-3-10h-9z M15 18h7 M16 22l-2 4 M22 22l2 4" />
    </>,
  },
  {
    id: "lamp", label: "Потолочные светильники", group: "Освещение и электрика",
    shapes: <>
      <path d="M4 4h24 M16 4v5 M12 9h8l6 12H6z M6 21h20 M10 25l-1 3 M16 25v4 M22 25l1 3" />
    </>,
  },
  {
    id: "led-strip", label: "LED-ленты", group: "Освещение и электрика",
    shapes: <>
      <path d="M3 10h26v12H3z M7 10v12 M25 10v12 M11 10v3 M21 10v3 M11 19v3 M21 19v3" />
      <rect x="12" y="13" width="8" height="6" rx="0.7" />
      <path d="M14 16h4" />
    </>,
  },
  {
    id: "socket", label: "Розетки", group: "Освещение и электрика",
    shapes: <>
      <rect x="3" y="3" width="26" height="26" rx="4" />
      <circle cx="16" cy="16" r="8" />
      <circle cx="12.5" cy="16" r="1" />
      <circle cx="19.5" cy="16" r="1" />
      <path d="M16 8v2 M16 22v2" />
    </>,
  },
  {
    id: "switch", label: "Выключатели", group: "Освещение и электрика",
    shapes: <>
      <rect x="3" y="3" width="26" height="26" rx="3" />
      <rect x="8" y="7" width="16" height="18" rx="1.5" />
      <path d="M8 19h16 M16 11v4" />
    </>,
  },
  {
    id: "plug", label: "Вилки", group: "Освещение и электрика",
    shapes: <>
      <path d="M10 4v8 M22 4v8 M7 12h18v5a9 9 0 0 1-18 0z M16 26v3 M11 12V4h-2v8 M23 12V4h-2v8" />
    </>,
  },
  {
    id: "electrical-cable", label: "Кабели", group: "Освещение и электрика",
    shapes: <>
      <path d="M7 28V18a9 9 0 0 1 9-9h9 M12 28V18a4 4 0 0 1 4-4h9 M25 6v11 M28 7v3 M28 13v3 M9.5 28v2 M3 25h9" />
    </>,
  },
  {
    id: "circuit-breaker", label: "Автоматы", group: "Освещение и электрика",
    shapes: <>
      <rect x="7" y="3" width="18" height="26" rx="2" />
      <path d="M7 9h18 M7 24h18 M12 6h8 M12 26.5h8" />
      <rect x="12" y="12" width="8" height="9" rx="1" />
      <path d="M12 16h8" />
    </>,
  },
  {
    id: "electrical", label: "Освещение и электрика", group: "Освещение и электрика",
    shapes: <>
      <path d="M18 3L6 18h9l-1 11 12-16h-9z" />
    </>,
  },
];

export const zodchieShapes = new Map(drawings.map(({ id, shapes }) => [id, shapes]));

export const zodchieGroups = Array.from(new Set(drawings.map(d => d.group)), group => ({
  group: `?????? ? ${group}`,
  items: drawings.filter(d => d.group === group).map(({ id, label }) => ({ id, label })),
}));
