import Link from "next/link";
import { ClerkAuthControls } from "@/components/ClerkAuthControls";

const brandName = "EduSearch Hyderabad";

export function Header() {
  return (
    <header className="glass-header sticky top-0 z-40 flex w-full items-center justify-between bg-surface/90 px-container-padding py-4 shadow-sm">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="rounded-full p-2 text-primary transition duration-150 hover:bg-surface-container-low active:scale-95"
            aria-label="Home"
          >
            <span className="material-symbols-outlined">school</span>
          </Link>
          <div>
            <Link
              href="/"
              className="font-[family-name:var(--font-plus-jakarta)] text-[24px] font-bold leading-8 tracking-[-0.01em] text-primary"
            >
              {brandName}
            </Link>
            <p className="hidden text-[12px] font-semibold uppercase tracking-[0.05em] text-on-surface-variant sm:block">
              Affordable schools · Great playgrounds
            </p>
          </div>
        </div>
        <div className="hidden items-center gap-1 md:flex">
          <Link
            href="/"
            className="rounded-full px-4 py-2 text-sm font-medium text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-primary"
          >
            Explorer
          </Link>
          <Link
            href="/top-schools"
            className="rounded-full px-4 py-2 text-sm font-medium text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-primary"
          >
            Top schools
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 md:hidden">
            <button
              type="button"
              className="rounded-full p-2 text-on-surface-variant transition-colors hover:bg-surface-container-low active:scale-95"
              aria-label="Share"
            >
              <span className="material-symbols-outlined">share</span>
            </button>
            <Link
              href="/top-schools"
              className="rounded-full p-2 text-on-surface-variant transition-colors hover:bg-surface-container-low active:scale-95"
              aria-label="Saved schools"
            >
              <span className="material-symbols-outlined">favorite</span>
            </Link>
          </div>
          <ClerkAuthControls />
        </div>
      </div>
    </header>
  );
}
