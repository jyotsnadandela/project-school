"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SchoolTable } from "@/components/SchoolTable";
import type { School, TopSchoolsResponse } from "@/types/school";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=80";

export default function TopSchoolsPage() {
  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/schools/top?limit=10");
        const data = (await res.json()) as TopSchoolsResponse & {
          error?: string;
        };
        if (!res.ok) {
          throw new Error(data.error || "Failed to load top schools");
        }
        if (!cancelled) {
          setSchools(data.schools);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      <section className="relative h-[32vh] min-h-[200px] w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${HERO_IMAGE}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute bottom-6 left-0 right-0 px-container-padding">
          <div className="mx-auto max-w-5xl">
            <Link
              href="/"
              className="mb-3 inline-flex items-center gap-1 rounded-full p-2 text-primary transition hover:bg-surface-container-low active:scale-95"
            >
              <span className="material-symbols-outlined">arrow_back</span>
              <span className="text-sm font-semibold">Back to Explorer</span>
            </Link>
            <h1 className="font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-10 tracking-[-0.02em] text-on-surface">
              Top schools
            </h1>
            <p className="mt-1 text-[14px] text-on-surface-variant sm:text-[16px]">
              Affordable Hyderabad picks ranked by fee and playground rating.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-container-padding pt-6">
        {loading ? (
          <p
            className="flex items-center gap-2 text-sm font-medium text-primary"
            role="status"
          >
            <span className="material-symbols-outlined animate-float">
              progress_activity
            </span>
            Loading top schools…
          </p>
        ) : null}

        {error ? (
          <div
            className="rounded-2xl border border-error/30 bg-error-container px-4 py-3 text-sm text-on-error-container"
            role="alert"
          >
            {error}
          </div>
        ) : null}

        {!loading && !error ? <SchoolTable schools={schools} /> : null}
      </div>
    </div>
  );
}
