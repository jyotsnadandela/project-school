import type { School } from "@/types/school";
import { SchoolCard } from "@/components/SchoolCard";

interface SchoolTableProps {
  schools: School[];
}

export function SchoolTable({ schools }: SchoolTableProps) {
  if (schools.length === 0) {
    return (
      <div className="mt-6 rounded-2xl border border-outline-variant/20 bg-surface-container-low p-8 text-center">
        <span className="material-symbols-outlined mb-2 text-[40px] text-primary">
          school
        </span>
        <p className="text-on-surface-variant">
          No top schools yet. Run a search on Explorer to populate data.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
      {schools.map((school) => (
        <SchoolCard key={school.id} school={school} />
      ))}
    </div>
  );
}
