import { useEffect, useState } from "react";

export function Preloader() {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem("fw_preloader_seen") === "1";
    } catch {
      return false;
    }
  });
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    try {
      sessionStorage.setItem("fw_preloader_seen", "1");
    } catch {
      // ignore storage errors
    }

    const start = performance.now();
    const minMs = 350;
    const maxMs = 1500;
    let done = false;

    const triggerHide = () => {
      if (done) return;
      done = true;
      const wait = Math.max(0, minMs - (performance.now() - start));
      window.setTimeout(() => {
        setHiding(true);
        window.setTimeout(() => setDismissed(true), 400);
      }, wait);
    };

    if (document.readyState === "complete") {
      triggerHide();
    } else {
      window.addEventListener("load", triggerHide, { once: true });
    }
    const maxTimer = window.setTimeout(triggerHide, maxMs);
    return () => {
      window.removeEventListener("load", triggerHide);
      window.clearTimeout(maxTimer);
    };
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div className={`fw-preloader${hiding ? " is-hidden" : ""}`} id="fw-preloader" aria-hidden="true">
      <div className="fw-preloader-inner">
        <img
          src="/Assets/Logos/Preloder.svg"
          alt=""
          className="fw-preloader-svg fw-preloader-emblem"
          width="100"
          height="100"
        />
        <div className="fw-preloader-track">
          <div className="fw-preloader-fill" />
        </div>
        <p className="fw-preloader-status">Loading Flokwise…</p>
      </div>
    </div>
  );
}
