export function IndiaFlag({ width = 16, height = 12 }: { width?: number; height?: number }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 18"
      aria-hidden="true"
      style={{
        borderRadius: "2px",
        boxShadow: "0 0 0 1px rgba(15,23,42,0.12)",
        verticalAlign: "-1px",
        flexShrink: 0,
      }}
    >
      <rect width="24" height="6" fill="#FF9933" />
      <rect y="6" width="24" height="6" fill="#FFFFFF" />
      <rect y="12" width="24" height="6" fill="#138808" />
      <circle cx="12" cy="9" r="2.2" fill="none" stroke="#000080" strokeWidth="1" />
    </svg>
  );
}
