import type { School } from "@/types/school";
import { SchoolCard } from "@/components/SchoolCard";

interface SchoolResultsProps {
  schools: School[];
  count: number;
}

export function SchoolResults({ schools, count }: SchoolResultsProps) {
  if (count === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-outline-variant/20 bg-surface-container-low p-8 text-center">
        <span className="material-symbols-outlined mb-2 text-[40px] text-primary">
          search_off
        </span>
        <p className="text-on-surface-variant">
          No schools matched your filters. Try widening the fee range or city.
        </p>
      </div>
    );
  }

  return (
    <section className="mt-8 space-y-4">
      <div className="flex items-end justify-between gap-3 px-1">
        <h2 className="font-[family-name:var(--font-plus-jakarta)] text-[24px] font-semibold tracking-[-0.01em] text-on-surface">
          {count} school{count === 1 ? "" : "s"} found
        </h2>
        <p className="text-[12px] font-semibold uppercase tracking-[0.05em] text-on-surface-variant">
          Ranked by fee & playground
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {schools.map((school, index) => (
          <SchoolCard
            key={school.id}
            school={school}
            featured={index === 0 && schools.length > 2}
          />
        ))}
      </div>
    </section>
  );
}
