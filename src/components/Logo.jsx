export default function Logo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
      <g fill="none" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round">
        <path d="M24 9c6 0 11 4 12 10M38 22c0 6-4 11-10 12M24 39c-6 0-11-4-12-10M10 26c0-6 4-11 10-12" />
      </g>
      <circle cx="24" cy="24" r="6" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
    </svg>
  );
}
