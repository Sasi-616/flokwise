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
      <img src="/Assets/Logos/Favicon.svg" alt="" width="56" height="56" />
    </div>
  );
}
