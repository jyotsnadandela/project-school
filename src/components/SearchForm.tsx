"use client";

import { FormEvent, useState } from "react";
import type { SearchRequestBody } from "@/types/school";

interface SearchFormProps {
  onSubmit: (body: SearchRequestBody) => void;
  loading: boolean;
}

export function SearchForm({ onSubmit, loading }: SearchFormProps) {
  const [city, setCity] = useState("Hyderabad");
  const [minFee, setMinFee] = useState("");
  const [maxFee, setMaxFee] = useState("");
  const [mustHavePlayground, setMustHavePlayground] = useState(true);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit({
      city: city.trim() || null,
      minFee: minFee ? Number(minFee) : null,
      maxFee: maxFee ? Number(maxFee) : null,
      mustHavePlayground,
    });
  }

  return (
    <form
      id="search"
      onSubmit={handleSubmit}
      className="rounded-3xl border border-outline-variant/20 bg-surface-container-lowest p-5 shadow-card sm:p-6"
    >
      <div className="mb-5 flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <span className="material-symbols-outlined">travel_explore</span>
        </div>
        <div>
          <h2 className="font-[family-name:var(--font-plus-jakarta)] text-[20px] font-semibold text-on-surface">
            Find schools
          </h2>
          <p className="text-[14px] text-on-surface-variant">
            Filter by budget, city, and playground
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm sm:col-span-2">
          <span className="text-[12px] font-semibold uppercase tracking-[0.05em] text-on-surface-variant">
            City
          </span>
          <div className="relative">
            <span className="material-symbols-outlined pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
              search
            </span>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Hyderabad"
              className="h-12 w-full rounded-xl border border-outline-variant bg-surface-container-lowest pl-11 pr-3 text-base text-on-surface outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </label>

        <label className="flex flex-col gap-1.5 text-sm">
          <span className="text-[12px] font-semibold uppercase tracking-[0.05em] text-on-surface-variant">
            Min annual fee (INR)
          </span>
          <input
            type="number"
            min={0}
            value={minFee}
            onChange={(e) => setMinFee(e.target.value)}
            placeholder="e.g. 20000"
            className="h-12 w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-3 text-base outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm">
          <span className="text-[12px] font-semibold uppercase tracking-[0.05em] text-on-surface-variant">
            Max annual fee (INR)
          </span>
          <input
            type="number"
            min={0}
            value={maxFee}
            onChange={(e) => setMaxFee(e.target.value)}
            placeholder="e.g. 150000"
            className="h-12 w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-3 text-base outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
          />
        </label>

        <div className="sm:col-span-2">
          <button
            type="button"
            role="switch"
            aria-checked={mustHavePlayground}
            onClick={() => setMustHavePlayground((v) => !v)}
            className={`flex h-12 w-full items-center justify-between rounded-xl border px-4 text-left transition ${
              mustHavePlayground
                ? "border-secondary/40 bg-secondary-container/40 text-on-secondary-container"
                : "border-outline-variant bg-surface-container-lowest text-on-surface-variant"
            }`}
          >
            <span className="flex items-center gap-2 text-sm font-semibold">
              <span className="material-symbols-outlined text-[20px]">park</span>
              Playground required
            </span>
            <span
              className={`inline-block h-6 w-11 rounded-full p-0.5 transition ${
                mustHavePlayground ? "bg-secondary" : "bg-outline-variant"
              }`}
            >
              <span
                className={`block h-5 w-5 rounded-full bg-white transition ${
                  mustHavePlayground ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-primary text-base font-bold text-on-primary shadow-md transition hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-8"
      >
        <span className="material-symbols-outlined">search</span>
        {loading ? "Searching…" : "Search schools"}
      </button>
    </form>
  );
}
