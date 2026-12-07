import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { IndiaFlag } from "./IndiaFlag";

const PRODUCT_ITEMS = [
  {
    to: "/payroll",
    title: "Payroll & Statutory",
    desc: "EPF ECR, ESIC, 28+ State PT, TDS & NEFT payouts",
  },
  {
    to: "/attendance",
    title: "Attendance & Leave",
    desc: "Biometric ADMS, GPS/Wi-Fi punches, shifts & LOP",
  },
  {
    to: "/core-hr",
    title: "Core HR, ATS & Assets",
    desc: "Org chart, recruitment, KPIs, appraisals & F&F exit",
  },
  {
    to: "/demo",
    title: "48h Migration Demo",
    desc: "15-min walkthrough & Excel/Keka data import",
  },
];

const NAV_LINKS = [
  { to: "/compare", label: "Compare" },
  { to: "/pricing", label: "Pricing" },
  { to: "/docs", label: "Docs" },
];

export function Layout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const productMenuRef = useRef<HTMLLIElement>(null);
  const { pathname } = useLocation();

  const isProductActive = PRODUCT_ITEMS.some((item) => pathname === item.to);

  useEffect(() => {
    setProductOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (productMenuRef.current && !productMenuRef.current.contains(e.target as Node)) {
        setProductOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setProductOpen(false);
        setNotifOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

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
            to="/demo"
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
            <ul className="hidden lg:flex items-center gap-1 list-none m-0 p-0">
              <li
                ref={productMenuRef}
                className="relative"
                onMouseEnter={() => setProductOpen(true)}
                onMouseLeave={() => setProductOpen(false)}
              >
                <button
                  type="button"
                  aria-expanded={productOpen}
                  aria-haspopup="true"
                  onClick={() => setProductOpen((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[0.94rem] font-medium transition-colors ${
                    isProductActive
                      ? "text-[#4F46E5] font-semibold bg-[#EEF2FF]"
                      : "text-[#010205] hover:bg-black/5"
                  }`}
                >
                  <span>Product</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ transform: productOpen ? "rotate(180deg)" : "none", transition: "transform 160ms ease" }}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                {productOpen && (
                  <div
                    role="menu"
                    aria-label="Product Suite"
                    className="absolute left-0 top-full pt-2 z-50"
                    style={{ width: "330px" }}
                  >
                    <div
                      style={{
                        background: "#FFFFFF",
                        border: "1px solid #E2E8F0",
                        borderRadius: "1rem",
                        padding: "0.5rem",
                        boxShadow: "0 20px 44px -12px rgba(15, 23, 42, 0.16)",
                      }}
                    >
                      {PRODUCT_ITEMS.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          role="menuitem"
                          onClick={() => setProductOpen(false)}
                          className={`block rounded-xl px-3.5 py-2.5 transition-colors ${
                            pathname === item.to ? "bg-[#EEF2FF]" : "hover:bg-slate-50"
                          }`}
                        >
                          <div className="text-[0.9rem] font-bold text-[#1E1B4B]">{item.title}</div>
                          <div className="text-[0.78rem] text-slate-600 mt-0.5">{item.desc}</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </li>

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
            <Link to="/login" className="btn btn-ghost hidden sm:inline-flex">
              Login
            </Link>
            <Link to="/signup" className="mac-outline-pill hidden sm:inline-flex">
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
            <div className="px-3 pt-1 pb-1 text-xs font-bold uppercase tracking-wider text-slate-500">
              Product Suite
            </div>
            {PRODUCT_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 rounded-lg text-[0.92rem] font-semibold text-[#010205] hover:bg-slate-100"
              >
                {item.title}
              </Link>
            ))}
            <div className="border-t border-slate-100 my-2" />
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 rounded-lg text-[0.95rem] font-semibold text-[#010205] hover:bg-slate-100"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 flex gap-2">
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="btn btn-secondary flex-1 justify-center"
              >
                Login
              </Link>
              <Link
                to="/signup"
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
            <div className="footer-brand">
              <img src="/Assets/Logos/Logo.svg" alt="Flokwise" width="132" height="38" style={{ height: "38px", width: "auto" }} />
              <p>
                Built by Shanix Digital Technologies in Bengaluru for growing Indian teams. Flat-rate payroll, statutory compliance, and attendance without per-seat bloat.
              </p>
              <p style={{ marginTop: "1rem", fontSize: "0.85rem", color: "#FFFFFF", display: "flex", alignItems: "center", gap: "0.45rem" }}>
                <IndiaFlag width={16} height={11} />
                <strong>support@flokwise.com</strong>
              </p>
            </div>

            <div>
              <h3 className="footer-heading">Product</h3>
              <ul className="footer-links">
                <li><Link to="/payroll">PF, ESI, PT &amp; TDS Payroll</Link></li>
                <li><Link to="/attendance">GPS &amp; Biometric Attendance</Link></li>
                <li><Link to="/core-hr">Core HR, ATS &amp; Appraisals</Link></li>
                <li><Link to="/compare">Flokwise vs. Keka / greytHR</Link></li>
                <li><Link to="/pricing">Pricing &amp; ROI Calculator</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Onboarding &amp; Support</h3>
              <ul className="footer-links">
                <li><Link to="/demo">Book Demo &amp; 48h Migration</Link></li>
                <li><Link to="/docs">Help Center &amp; Docs</Link></li>
                <li><Link to="/status">System Status</Link></li>
                <li><Link to="/contact">Contact &amp; Support</Link></li>
                <li><Link to="/signup">Start 14-Day Free Trial</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Security &amp; Legal</h3>
              <ul className="footer-links">
                <li><Link to="/security">Security &amp; Data Protection</Link></li>
                <li><Link to="/privacy">Privacy Policy &amp; DPDP Notice</Link></li>
                <li><Link to="/terms">Terms of Service &amp; SLA</Link></li>
                <li><Link to="/refund-policy">Refund &amp; Cancellation Policy</Link></li>
                <li><Link to="/dpa">Data Processing Agreement</Link></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2026 Flokwise by Shanix Digital Technologies. All rights reserved.</p>
            <p className="footer-security-note">Bengaluru (BLR1) &bull; AES-256 &bull; DPDP Aligned</p>
          </div>
        </div>
      </footer>
    </>
  );
}
