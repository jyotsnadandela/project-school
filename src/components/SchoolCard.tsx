import type { School } from "@/types/school";
import { RatingBadge } from "@/components/RatingBadge";

const CAMPUS_IMAGES = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCxeyJd5JPGjlpP7qKujREXblqUGcL1XJQrJZXt0Xw_bL4Mdu35MaXHl_LwE4LqR52IIHQXjzaDZXpGWHpWdadyrb9Jg7Bh4Hmao_k_kcalSlcuUfXTtbpG_jlP575LwC4HTpHUyTLcwapVfjPawDLgCzgDXS-1eIjqGX2HM3kLi6ymjNMSwti9GBUl_z_5-cll7JLREMTG0nfffdtqTVkigJX_xIIylD7VQ-2-HknbVcX3PgpXjNr6",
  "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80",
  "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80",
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80",
];

function facilityChips(summary: string | null, hasPlayground: boolean): string[] {
  const chips: string[] = [];
  if (hasPlayground) chips.push("Playground");
  if (!summary) {
    chips.push("Sports", "Campus");
    return chips.slice(0, 3);
  }
  const lower = summary.toLowerCase();
  if (lower.includes("sport") || lower.includes("basket") || lower.includes("cricket")) {
    chips.push("Sports");
  }
  if (lower.includes("lab") || lower.includes("stem") || lower.includes("science")) {
    chips.push("STEM");
  }
  if (lower.includes("library")) chips.push("Library");
  if (lower.includes("bus") || lower.includes("transport")) chips.push("Transport");
  if (chips.length < 3) chips.push("Facilities");
  return [...new Set(chips)].slice(0, 3);
}

function firstUrl(sourceUrls: string | null): string | null {
  if (!sourceUrls) return null;
  const match = sourceUrls.match(/https?:\/\/[^\s,|]+/);
  return match ? match[0] : null;
}

interface SchoolCardProps {
  school: School;
  featured?: boolean;
}

export function SchoolCard({ school, featured = false }: SchoolCardProps) {
  const image = CAMPUS_IMAGES[school.id % CAMPUS_IMAGES.length];
  const chips = facilityChips(school.facilitiesSummary, school.hasPlayground);
  const url = firstUrl(school.sourceUrls);

  return (
    <article
      className={`overflow-hidden rounded-2xl border border-outline-variant/20 bg-surface-container-lowest shadow-card transition hover:border-primary/30 ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      <div
        className="relative h-40 w-full bg-cover bg-center sm:h-44"
        style={{ backgroundImage: `url('${image}')` }}
        role="img"
        aria-label={`${school.name} campus`}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
          <RatingBadge rating={school.playgroundRating} />
        </div>
      </div>

      <div className="space-y-3 p-5">
        <div>
          <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[20px] font-semibold leading-7 text-on-surface">
            {url ? (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary"
              >
                {school.name}
              </a>
            ) : (
              school.name
            )}
          </h3>
          <p className="mt-1 flex items-center gap-1 text-[14px] leading-5 text-on-surface-variant">
            <span className="material-symbols-outlined text-[18px]">
              location_on
            </span>
            {school.location}, {school.city}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-outline-variant/30 bg-surface-container-low p-3 text-center">
            <span className="material-symbols-outlined mb-1 text-primary text-[20px]">
              payments
            </span>
            <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-on-surface-variant">
              Fee range
            </p>
            <p className="mt-0.5 text-sm font-semibold text-on-surface">
              {school.feeRange}
            </p>
          </div>
          <div className="rounded-xl border border-outline-variant/30 bg-surface-container-low p-3 text-center">
            <span className="material-symbols-outlined mb-1 text-primary text-[20px]">
              park
            </span>
            <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-on-surface-variant">
              Playground
            </p>
            <p className="mt-0.5 text-sm font-semibold text-on-surface">
              {school.hasPlayground ? "Yes" : "No"}
            </p>
          </div>
        </div>

        {school.facilitiesSummary ? (
          <p className="text-[14px] leading-5 text-on-surface-variant line-clamp-2">
            {school.facilitiesSummary}
          </p>
        ) : null}

        <div className="flex flex-wrap gap-2 pt-1">
          {chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full bg-primary-fixed px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.05em] text-on-primary-fixed"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
