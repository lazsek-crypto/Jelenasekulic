export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M6 18L18 6M8 6h10v10" />
    </svg>
  );
}
