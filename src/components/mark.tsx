/** The ć from Sekulić. Its accent is the one piece of colour on the site. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="14 -8 66 104" fill="none" className={className} aria-hidden="true">
      <path d="M71.9 42.5A28 28 0 1 0 71.9 77.5" stroke="currentColor" strokeWidth="13" />
      <path className="accent-stroke" d="M50 17L62 2" stroke="var(--accent)" strokeWidth="13" strokeLinecap="round" />
    </svg>
  );
}
