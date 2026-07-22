"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";
import { SearchBar } from "@/components/SearchBar";
import { TelegramIcon, InstagramIcon, MaxIcon } from "@/components/icons";

const navLinks = [
  { href: "/", label: "Главная" },
  { href: "/catalog", label: "Каталог" },
  { href: "/contacts", label: "Связаться" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // The storefront header is hidden in the admin panel (it has its own chrome).
  if (pathname?.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="hidden border-b border-border/60 bg-surface/60 sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs text-muted">
          <span>{siteConfig.addresses.join(" · ")}</span>
          <div className="flex items-center gap-5">
            <span>{siteConfig.workingHours}</span>
            <a
              href={siteConfig.phoneHref}
              className="font-medium text-foreground transition-colors hover:text-accent-soft"
            >
              {siteConfig.phone}
            </a>
            <span className="flex items-center gap-2.5">
              <a
                href={siteConfig.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="text-muted transition-colors hover:text-accent-soft"
              >
                <TelegramIcon className="h-[15px] w-[15px]" />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-muted transition-colors hover:text-accent-soft"
              >
                <InstagramIcon className="h-[15px] w-[15px]" />
              </a>
              <a
                href={siteConfig.social.max}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MAX"
                className="text-muted transition-colors hover:text-accent-soft"
              >
                <MaxIcon className="h-[15px] w-[15px]" />
              </a>
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center gap-4 px-6 py-4">
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label={siteConfig.name}
        >
          <Image
            src="/images/logo-3.png"
            alt={siteConfig.name}
            width={640}
            height={275}
            priority
            className="h-11 w-auto sm:h-14"
          />
        </Link>

        <div className="hidden w-full max-w-sm md:block lg:max-w-md">
          <SearchBar />
        </div>

        <nav className="ml-auto hidden items-center gap-8 text-sm text-muted md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={siteConfig.phoneHref}
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent-soft"
          >
            Позвонить
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="ml-auto inline-flex items-center justify-center rounded-md border border-border p-2 text-foreground md:hidden"
          aria-label="Открыть меню"
          aria-expanded={open}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 22 22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M5 5l12 12M17 5L5 17" />
            ) : (
              <path d="M3 6h16M3 11h16M3 16h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-border bg-background px-6 py-4 md:hidden">
          <div className="mb-4">
            <SearchBar />
          </div>
          <ul className="flex flex-col gap-4 text-sm text-muted">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={siteConfig.phoneHref}
                className="font-medium text-accent-soft"
              >
                {siteConfig.phone}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}