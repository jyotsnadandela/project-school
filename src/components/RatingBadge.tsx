interface RatingBadgeProps {
  rating: number | null;
  className?: string;
}

export function RatingBadge({ rating, className = "" }: RatingBadgeProps) {
  if (rating == null) {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full bg-surface-container-highest px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.05em] text-on-surface-variant ${className}`}
      >
        <span className="material-symbols-outlined text-[16px]">star</span>
        N/A
      </span>
    );
  }

  const tone =
    rating >= 8
      ? "bg-secondary-container text-on-secondary-container"
      : rating >= 5
        ? "bg-tertiary-fixed text-tertiary"
        : "bg-surface-container-highest text-on-surface-variant";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.05em] ${tone} ${className}`}
    >
      <span
        className="material-symbols-outlined text-[16px]"
        style={{ fontVariationSettings: "'FILL' 1" }}
      >
        star
      </span>
      {rating}/10 Playground
    </span>
  );
}
