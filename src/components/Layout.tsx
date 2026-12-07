import { useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { IndiaFlag } from "./IndiaFlag";

const NAV_LINKS = [
  { to: "/pages/product/payroll.html", label: "Payroll & Compliance" },
  { to: "/pages/product/attendance.html", label: "HR & Attendance" },
  { to: "/pages/resources/compare.html", label: "Compare" },
  { to: "/pages/product/pricing.html", label: "Pricing" },
  { to: "/pages/resources/docs.html", label: "Docs" },
];

export function Layout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div className="announcement-bar" style={{ background: "#010205" }}>
        <div className="container announcement-inner">
          <span className="announcement-pill">NEW</span>
          <span>
            Switching from spreadsheets or legacy HR? Get <strong>FREE 48-hour data migration</strong> + 14-day full access.
          </span>
          <Link
            to="/pages/product/demo.html"
            style={{ color: "#7DD3FC", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: "3px" }}
          >
            Book migration &rsaquo;
          </Link>
        </div>
      </div>

      <header className="site-header is-wide" id="site-header">
        <div className="container header-inner" id="header-inner">
          <Link className="brand-logo" to="/" aria-label="Flokwise Home">
            <img src="/Assets/Logos/Logo.svg" alt="Flokwise" className="brand-logo-img" width="124" height="38" />
          </Link>

          <nav className="site-nav" aria-label="Primary">
            <button
              className="menu-button"
              type="button"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              style={{ display: "none" }}
            >
              <span>Menu</span>
            </button>

            <ul className="hidden lg:flex items-center gap-1 list-none m-0 p-0">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`px-3 py-2 rounded-lg text-[0.94rem] font-medium transition-colors ${
                      pathname === item.to
                        ? "text-[#4F46E5] font-semibold bg-[#EEF2FF]"
                        : "text-[#010205] hover:bg-black/5"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/pages/auth/login.html" className="btn btn-ghost hidden sm:inline-flex">
              Login
            </Link>
            <Link to="/pages/auth/signup.html" className="mac-outline-pill hidden sm:inline-flex">
              Get started
            </Link>

            <div className="relative">
              <button
                type="button"
                className="mac-bell-btn"
                aria-label="Latest Indian Govt. Compliance Updates"
                aria-expanded={notifOpen}
                aria-controls="compliance-popover"
                onClick={() => setNotifOpen((v) => !v)}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              </button>

              {notifOpen && (
                <div
                  id="compliance-popover"
                  role="dialog"
                  aria-label="FY 2026-27 Compliance Updates"
                  className="absolute right-0 mt-2 w-80 rounded-xl bg-[#0F172A] text-white p-4 shadow-xl border border-white/10 z-50 text-sm"
                >
                  <strong className="block text-[#7DD3FC] text-xs uppercase tracking-wider mb-1">
                    FY 2026–27 Compliance Updates
                  </strong>
                  <p className="text-slate-200 leading-relaxed text-[0.82rem]">
                    New Regime TDS slabs, EPFO ECR formats, and Karnataka/Maharashtra PT rules are live and auto-updated in your Flokwise workspace.
                  </p>
                </div>
              )}
            </div>

            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#010205] text-[#010205]"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {mobileOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-5 py-4 space-y-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-[0.95rem] font-semibold text-[#010205] hover:bg-slate-100"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 flex gap-2">
              <Link
                to="/pages/auth/login.html"
                onClick={() => setMobileOpen(false)}
                className="btn btn-secondary flex-1 justify-center"
              >
                Login
              </Link>
              <Link
                to="/pages/auth/signup.html"
                onClick={() => setMobileOpen(false)}
                className="btn btn-primary flex-1 justify-center"
              >
                Get started
              </Link>
            </div>
          </div>
        )}
      </header>

      <main id="main-content">{children}</main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link className="brand-logo" to="/" aria-label="Flokwise Home">
                <img src="/Assets/Logos/Logo.svg" alt="Flokwise" className="brand-logo-img" width="117" height="36" style={{ height: "2.15rem" }} />
              </Link>
              <p className="footer-tagline">
                Enterprise-grade Indian payroll, statutory compliance, and HR automation—at transparent flat pricing.
              </p>
              <p style={{ marginBlockStart: "0.9rem", fontSize: "0.85rem", color: "var(--slate-600)" }}>
                A product by{" "}
                <a
                  href="https://shanixdigitaltechnologies.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--violet-600)", fontWeight: 700, textDecoration: "underline", textUnderlineOffset: "3px" }}
                >
                  Shanix Digital Technologies
                </a>
              </p>
            </div>

            <div>
              <h3 className="footer-heading">Product</h3>
              <ul className="footer-links">
                <li><Link to="/pages/product/payroll.html">PF, ESI, PT &amp; TDS Payroll</Link></li>
                <li><Link to="/pages/product/attendance.html">GPS &amp; Biometric Attendance</Link></li>
                <li><Link to="/pages/product/core-hr.html">Core HR, ATS &amp; Appraisals</Link></li>
                <li><Link to="/pages/resources/compare.html">Flokwise vs. Keka / greytHR</Link></li>
                <li><Link to="/pages/product/pricing.html">Pricing &amp; ROI Calculator</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Onboarding &amp; Support</h3>
              <ul className="footer-links">
                <li><Link to="/pages/product/demo.html">Book Demo &amp; 48h Migration</Link></li>
                <li><Link to="/pages/resources/docs.html">Help Center &amp; Docs</Link></li>
                <li><Link to="/pages/resources/status.html">System Status</Link></li>
                <li><Link to="/pages/resources/contact.html">Contact &amp; Support</Link></li>
                <li><Link to="/pages/auth/signup.html">Start 14-Day Free Trial</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Security &amp; Legal</h3>
              <ul className="footer-links">
                <li><Link to="/pages/legal/security.html">Security &amp; Data Protection</Link></li>
                <li><Link to="/pages/legal/privacy.html">Privacy Policy &amp; DPDP Notice</Link></li>
                <li><Link to="/pages/legal/terms.html">Terms of Service &amp; SLA</Link></li>
                <li><Link to="/pages/legal/refund-policy.html">Refund &amp; Cancellation Policy</Link></li>
                <li><Link to="/pages/legal/dpa.html">Data Processing Agreement</Link></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              &copy; 2026{" "}
              <a
                href="https://shanixdigitaltechnologies.in/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--royal-indigo)", fontWeight: 600 }}
              >
                Shanix Digital Technologies
              </a>
              . All rights reserved.
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
              <IndiaFlag /> Flokwise &bull; Built for Indian SMBs
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
