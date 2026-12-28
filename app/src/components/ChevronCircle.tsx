export function ChevronCircle({ small = false }: { small?: boolean }) {
  return (
    <span className={`btn-chevron-circle${small ? " btn-chevron-sm" : ""}`} aria-hidden="true">
      <svg
        width={small ? 12 : 14}
        height={small ? 12 : 14}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </span>
  );
}
