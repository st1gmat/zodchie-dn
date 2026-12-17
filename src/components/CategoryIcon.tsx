import type { ComponentType } from "react";
import Image from "next/image";
import { isIconFile } from "@/lib/icon-files";
import { zodchieGroups, zodchieShapes } from "./ZodchieIcons";
import {
  Toilet,
  Bath,
  ShowerHead,
  MirrorRound,
  Filter,
  Gauge,
  Fan,
  Grid3x3,
  LayoutGrid,
  Package,
  Sofa,
  Wrench,
  Lightbulb,
  Lamp,
  Plug,
  Truck,
  Tag,
  Star,
  House,
  Store,
  type LucideProps,
} from "lucide-react";
import type { IconType } from "react-icons";
import {
  FaFaucetDrip,
  FaSink,
  FaPumpSoap,
  FaTrowelBricks,
  FaToolbox,
} from "react-icons/fa6";

// Three icon sources, unified under one registry:
//  • lucide-react — outline icons for everything with a crisp native match
//    (унитаз, ванна, душ, зеркало, фильтр, вентиляция, плитка, мебель…);
//  • react-icons / Font Awesome — for the plumbing fixtures no outline library
//    ships (смеситель, раковина, дозатор, затирка, инструменты); these are
//    filled glyphs, deliberately chosen because they read instantly;
//  • the original hand-drawn SVGs, restored, for shapes neither library has
//    (труба, вентиль, счётчик, трап, водонагреватель, тёплый пол…).
// Everything draws with `currentColor`, so the colour picker works uniformly.

const STROKE = 1.7;

type IconProps = { className?: string };

// Wrap a lucide icon so it takes just `className` like our custom ones.
function lucide(Icon: ComponentType<LucideProps>) {
  return function WrappedLucide({ className }: IconProps) {
    return <Icon className={className} strokeWidth={STROKE} absoluteStrokeWidth />;
  };
}

// Wrap a react-icons (Font Awesome) icon the same way.
function fa(Icon: IconType) {
  return function WrappedFa({ className }: IconProps) {
    return <Icon className={className} />;
  };
}

// --- Restored hand-drawn icons (viewBox 32, plumbing-specific) --------------

const custom = {
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function BidetIcon({ className }: IconProps) {
  return (
    <svg className={className} {...custom}>
      <path d="M7 15h18v3a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7v-3Z" />
      <path d="M16 15v-3a2 2 0 0 1 2-2h4" />
      <path d="M22 8v4" />
      <path d="M11 25v2M21 25v2" />
    </svg>
  );
}

function ShowerCabinIcon({ className }: IconProps) {
  return (
    <svg className={className} {...custom}>
      <rect x="7" y="5" width="18" height="22" rx="2" />
      <path d="M16 5v22" strokeOpacity={0.5} />
      <path d="M11 9a3 3 0 0 1 3 3" />
      <path d="M11 15v.5M11 18v.5M11 21v.5" strokeOpacity={0.6} />
    </svg>
  );
}

function KitchenSinkIcon({ className }: IconProps) {
  return (
    <svg className={className} {...custom}>
      <rect x="5" y="13" width="22" height="12" rx="2" />
      <path d="M5 17h22" />
      <path d="M16 13V9a3 3 0 0 1 3-3h4" />
      <path d="M23 6v3" />
    </svg>
  );
}

function DrainIcon({ className }: IconProps) {
  return (
    <svg className={className} {...custom}>
      <circle cx="16" cy="16" r="10" />
      <path d="M12 12v8M16 12v8M20 12v8" strokeOpacity={0.7} />
    </svg>
  );
}

function PipeIcon({ className }: IconProps) {
  return (
    <svg className={className} {...custom}>
      <rect x="4" y="13" width="13" height="6" rx="1" />
      <path d="M17 15h4a3 3 0 0 1 3 3v6" />
      <circle cx="24" cy="24" r="2.2" />
      <path d="M7 13v-3M14 13v-3" />
    </svg>
  );
}

function ValveIcon({ className }: IconProps) {
  return (
    <svg className={className} {...custom}>
      <path d="M4 18h7M21 18h7" />
      <path d="M11 14h10v8H11z" />
      <path d="M16 14V9" />
      <path d="M11 9h10" />
    </svg>
  );
}

function HoseIcon({ className }: IconProps) {
  return (
    <svg className={className} {...custom}>
      <path d="M6 6h4v3H6z" />
      <path d="M8 9c0 6 12 4 12 10a6 6 0 0 1-6 6" />
      <path d="M12 25h4v3h-4z" />
    </svg>
  );
}

function PumpIcon({ className }: IconProps) {
  return (
    <svg className={className} {...custom}>
      <circle cx="15" cy="17" r="7" />
      <path d="M15 17l4-4" />
      <path d="M22 6v6h-6" />
      <path d="M6 24h4M22 24h4" strokeOpacity={0.6} />
    </svg>
  );
}

function WaterMeterIcon({ className }: IconProps) {
  return (
    <svg className={className} {...custom}>
      <path d="M4 16h6M22 16h6" />
      <circle cx="16" cy="16" r="7" />
      <path d="M16 12v4l3 2" />
    </svg>
  );
}

function HeatingIcon({ className }: IconProps) {
  return (
    <svg className={className} {...custom}>
      <rect x="6" y="6" width="20" height="20" rx="2" />
      <path d="M11 6v20M16 6v20M21 6v20" />
    </svg>
  );
}

function BoilerIcon({ className }: IconProps) {
  return (
    <svg className={className} {...custom}>
      <rect x="9" y="4" width="14" height="24" rx="3" />
      <circle cx="16" cy="12" r="3" />
      <path d="M13 20h6M13 23h6" strokeOpacity={0.6} />
    </svg>
  );
}

function UnderfloorIcon({ className }: IconProps) {
  return (
    <svg className={className} {...custom}>
      <path d="M5 24h22" />
      <path d="M8 24V13a3 3 0 0 1 3-3h1a3 3 0 0 1 3 3v3a3 3 0 0 0 3 3h1a3 3 0 0 0 3-3V8" />
    </svg>
  );
}

function BrickIcon({ className }: IconProps) {
  return (
    <svg className={className} {...custom}>
      <rect x="5" y="9" width="22" height="14" rx="1" />
      <path d="M5 16h22" />
      <path d="M13 9v7M20 16v7" />
    </svg>
  );
}

function TowelIcon({ className }: IconProps) {
  return (
    <svg className={className} {...custom}>
      <rect x="8" y="5" width="16" height="22" rx="3" />
      <path d="M12 10h8M12 14h8M12 18h8M12 22h8" />
    </svg>
  );
}

function ShelfIcon({ className }: IconProps) {
  return (
    <svg className={className} {...custom}>
      <path d="M5 10h22M5 18h22" />
      <path d="M8 10v12M24 10v12" strokeOpacity={0.6} />
      <path d="M5 22h22" />
    </svg>
  );
}

function HookIcon({ className }: IconProps) {
  return (
    <svg className={className} {...custom}>
      <path d="M16 5v9a5 5 0 0 1-5 5h-1a3 3 0 0 1-3-3" />
      <circle cx="16" cy="5" r="2" />
      <path d="M22 5v3l3 3" strokeOpacity={0.6} />
    </svg>
  );
}

function AccessoryIcon({ className }: IconProps) {
  return (
    <svg className={className} {...custom}>
      <path d="M16 5v6a5 5 0 0 1-5 5H9" />
      <circle cx="16" cy="22" r="4" />
    </svg>
  );
}

function FittingsIcon({ className }: IconProps) {
  return (
    <svg className={className} {...custom}>
      <path d="M12 8a4 4 0 0 1 5.5 5.5l8 8-2.5 2.5-8-8A4 4 0 0 1 9.5 10.5L6 7l3-3 3.5 3.5Z" />
    </svg>
  );
}

function SpotlightIcon({ className }: IconProps) {
  return (
    <svg className={className} {...custom}>
      <circle cx="16" cy="12" r="7" />
      <circle cx="16" cy="12" r="3" strokeOpacity={0.6} />
      <path d="M12 24l1-4M20 24l-1-4M16 25v-4" strokeOpacity={0.6} />
    </svg>
  );
}

const icons: Record<string, (props: IconProps) => React.JSX.Element> = {
  // Сантехника
  faucets: fa(FaFaucetDrip),
  toilets: lucide(Toilet),
  baths: lucide(Bath),
  sinks: fa(FaSink),
  bidet: BidetIcon, // custom
  shower: lucide(ShowerHead),
  showerCabin: ShowerCabinIcon, // custom
  kitchen: KitchenSinkIcon, // custom
  drain: DrainIcon, // custom
  mirror: lucide(MirrorRound),
  soap: fa(FaPumpSoap),
  // Инженерия
  pipes: PipeIcon, // custom
  valve: ValveIcon, // custom
  hose: HoseIcon, // custom
  filter: lucide(Filter),
  pump: PumpIcon, // custom
  gauge: lucide(Gauge),
  watermeter: WaterMeterIcon, // custom
  heating: HeatingIcon, // custom
  boiler: BoilerIcon, // custom
  underfloor: UnderfloorIcon, // custom
  ventilation: lucide(Fan),
  // Плитка / отделка
  tile: lucide(Grid3x3),
  mosaic: lucide(LayoutGrid),
  brick: BrickIcon, // custom
  panel: lucide(LayoutGrid),
  trowel: fa(FaTrowelBricks),
  materials: lucide(Package),
  // Мебель / аксессуары
  furniture: lucide(Sofa),
  shelf: ShelfIcon, // custom
  towel: TowelIcon, // custom
  hook: HookIcon, // custom
  accessory: AccessoryIcon, // custom
  fittings: FittingsIcon, // custom
  // Инструмент
  wrench: lucide(Wrench),
  tools: fa(FaToolbox),
  // Освещение / электрика
  lighting: lucide(Lightbulb),
  lamp: lucide(Lamp),
  spotlight: SpotlightIcon, // custom
  socket: lucide(Plug),
  // Сервис
  delivery: lucide(Truck),
  tag: lucide(Tag),
  star: lucide(Star),
  home: lucide(House),
  store: lucide(Store),
};

/** Icon picker groups — single source of truth for the admin selector. */
const originalGroups = [
  {
    group: "Сантехника",
    items: [
      { id: "faucets", label: "Смесители" },
      { id: "toilets", label: "Унитазы" },
      { id: "baths", label: "Ванны" },
      { id: "sinks", label: "Раковины" },
      { id: "bidet", label: "Биде" },
      { id: "shower", label: "Душ" },
      { id: "showerCabin", label: "Душ. кабина" },
      { id: "kitchen", label: "Кух. мойка" },
      { id: "drain", label: "Трапы" },
      { id: "mirror", label: "Зеркала" },
      { id: "soap", label: "Дозатор" },
    ],
  },
  {
    group: "Инженерия",
    items: [
      { id: "pipes", label: "Трубы" },
      { id: "valve", label: "Краны" },
      { id: "hose", label: "Подводка" },
      { id: "filter", label: "Фильтры" },
      { id: "pump", label: "Насосы" },
      { id: "gauge", label: "Манометр" },
      { id: "watermeter", label: "Счётчики" },
      { id: "heating", label: "Отопление" },
      { id: "boiler", label: "Водонагрев." },
      { id: "underfloor", label: "Тёплый пол" },
      { id: "ventilation", label: "Вентиляция" },
    ],
  },
  {
    group: "Плитка и отделка",
    items: [
      { id: "tile", label: "Плитка" },
      { id: "mosaic", label: "Мозаика" },
      { id: "brick", label: "Кирпич" },
      { id: "panel", label: "Панели" },
      { id: "trowel", label: "Затирка" },
      { id: "materials", label: "Материалы" },
    ],
  },
  {
    group: "Мебель и аксессуары",
    items: [
      { id: "furniture", label: "Мебель" },
      { id: "shelf", label: "Полки" },
      { id: "towel", label: "Полотенца" },
      { id: "hook", label: "Крючки" },
      { id: "accessory", label: "Аксессуары" },
      { id: "fittings", label: "Фурнитура" },
    ],
  },
  {
    group: "Инструмент",
    items: [
      { id: "wrench", label: "Ключ" },
      { id: "tools", label: "Инструменты" },
    ],
  },
  {
    group: "Освещение и электрика",
    items: [
      { id: "lighting", label: "Освещение" },
      { id: "lamp", label: "Светильники" },
      { id: "spotlight", label: "Споты" },
      { id: "socket", label: "Розетки" },
    ],
  },
  {
    group: "Сервис",
    items: [
      { id: "delivery", label: "Доставка" },
      { id: "tag", label: "Акции" },
      { id: "star", label: "Популярное" },
      { id: "home", label: "Дом" },
      { id: "store", label: "Магазин" },
    ],
  },
];

// Keep the original artwork selectable even when its ID now defaults to Zodchie.
export const ICON_GROUPS = [
  ...zodchieGroups,
  ...originalGroups.map(({ group, items }) => ({
    group: `Классика · ${group}`,
    items: items.map(({ id, label }) => ({
      id: zodchieShapes.has(id) ? `classic:${id}` : id,
      label,
    })),
  })),
];

/** Flat list of every available icon id. */
export const ICON_IDS = ICON_GROUPS.flatMap((g) => g.items.map((i) => i.id));

export function CategoryIcon({
  id,
  className,
  color,
}: {
  id: string;
  className?: string;
  /** Overrides the CSS text color (icons stroke with currentColor). */
  color?: string | null;
}) {
  if (isIconFile(id)) {
    return (
      <Image unoptimized src={`/uploads/${encodeURIComponent(id)}`} alt=""
        width={256} height={256} className={`object-contain ${className ?? ""}`} />
    );
  }
  const shapes = zodchieShapes.get(id);
  if (shapes) {
    return (
      <svg aria-hidden="true" viewBox="0 0 32 32" width={32} height={32}
        fill="none" stroke="currentColor" strokeWidth={1.85}
        strokeLinecap="round" strokeLinejoin="round"
        className={className} style={{ color: color || undefined }}>
        {shapes}
      </svg>
    );
  }
  const key = id.replace(/^classic:/, "");
  if (!Object.hasOwn(icons, key)) return null;
  const Icon = icons[key];
  if (color) {
    return (
      <span style={{ color, display: "inline-flex" }} className="shrink-0 [&>svg]:text-inherit">
        <Icon className={className} />
      </span>
    );
  }
  return <Icon className={className} />;
}
