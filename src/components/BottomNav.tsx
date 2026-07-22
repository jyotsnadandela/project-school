"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Explorer", icon: "search", match: "/" },
  {
    href: "/top-schools",
    label: "Top",
    icon: "emoji_events",
    match: "/top-schools",
  },
  { href: "/#search", label: "Filters", icon: "tune", match: null },
  {
    href: "/top-schools",
    label: "Saved",
    icon: "favorite",
    match: null,
  },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around border-t border-outline-variant bg-surface-container-lowest px-4 py-2 pb-safe shadow-lg md:hidden">
      {items.map((item) => {
        const active = item.match != null && pathname === item.match;
        return (
          <Link
            key={`${item.label}-${item.href}`}
            href={item.href}
            className={`flex flex-col items-center justify-center rounded-xl px-4 py-1 transition-all duration-200 active:scale-90 ${
              active
                ? "text-primary"
                : "text-on-surface-variant hover:bg-surface-container-high"
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={
                active
                  ? { fontVariationSettings: "'FILL' 1, 'wght' 500" }
                  : undefined
              }
            >
              {item.icon}
            </span>
            <span className="text-[12px] font-semibold uppercase tracking-[0.05em]">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
