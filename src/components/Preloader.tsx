import { useEffect, useState } from "react";

export function Preloader() {
  const [hidden, setHidden] = useState(() => {
    try {
      return sessionStorage.getItem("fw_preloader_seen") === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (hidden) return;
    try {
      sessionStorage.setItem("fw_preloader_seen", "1");
    } catch {
      // Ignore storage errors
    }
    const timer = window.setTimeout(() => setHidden(true), 220);
    return () => window.clearTimeout(timer);
  }, [hidden]);

  if (hidden) return null;

  return (
    <div id="fw-preloader" className="fw-preloader" aria-hidden="true">
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.75rem" }}>
        <svg width="44" height="44" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#1E1B4B" />
          <path d="M10 8h13v4h-8.5v3.5H21v4h-6.5V25H10V8z" fill="#FFFFFF" />
          <circle cx="22.5" cy="22.5" r="2.5" fill="#38BDF8" />
        </svg>
        <span style={{ fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.08em", color: "#1E1B4B" }}>
          FLOKWISE
        </span>
      </div>
    </div>
  );
}
