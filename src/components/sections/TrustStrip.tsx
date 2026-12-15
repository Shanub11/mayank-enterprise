const TRUST_POINTS = [
  "Genuine materials",
  "Quality authentication",
  "Competitive pricing",
  "Timely dispatch",
] as const;

/** Short strip of stated strengths, in the business's own words. */
export function TrustStrip() {
  return (
    <section aria-label="Business strengths" className="border-y border-line bg-surface">
      <ul className="mx-auto flex max-w-page list-none flex-wrap gap-x-8 gap-y-1 px-gutter-sm py-3 text-sm font-medium text-forest">
        {TRUST_POINTS.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </section>
  );
}
