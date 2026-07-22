"use client";

import { useState } from "react";
import Link from "next/link";
import { SearchForm } from "@/components/SearchForm";
import { SchoolResults } from "@/components/SchoolResults";
import type { School, SearchRequestBody, SearchResponse } from "@/types/school";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCxeyJd5JPGjlpP7qKujREXblqUGcL1XJQrJZXt0Xw_bL4Mdu35MaXHl_LwE4LqR52IIHQXjzaDZXpGWHpWdadyrb9Jg7Bh4Hmao_k_kcalSlcuUfXTtbpG_jlP575LwC4HTpHUyTLcwapVfjPawDLgCzgDXS-1eIjqGX2HM3kLi6ymjNMSwti9GBUl_z_5-cll7JLREMTG0nfffdtqTVkigJX_xIIylD7VQ-2-HknbVcX3PgpXjNr6";

export default function HomePage() {
  const [schools, setSchools] = useState<School[]>([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  async function handleSearch(body: SearchRequestBody) {
    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const res = await fetch("/api/schools/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = (await res.json()) as SearchResponse & { error?: string };

      if (!res.ok) {
        throw new Error(data.error || "Search failed");
      }

      setSchools(data.schools);
      setCount(data.count);
    } catch (err) {
      setSchools([]);
      setCount(0);
      setError(err instanceof Error ? err.message : "Search failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {/* Hero — Academic Clarity campus imagery */}
      <section className="relative h-[42vh] min-h-[280px] w-full overflow-hidden sm:h-[45vh]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${HERO_IMAGE}')` }}
          role="img"
          aria-label="School campus with playground in Hyderabad"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute bottom-6 left-0 right-0 px-container-padding">
          <div className="mx-auto max-w-5xl">
            <div className="mb-2 inline-flex items-center gap-1 rounded-full bg-secondary-container px-3 py-1 text-on-secondary-container">
              <span
                className="material-symbols-outlined text-[16px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                star
              </span>
              <span className="text-[12px] font-semibold uppercase tracking-[0.05em]">
                Trusted by Hyderabad parents
              </span>
            </div>
            <h1 className="font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-10 tracking-[-0.02em] text-on-surface drop-shadow-sm sm:text-[40px] sm:leading-[48px]">
              EduSearch Hyderabad
            </h1>
            <p className="mt-2 flex max-w-xl items-start gap-1 text-[14px] leading-5 text-on-surface-variant sm:text-[16px] sm:leading-6">
              <span className="material-symbols-outlined mt-0.5 shrink-0 text-[18px]">
                location_on
              </span>
              Affordable schools with strong playgrounds across Hyderabad and
              nearby areas.
            </p>
          </div>
        </div>
      </section>

      <main className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-stack-gap px-container-padding md:grid-cols-12">
        <div className="space-y-8 md:col-span-8">
          {/* Quick stats bento */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { icon: "payments", label: "Budget focus", value: "Affordable" },
              { icon: "park", label: "Playgrounds", value: "Prioritized" },
              { icon: "location_city", label: "Coverage", value: "Hyd+" },
              { icon: "psychology", label: "Ranking", value: "AI-aided" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-outline-variant/30 bg-surface-container-low p-4 text-center"
              >
                <span className="material-symbols-outlined mb-2 text-primary">
                  {stat.icon}
                </span>
                <p className="text-[12px] font-semibold uppercase tracking-[0.05em] text-on-surface-variant">
                  {stat.label}
                </p>
                <p className="font-[family-name:var(--font-plus-jakarta)] text-[20px] font-semibold text-on-surface">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          <SearchForm onSubmit={handleSearch} loading={loading} />

          {loading ? (
            <p
              className="flex items-center gap-2 text-sm font-medium text-primary"
              role="status"
            >
              <span className="material-symbols-outlined animate-float">
                progress_activity
              </span>
              Searching schools and enriching results…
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

          {!loading && !error && hasSearched ? (
            <SchoolResults schools={schools} count={count} />
          ) : null}

          {!hasSearched && !loading ? (
            <div className="space-y-4">
              <div className="rounded-2xl border border-outline-variant/20 bg-surface-container-lowest p-6 shadow-card">
                <h3 className="mb-3 flex items-center gap-2 font-[family-name:var(--font-plus-jakarta)] text-[20px] font-semibold text-primary">
                  <span className="material-symbols-outlined">savings</span>
                  Value for money
                </h3>
                <p className="text-[16px] leading-6 text-on-surface-variant">
                  We rank schools by annual fees and playground quality so you
                  can find strong campuses without overspending.
                </p>
              </div>
              <div className="rounded-2xl border border-outline-variant/20 bg-surface-container-lowest p-6 shadow-card">
                <h3 className="mb-3 flex items-center gap-2 font-[family-name:var(--font-plus-jakarta)] text-[20px] font-semibold text-primary">
                  <span className="material-symbols-outlined">architecture</span>
                  Playgrounds & facilities
                </h3>
                <p className="text-[16px] leading-6 text-on-surface-variant">
                  From sports complexes to open play areas, every result
                  highlights facilities that support healthy, active school days.
                </p>
              </div>
            </div>
          ) : null}
        </div>

        {/* Sidebar — stitch action card */}
        <aside className="md:col-span-4">
          <div className="sticky top-24 space-y-6">
            <div className="rounded-3xl border border-outline-variant/20 bg-surface-container-high p-6 shadow-lg">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.05em] text-on-surface-variant">
                    Quick start
                  </p>
                  <h4 className="font-[family-name:var(--font-plus-jakarta)] text-[24px] font-semibold tracking-[-0.01em] text-on-surface">
                    Top picks
                  </h4>
                </div>
                <div className="rounded-lg bg-secondary px-3 py-1 text-sm font-bold text-on-secondary">
                  Top 5%
                </div>
              </div>
              <div className="space-y-3">
                <Link
                  href="/top-schools"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-4 text-lg font-bold text-on-primary shadow-md transition hover:brightness-110 active:scale-95"
                >
                  <span className="material-symbols-outlined">emoji_events</span>
                  View top schools
                </Link>
                <a
                  href="#search"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-fixed py-4 text-lg font-bold text-on-primary-fixed transition hover:bg-primary-fixed-dim active:scale-95"
                >
                  <span className="material-symbols-outlined">tune</span>
                  Adjust filters
                </a>
              </div>
              <p className="mt-4 text-center text-[12px] font-semibold uppercase tracking-[0.05em] text-on-surface-variant">
                Ranked by affordability & playgrounds
              </p>
            </div>

            <div className="rounded-2xl border border-outline-variant/10 bg-white p-6 shadow-sm">
              <h3 className="mb-4 font-[family-name:var(--font-plus-jakarta)] text-[20px] font-semibold text-on-surface">
                What we look for
              </h3>
              <div className="space-y-3">
                {[
                  { icon: "park", title: "Playground quality", sub: "Rated 1–10" },
                  { icon: "payments", title: "Annual fees", sub: "Budget-first sort" },
                  { icon: "location_on", title: "Local fit", sub: "Hyderabad & nearby" },
                ].map((row) => (
                  <div
                    key={row.title}
                    className="flex items-center gap-4 rounded-xl border border-outline-variant/10 bg-white p-3 transition hover:border-primary/30"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <span className="material-symbols-outlined">{row.icon}</span>
                    </div>
                    <div>
                      <p className="text-[16px] font-semibold">{row.title}</p>
                      <p className="text-[14px] text-on-surface-variant">
                        {row.sub}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
