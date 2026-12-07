import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Layout } from "../components/Layout";
import { IndiaFlag } from "../components/IndiaFlag";
import { ChevronCircle } from "../components/ChevronCircle";
import { PricingRoiSection } from "../components/PricingRoiSection";
import { useToast } from "../components/ToastContext";

const STACK_LOGOS = [
  {
    name: "React",
    icon: (
      <svg width="24" height="24" viewBox="-11.5 -10.23174 23 20.46348" fill="none" aria-hidden="true">
        <circle cx="0" cy="0" r="2.05" fill="currentColor" />
        <g stroke="currentColor" strokeWidth="1.2">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    ),
  },
  {
    name: "TypeScript",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="3.5" />
        <path d="M10.5 11.2H8.2v7.3H6.5v-7.3H4.2V9.7h6.3v1.5zm1.4 5.7c.6.4 1.4.6 2.1.6.9 0 1.4-.3 1.4-.9 0-.5-.4-.8-1.5-1.1-1.5-.4-2.3-1-2.3-2.2 0-1.3 1-2.2 2.7-2.2.9 0 1.7.2 2.2.5l-.5 1.3c-.4-.2-1-.4-1.7-.4-.8 0-1.2.3-1.2.8 0 .5.4.8 1.5 1.1 1.5.4 2.3 1 2.3 2.3 0 1.3-1 2.3-2.9 2.3-1 0-1.9-.3-2.5-.6l.4-1.5z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: "Vite",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 21L3 5.5 12 8l9-2.5L12 21z" />
        <path d="M13 3l-2.5 6.5h3L11.5 15" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12z" />
      </svg>
    ),
  },
  {
    name: "Cloudflare",
    icon: (
      <svg width="26" height="22" viewBox="0 0 28 20" fill="currentColor" aria-hidden="true">
        <path d="M21.4 9.1a5.4 5.4 0 0 0-10.3-1.6A3.9 3.9 0 0 0 5.4 10a4 4 0 0 0-4.4 4c0 2.2 1.8 4 4 4h16.2a4.6 4.6 0 0 0 .2-8.9z" />
      </svg>
    ),
  },
  {
    name: "Cashfree",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="M3 10h18" />
        <path d="M8 15h4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "HDFC Bank",
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M3 3h8v3H6v5H3V3zm10 0h8v8h-3V6h-5V3zM3 13h3v5h5v3H3v-8zm15 0h3v8h-8v-3h5v-5zM9.5 9.5h5v5h-5v-5z" />
      </svg>
    ),
  },
  {
    name: "ICICI Bank",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
        <path d="M12 3l8 4v5c0 4.8-3.4 8.7-8 9.9-4.6-1.2-8-5.1-8-9.9V7l8-4z" />
        <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "EPFO ECR",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M9 9h6M9 12h5M10 12c2.2 0 3.5 1.1 3.5 2.5S12.2 17 10 17l3.5 2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "eSSL",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
        <path d="M12 11a2 2 0 0 1 2 2c0 2.5-.5 4.5-1.5 6" />
        <path d="M8.5 13a3.5 3.5 0 0 1 7 0c0 3-1 5.5-2.5 7.5" />
        <path d="M5.5 12a6.5 6.5 0 0 1 13 0c0 3.5-1.2 6.5-3 8.5" />
      </svg>
    ),
  },
  {
    name: "Hikvision",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v5M12 16v5M3 12h5M16 12h5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "ZKTeco",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="3" width="16" height="18" rx="3" />
        <path d="M8 8h8l-8 8h8" />
      </svg>
    ),
  },
];

type RoleKey = "cfo" | "hr" | "it" | "employee";

const ROLE_SOLUTIONS: Record<
  RoleKey,
  { label: string; headline: string; summary: string; metrics: { label: string; value: string }[]; ctaTo: string; ctaLabel: string }
> = {
  cfo: {
    label: "Founders & CFOs",
    headline: "Predictable flat-bracket costs with zero per-seat growth penalties.",
    summary: "Lock in ₹1,299–₹5,999/mo across your entire headcount bracket, export CA-ready Form 24Q & cost-center ledgers, and pay salaries from any Indian corporate bank.",
    metrics: [
      { label: "Cost Model", value: "Flat Brackets (₹0/extra seat)" },
      { label: "Bank Payouts", value: "HDFC · ICICI · SBI · Axis NEFT" },
      { label: "Tax Audit", value: "Form 24Q + Variance Registers" },
    ],
    ctaTo: "/pricing",
    ctaLabel: "Calculate Your Savings",
  },
  hr: {
    label: "HR & Payroll Teams",
    headline: "Close monthly payroll in 5 minutes—plus ATS, Appraisals & Assets.",
    summary: "Automate EPF ECR (#~#), ESIC, 28+ state PT slabs, loans, saturation deductions, recruitment pipelines, OKR appraisals, and Full & Final exit settlements.",
    metrics: [
      { label: "Payroll Close", value: "5-Min Run + Bulk Payslips" },
      { label: "Lifecycle", value: "ATS Hiring to F&F Exit" },
      { label: "Migration", value: "48h Excel / Keka Import" },
    ],
    ctaTo: "/payroll",
    ctaLabel: "Explore Payroll Engine",
  },
  it: {
    label: "IT & Branch Ops",
    headline: "Connect any biometric device in minutes with BLR1 data residency.",
    summary: "Zero hardware lock-in across eSSL, Hikvision, ZKTeco, Matrix, and Realtime terminals via Cloud ADMS Push, LAN, or REST API—backed by AES-256 & RBAC.",
    metrics: [
      { label: "Hardware", value: "eSSL · Hikvision · ZKTeco · API" },
      { label: "Hosting", value: "Bengaluru (BLR1) India Cloud" },
      { label: "Access", value: "Granular RBAC + Asset Ledger" },
    ],
    ctaTo: "/attendance",
    ctaLabel: "See Biometric Support",
  },
  employee: {
    label: "Employees",
    headline: "Self-service payslips, Form 16, leaves & attendance in one portal.",
    summary: "Staff download monthly payslips and Form 16 PDFs, submit New/Old Regime tax declarations, clock in via GPS/Wi-Fi, and track leave balances without pinging HR.",
    metrics: [
      { label: "Documents", value: "Instant Payslips & Form 16" },
      { label: "Check-In", value: "GPS Geofence & Wi-Fi Lock" },
      { label: "Requests", value: "Leave, Regularize & Tickets" },
    ],
    ctaTo: "/core-hr",
    ctaLabel: "View ESS Portal",
  },
};

export function HomePage() {
  const { showToast } = useToast();
  const [clockedIn, setClockedIn] = useState(false);
  const [isNewRegime, setIsNewRegime] = useState(true);
  const [auditing, setAuditing] = useState(false);
  const [auditStatus, setAuditStatus] = useState("Auto-computed in 4.2s");
  const [activeRole, setActiveRole] = useState<RoleKey>("cfo");
  const [ctaEmail, setCtaEmail] = useState("");
  const [ctaError, setCtaError] = useState(false);
  const [confirmedEmail, setConfirmedEmail] = useState("");

  const handleClockToggle = () => {
    const next = !clockedIn;
    setClockedIn(next);
    showToast(next ? "GPS Selfie Check-in recorded at HQ Geofence" : "Shift clocked out");
  };

  const handleRegimeToggle = (checked: boolean) => {
    setIsNewRegime(checked);
    showToast(
      checked
        ? "Switched to New Tax Regime (FY 2026–27 slabs)"
        : "Switched to Old Tax Regime (80C/HRA deductions)"
    );
  };

  const handleRunAudit = () => {
    setAuditing(true);
    setAuditStatus("Validating 142 PAN / UAN / ESIC records…");
    window.setTimeout(() => {
      setAuditing(false);
      setAuditStatus("All 142 records verified in 0.8s");
      showToast("Audit complete: 0 anomalies across EPF, ESIC, PT & TDS");
    }, 650);
  };

  const handleCtaSubmit = (e: FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ctaEmail.trim());
    if (!valid) {
      setCtaError(true);
      return;
    }
    setCtaError(false);
    setConfirmedEmail(ctaEmail.trim());
    setCtaEmail("");
    showToast("14-day free trial link sent!");
  };

  const CheckSvg = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );

  return (
    <Layout>
      {/* 2. MAC-Inspired Split Hero + 3-Card Bento Cluster */}
      <section className="hero-editorial">
        <div className="container hero-command-grid">
          <div>
            <div className="editorial-kicker">
              <IndiaFlag />
              <span>01 / India-First Payroll &amp; HR &bull; Auto-Updated Govt. Rules</span>
            </div>

            <h1 className="hero-editorial-title mac-hero-title">
              Run Indian payroll and attendance in five minutes.
            </h1>
            <p className="hero-editorial-sub">
              Calculate EPF, ESIC, state Professional Tax, and TDS automatically, sync any biometric or GPS attendance, and export NEFT bank payout sheets—at a flat monthly price.
            </p>

            <div className="hero-ctas">
              <Link to="/signup" className="btn btn-primary btn-lg hero-pill-primary">
                <span>Start 14-Day Free Trial</span>
                <ChevronCircle />
              </Link>
              <Link
                to="/demo"
                style={{ fontWeight: 600, color: "#010205", textDecoration: "underline", textUnderlineOffset: "4px" }}
              >
                Book a 15-Min Demo
              </Link>
            </div>

            <div className="hero-trust-strip" aria-label="Security and compliance highlights">
              <span className="hero-trust-item">Hosted in Bengaluru (BLR1)</span>
              <span>&bull;</span>
              <span className="hero-trust-item">ISO 27001 &amp; SOC 2 Aligned</span>
              <span>&bull;</span>
              <span className="hero-trust-item">AES-256 Encrypted</span>
            </div>
          </div>

          <div className="shanix-bento-grid" aria-label="Flokwise Platform Highlights">
            <div className="mac-bento-photo-wrap">
              <div className="shanix-bento-card mac-bento-photo">
                <video
                  className="shanix-bento-video hero-bg-video"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                >
                  <source src="/Assets/Logos/payroll.mp4" type="video/mp4" />
                </video>
                <span className="shanix-bento-badge">Live Payroll Engine</span>
              </div>
              <div className="mac-bento-trend-badge" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                  <polyline points="17 6 23 6 23 12" />
                </svg>
              </div>
            </div>

            <div className="shanix-bento-card mac-bento-stat">
              <div>
                <div className="shanix-bento-num" style={{ fontSize: "3.25rem", fontWeight: 700, marginBlockEnd: "0.55rem" }}>
                  5 Min
                </div>
                <p style={{ fontSize: "0.86rem", color: "var(--slate-500)", lineHeight: 1.5 }}>
                  Run monthly payroll, EPF ECR &amp; NEFT payout sheets for 142+ employees.
                </p>
              </div>
              <div className="shanix-progress-track">
                <div className="shanix-progress-fill" />
              </div>
            </div>

            <div className="mac-bento-chart-card">
              <div style={{ maxWidth: "15rem" }}>
                <div className="mac-chart-eyebrow">Auto-Updated Indian Govt. Rules</div>
                <h2 style={{ color: "#FFFFFF", fontSize: "1.3rem", fontWeight: 600, lineHeight: 1.25 }}>
                  100% EPF, ESIC, PT &amp; TDS compliant
                </h2>
              </div>
              <div className="mac-chart-bars" aria-hidden="true">
                <div className="mac-chart-bar" style={{ height: "48%", background: "#7DD3FC" }} />
                <div className="mac-chart-bar" style={{ height: "74%", background: "#0284C7" }} />
                <div className="mac-chart-bar" style={{ height: "100%", background: "#4F46E5" }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Architectural Hairline Grid */}
      <section className="section" id="features" tabIndex={-1}>
        <div className="container">
          <div style={{ maxWidth: "44rem", marginBlockEnd: "2.5rem" }}>
            <div className="editorial-kicker">02 / Complete HRMS &amp; Payroll Suite</div>
            <h2 className="section-title">Everything from hiring to payslips, built for Indian teams</h2>
            <p className="section-subtitle">
              Full-lifecycle HR, Recruitment (ATS), Appraisals, Biometric Attendance, Asset Tracking, and 100% compliant Indian Payroll—with zero per-module upsells.
            </p>
          </div>

          <div className="hairline-grid">
            <article className="hairline-cell">
              <div className="cell-icon cell-icon-indigo" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
              </div>
              <h3>Full Payroll, Loans &amp; Saturation Deductions</h3>
              <p>Set CTC structures, Allowances, Commissions, Loans, Saturation Deductions, Overtime, EPF ECR, ESIC, State PT, and Form 16s.</p>
              <div className="cell-footer cell-footer-split">
                <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                  <span className="cell-tag">EPF / ESIC / PT</span>
                  <span className="cell-tag">NEFT</span>
                </div>
                <Link to="/payroll" style={{ fontSize: "0.82rem", fontWeight: 700, color: "#0369A1" }}>
                  Details &rarr;
                </Link>
              </div>
            </article>

            <article className="hairline-cell" id="attendance-module" tabIndex={-1}>
              <div className="cell-icon cell-icon-emerald" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <polyline points="12 7 12 12 15.5 14" />
                </svg>
              </div>
              <h3>Compatible with Any Biometric Device</h3>
              <p>Sync eSSL, Hikvision, ZKTeco, Matrix, Realtime, or any biometric terminal via Cloud ADMS Push, LAN, or API—plus GPS &amp; Leave.</p>
              <div className="cell-footer cell-footer-split">
                <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--slate-800)" }}>
                  {clockedIn ? "Clocked In • 09:31 AM" : "Shift: 09:30 AM • Ready"}
                </span>
                <button
                  type="button"
                  className={`micro-btn ${clockedIn ? "micro-reject" : "micro-approve"}`}
                  onClick={handleClockToggle}
                >
                  {clockedIn ? "Clock Out" : "Clock In"}
                </button>
              </div>
            </article>

            <article className="hairline-cell">
              <div className="cell-icon cell-icon-sky" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="8.5" cy="7" r="4" />
                  <polyline points="17 11 19 13 23 9" />
                </svg>
              </div>
              <h3>Recruitment (ATS) &amp; Career Page</h3>
              <p>Publish jobs, capture custom screening answers, schedule interviews, track employee referrals, and convert hires into onboarding in one click.</p>
              <div className="cell-footer cell-footer-split">
                <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                  <span className="cell-tag">ATS Pipeline</span>
                  <span className="cell-tag">Referrals</span>
                </div>
                <Link to="/core-hr" style={{ fontSize: "0.82rem", fontWeight: 700, color: "#0369A1" }}>
                  Explore &rarr;
                </Link>
              </div>
            </article>

            <article className="hairline-cell">
              <div className="cell-icon cell-icon-indigo" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              </div>
              <h3>KPIs, Appraisals, OKRs &amp; Training</h3>
              <p>Run periodic performance appraisals, track team OKR goals, manage training cohorts, and recognize top performers with awards.</p>
              <div className="cell-footer cell-footer-split">
                <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                  <span className="cell-tag">Goal Tracking</span>
                  <span className="cell-tag">Awards</span>
                </div>
                <Link to="/core-hr" style={{ fontSize: "0.82rem", fontWeight: 700, color: "#0369A1" }}>
                  Explore &rarr;
                </Link>
              </div>
            </article>

            <article className="hairline-cell">
              <div className="cell-icon cell-icon-emerald" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </div>
              <h3>Assets, Policies, Messenger &amp; Tickets</h3>
              <p>Track company laptops &amp; contracts, publish policy acknowledgments, schedule Zoom meetings, and resolve HR helpdesk tickets.</p>
              <div className="cell-footer cell-footer-split">
                <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                  <span className="cell-tag">Assets</span>
                  <span className="cell-tag">ESS Portal</span>
                </div>
                <Link to="/core-hr" style={{ fontSize: "0.82rem", fontWeight: 700, color: "#0369A1" }}>
                  Explore &rarr;
                </Link>
              </div>
            </article>

            <article className="hairline-cell">
              <div className="cell-icon cell-icon-sky" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <h3>HR Admin, Transfers &amp; F&amp;F Exit</h3>
              <p>Manage promotions, branch transfers, travel trips, warnings, resignations, terminations, and automated Full &amp; Final settlements.</p>
              <div className="cell-footer cell-footer-split">
                <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                  <span className="cell-tag">Gratuity</span>
                  <span className="cell-tag">F&amp;F Exit</span>
                </div>
                <Link to="/attendance" style={{ fontSize: "0.82rem", fontWeight: 700, color: "#0369A1" }}>
                  Attendance &rarr;
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3b. Dark Obsidian Automation Spotlight */}
      <section className="dark-spotlight" aria-labelledby="spotlight-heading">
        <div className="container spotlight-grid">
          <div>
            <span className="spotlight-badge">Automated Compliance Engine</span>
            <h2 className="spotlight-title" id="spotlight-heading">
              Spend less time on spreadsheets. More time growing.
            </h2>
            <p className="spotlight-desc">
              Flokwise automatically ingests attendance logs, validates PAN/UAN/ESIC rules, flags anomalies before payout, and outputs 100% compliant payslips and NEFT files.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
              <Link to="/payroll" className="btn btn-primary btn-lg btn-pill-cta">
                <span>Explore Payroll Engine</span>
                <ChevronCircle />
              </Link>
              <Link to="/core-hr" className="btn btn-secondary btn-lg btn-pill-cta">
                <span>Explore Core HR &amp; ATS</span>
                <ChevronCircle />
              </Link>
            </div>
          </div>

          <div className="spotlight-visual">
            <div className="spotlight-pipeline" aria-label="Interactive Automated Indian Payroll & Statutory Pipeline">
              <div className="pipeline-head">
                <div className="pipeline-status">
                  <span className="pipeline-dot" aria-hidden="true" />
                  <strong>Flokwise Statutory Engine</strong>
                </div>
                <div className="pipeline-controls">
                  <label className="pipeline-switch-label" htmlFor="spotlight-regime-switch">
                    <span>{isNewRegime ? "New Regime" : "Old Regime"}</span>
                    <input
                      type="checkbox"
                      id="spotlight-regime-switch"
                      checked={isNewRegime}
                      onChange={(e) => handleRegimeToggle(e.target.checked)}
                      aria-label="Toggle New vs Old Tax Regime"
                    />
                  </label>
                  <span className="pipeline-version">FY 2026–27 Rules</span>
                </div>
              </div>

              <div className="pipeline-inputs">
                <div className="pipeline-node">
                  <span className="pipeline-node-label">Attendance &amp; Biometric</span>
                  <strong className="pipeline-node-val">142 / 142 Synced</strong>
                  <span className="pipeline-node-sub">GPS + ZKTeco / eSSL</span>
                </div>
                <div className="pipeline-node">
                  <span className="pipeline-node-label">PAN / UAN / ESIC</span>
                  <strong className="pipeline-node-val">0 Anomalies</strong>
                  <span className="pipeline-node-sub">KYC &amp; Ceiling Validated</span>
                </div>
              </div>

              <div className="pipeline-divider">
                <span>{auditStatus}</span>
              </div>

              <div className="pipeline-rows">
                <div className="pipeline-row">
                  <span>EPF Electronic Challan (ECR)</span>
                  <div className="pipeline-row-right">
                    <strong>₹1,44,000</strong>
                    <span className="pipeline-pill pipeline-pill-green">Ready</span>
                  </div>
                </div>
                <div className="pipeline-row">
                  <span>ESIC Monthly Return</span>
                  <div className="pipeline-row-right">
                    <strong>₹18,450</strong>
                    <span className="pipeline-pill pipeline-pill-green">Ready</span>
                  </div>
                </div>
                <div className="pipeline-row">
                  <span>State PT (KA, MH, TS, TN)</span>
                  <div className="pipeline-row-right">
                    <strong>₹28,400</strong>
                    <span className="pipeline-pill pipeline-pill-blue">Auto-Slab</span>
                  </div>
                </div>
                <div className="pipeline-row">
                  <span>{isNewRegime ? "New Regime TDS (Sec 192)" : "Old Regime TDS (Sec 192)"}</span>
                  <div className="pipeline-row-right">
                    <strong>{isNewRegime ? "₹2,16,800" : "₹2,64,200"}</strong>
                    <span className="pipeline-pill pipeline-pill-indigo">Form 24Q</span>
                  </div>
                </div>
              </div>

              <div className="pipeline-footer">
                <div>
                  <span className="pipeline-file">NEFT_Payout_Nov26.csv</span>
                  <span className="pipeline-banks">HDFC &bull; ICICI &bull; SBI &bull; Axis</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                  <button type="button" className="pipeline-run-btn" disabled={auditing} onClick={handleRunAudit}>
                    {auditing ? "Auditing…" : "Run Audit Check"}
                  </button>
                  <span className="pipeline-verified">
                    <CheckSvg />
                    {isNewRegime ? " ₹18,42,500 Verified" : " ₹17,95,100 Verified"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3c. Monochrome Tech, Compliance & Integration Logo Strip */}
      <section className="stack-marquee-section" aria-label="Technology, banking, and statutory compliance integrations">
        <div className="container" style={{ marginBottom: "1rem", textAlign: "center" }}>
          <span style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#64748B" }}>
            Powered by Modern Cloud, Indian Banking &amp; Statutory Infrastructure
          </span>
        </div>
        <div className="stack-marquee-wrap">
          <div className="stack-marquee-track">
            {[...STACK_LOGOS, ...STACK_LOGOS].map((logo, idx) => (
              <div key={`${logo.name}-${idx}`} className="stack-logo-item">
                {logo.icon}
                <span>{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3d. Role-Based Solutions Switcher (CFO / HR / IT / Employees) */}
      <section className="section-sm" style={{ background: "#FFFFFF", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1.25rem", marginBottom: "1.5rem" }}>
            <div>
              <div className="editorial-kicker">03 / Built for Every Team</div>
              <h2 className="section-title" style={{ marginBottom: 0 }}>One platform, tailored to every role</h2>
            </div>
            <div className="compare-tabs" role="tablist" aria-label="Solutions by role" style={{ marginBottom: 0 }}>
              {(Object.keys(ROLE_SOLUTIONS) as RoleKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={activeRole === key}
                  className={`compare-tab${activeRole === key ? " active" : ""}`}
                  onClick={() => setActiveRole(key)}
                >
                  {ROLE_SOLUTIONS[key].label}
                </button>
              ))}
            </div>
          </div>

          <div className="suite-preview-banner" style={{ marginBottom: 0 }}>
            <div>
              <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "#7DD3FC", letterSpacing: "0.07em", textTransform: "uppercase" }}>
                {ROLE_SOLUTIONS[activeRole].label}
              </span>
              <h3 style={{ color: "#FFFFFF", fontSize: "clamp(1.35rem, 2.2vw, 1.85rem)", margin: "0.4rem 0 0.6rem", lineHeight: 1.18 }}>
                {ROLE_SOLUTIONS[activeRole].headline}
              </h3>
              <p style={{ color: "rgba(255,255,255,0.74)", fontSize: "0.92rem", lineHeight: 1.55, marginBottom: "1.25rem" }}>
                {ROLE_SOLUTIONS[activeRole].summary}
              </p>
              <Link to={ROLE_SOLUTIONS[activeRole].ctaTo} className="console-pill-btn active" style={{ display: "inline-flex", padding: "0.55rem 1.1rem", textDecoration: "none" }}>
                {ROLE_SOLUTIONS[activeRole].ctaLabel} &rarr;
              </Link>
            </div>

            <div className="kanban-mini-grid">
              {ROLE_SOLUTIONS[activeRole].metrics.map((m) => (
                <div key={m.label} className="kanban-mini-col">
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#7DD3FC", marginBottom: "0.35rem" }}>{m.label}</div>
                  <div style={{ fontSize: "0.88rem", fontWeight: 600, color: "#FFFFFF", lineHeight: 1.4 }}>{m.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Detailed Competitor Comparison Matrix */}
      <section className="section compare-section" id="compare" tabIndex={-1}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Side-by-Side Comparison</span>
            <h2 className="section-title">Why Growing Teams Switch to Flokwise</h2>
            <p className="section-subtitle">
              Stop overpaying for bloated enterprise seats or risking compliance penalties on manual spreadsheets.
            </p>
          </div>

          <div className="table-scroll">
            <table className="compare-table">
              <caption className="visually-hidden">Comparison of Flokwise vs Legacy HR Tools and Manual Excel</caption>
              <thead>
                <tr>
                  <th scope="col">Capability</th>
                  <th scope="col" className="col-flokwise">
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                      <img src="/Assets/Logos/Favicon.svg" alt="" width="22" height="22" style={{ borderRadius: "4px", background: "#fff", padding: "2px" }} />
                      Flokwise
                    </span>
                  </th>
                  <th scope="col">Legacy HR Tools (Keka / greytHR)</th>
                  <th scope="col">Manual Excel</th>
                </tr>
              </thead>
              <tbody>
                <tr className="compare-cat-row"><th colSpan={4} scope="colgroup">Pricing &amp; Total Cost of Ownership</th></tr>
                <tr><th scope="row">Pricing Model</th><td className="col-flokwise"><span className="cell-good"><CheckSvg /> Transparent Flat Tiers (₹1,299–₹5,999/mo)</span></td><td>Base Fee + Per-Employee Seat Charges</td><td>Hidden CA / Rework Costs</td></tr>
                <tr><th scope="row">50-Employee Annual Cost</th><td className="col-flokwise"><span className="cell-good"><CheckSvg /> ₹28,788/yr (Annual Growth)</span></td><td>₹78,000 – ₹1,20,000/yr</td><td>Unpredictable Penalties</td></tr>
                <tr><th scope="row">150-Employee Annual Cost</th><td className="col-flokwise"><span className="cell-good"><CheckSvg /> ₹57,588/yr (Annual Scale 101–500)</span></td><td>₹1,80,000 – ₹2,60,000+/yr</td><td>High Error Risk</td></tr>

                <tr className="compare-cat-row"><th colSpan={4} scope="colgroup">Indian Statutory Compliance &amp; Govt. Updates</th></tr>
                <tr><th scope="row">EPF ECR, ESIC &amp; LWF Challans</th><td className="col-flokwise"><span className="cell-good"><CheckSvg /> 1-Click Auto-Generated Files</span></td><td>Included on Higher Plans</td><td>Manual Portal Entry</td></tr>
                <tr><th scope="row">Multi-State PT &amp; Union Budget TDS</th><td className="col-flokwise"><span className="cell-good"><CheckSvg /> All States + Old/New Regime + Form 24Q</span></td><td>Partial / Paid Add-ons</td><td>Formula Breakage Risk</td></tr>
                <tr><th scope="row">Contractor TDS (Sec 194J / 194C)</th><td className="col-flokwise"><span className="cell-good"><CheckSvg /> Unified Salaried + Consultant Runs</span></td><td>Separate Module Fee</td><td>Separate Tracking</td></tr>
                <tr><th scope="row">Indian Govt. &amp; Circular Updates</th><td className="col-flokwise"><span className="cell-good"><CheckSvg /> Continuous Auto-Updates</span></td><td>Delayed / Manual</td><td>Manual Research</td></tr>

                <tr className="compare-cat-row"><th colSpan={4} scope="colgroup">Banking, Attendance &amp; Security</th></tr>
                <tr><th scope="row">Corporate Bank NEFT / RTGS</th><td className="col-flokwise"><span className="cell-good"><CheckSvg /> Any Indian Bank (Zero Lock-In)</span></td><td>Partner Bank Push</td><td>Manual CSV Formatting</td></tr>
                <tr><th scope="row">Biometric &amp; GPS Attendance Sync</th><td className="col-flokwise"><span className="cell-good"><CheckSvg /> Any Biometric Brand + GPS Selfie</span></td><td>Paid Attendance Add-on</td><td>Manual Muster Roll</td></tr>
                <tr><th scope="row">1-Click Exit &amp; F&amp;F Settlement</th><td className="col-flokwise"><span className="cell-good"><CheckSvg /> Gratuity, Leave Encashment &amp; Notice</span></td><td>Higher Tiers Only</td><td>Error-Prone Spreadsheets</td></tr>
                <tr><th scope="row">Indian Data Residency &amp; DPDP</th><td className="col-flokwise"><span className="cell-good"><CheckSvg /> Bengaluru (BLR1) • AES-256 • DPDP Aligned</span></td><td>Varies by Plan</td><td>Unencrypted Local Files</td></tr>
                <tr><th scope="row">Setup &amp; Historical YTD Migration</th><td className="col-flokwise"><span className="cell-good"><CheckSvg /> 15 Mins + Free 48-Hour Excel Migration</span></td><td>2–4 Weeks + Paid Setup</td><td>N/A</td></tr>
              </tbody>
            </table>
          </div>
          <div style={{ textAlign: "center", marginBlockStart: "1.75rem" }}>
            <Link to="/compare" className="mac-outline-pill">
              Explore Full Matrix vs. Keka, greytHR &amp; Zoho &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Interactive ROI Calculator & Pricing */}
      <PricingRoiSection />

      {/* 6. 4-Step Migration Promise */}
      <section className="section migration-section" id="migration" tabIndex={-1}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">48-Hour Migration Promise</span>
            <h2 className="section-title">Switch Without Missing a Single Pay Cycle</h2>
            <p className="section-subtitle">
              Our onboarding engineers handle your historical YTD salary, PF, and leave balances at zero extra cost.
            </p>
          </div>

          <div className="steps-grid">
            <article className="step-card"><span className="step-number">01</span><h3 className="step-title">Upload Excel/CSV Sheet</h3><p className="step-desc">Drop your existing employee roster and salary register—no messy reformatting needed.</p></article>
            <article className="step-card"><span className="step-number">02</span><h3 className="step-title">Select State PT &amp; PF/ESI Rules</h3><p className="step-desc">Pick your office states and Flokwise pre-configures statutory slabs, LWF, and TDS rules.</p></article>
            <article className="step-card"><span className="step-number">03</span><h3 className="step-title">Run Parallel Test Payroll</h3><p className="step-desc">Verify every rupee against last month&apos;s payout with a 1-click parallel dry run.</p></article>
            <article className="step-card"><span className="step-number" style={{ background: "var(--emerald-600)" }}>04</span><h3 className="step-title">Go Live in 48 Hours</h3><p className="step-desc">Invite your team to self-service and disburse salaries from your existing bank account.</p></article>
          </div>
        </div>
      </section>

      {/* 7. MAC White Rounded FAQ Panel */}
      <section className="section" id="faq" tabIndex={-1}>
        <div className="container">
          <div className="mac-faq-panel">
            <div className="mac-faq-grid">
              <div>
                <span className="eyebrow">Common Questions</span>
                <h2 className="section-title" id="faq-heading" style={{ marginBlockEnd: "0.85rem" }}>
                  Indian Payroll &amp; HR FAQs
                </h2>
                <p style={{ color: "var(--slate-500)", marginBlockEnd: "1.5rem", maxWidth: "26rem" }}>
                  Everything finance and HR teams ask before migrating from Excel, Keka, or greytHR.
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", flexWrap: "wrap" }}>
                  <Link to="/docs" className="mac-outline-pill">More Questions</Link>
                  <Link to="/contact" style={{ fontWeight: 600, color: "#010205", textDecoration: "underline", textUnderlineOffset: "4px" }}>
                    Contact Us
                  </Link>
                </div>
              </div>

              <div className="faq-list" style={{ maxWidth: "none", margin: 0 }}>
                <details className="faq-item" open>
                  <summary>How is our payroll and employee data encrypted and secured?</summary>
                  <div className="faq-answer">All salary, PAN, Aadhaar, and bank details are encrypted in transit (TLS 1.3) and at rest (AES-256) on ISO 27001 ready cloud infrastructure. Granular role-based access control ensures only authorized finance and HR admins can view compensation data.</div>
                </details>
                <details className="faq-item">
                  <summary>Can we migrate mid-financial year without losing YTD TDS and PF records?</summary>
                  <div className="faq-answer">Yes! Our free 48-hour migration team imports your year-to-date (YTD) earnings, tax deductions, PF contributions, and leave balances so your Form 16 and annual compliance filings stay 100% accurate.</div>
                </details>
                <details className="faq-item">
                  <summary>Does Flokwise work with our existing HDFC, ICICI, SBI, or Axis current account?</summary>
                  <div className="faq-answer">Yes, there is zero bank lock-in. Flokwise generates ready-to-upload NEFT/RTGS/IMPS bulk payout files formatted for all major Indian corporate banks.</div>
                </details>
                <details className="faq-item">
                  <summary>Can we sync our existing biometric attendance machines?</summary>
                  <div className="faq-answer">Yes. Flokwise works with <strong>any biometric device</strong> (eSSL, Realtime, ZKTeco, Hikvision, Matrix, or any brand) via Cloud Push, local LAN sync, or API—alongside web clock-in and GPS selfie attendance.</div>
                </details>
                <details className="faq-item">
                  <summary>Does Flokwise handle multi-state Professional Tax (PT) and LWF rules?</summary>
                  <div className="faq-answer">Yes. Whether your staff works across Karnataka, Maharashtra, Telangana, Tamil Nadu, Gujarat, or Delhi NCR, Flokwise automatically applies the exact state-specific PT slabs and LWF deductions based on branch location.</div>
                </details>
                <details className="faq-item">
                  <summary>What is your cancellation policy if we ever decide to switch?</summary>
                  <div className="faq-answer">You can cancel anytime from your billing dashboard with zero lock-in fees, and export your complete employee directory, payslip PDFs, and statutory registers in one click.</div>
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7b. MAC 3-Column Resources Strip */}
      <section className="section" style={{ paddingBlockStart: 0 }}>
        <div className="container">
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1.25rem", marginBlockEnd: "2rem" }}>
            <h2 className="section-title" style={{ maxWidth: "34rem" }}>Payroll Tools &amp; Guides Built for Indian Finance Teams</h2>
            <Link to="/docs" className="mac-outline-pill">See more</Link>
          </div>

          <div className="mac-resource-grid">
            <article className="mac-resource-card">
              <div>
                <div className="mac-resource-top"><span className="mac-dot" style={{ background: "#3BA0E6" }} /><span>Full HRMS Suite</span></div>
                <h3 style={{ fontSize: "1.35rem", marginBlock: "1rem 0.65rem" }}>Recruitment, Appraisals, Assets &amp; Exit</h3>
                <p style={{ fontSize: "0.9rem", color: "var(--slate-500)" }}>Manage job pipelines, KPIs, goal tracking, company assets, contracts, and F&amp;F settlements in one workspace.</p>
              </div>
              <Link to="/core-hr" className="mac-resource-arrow" aria-label="Explore Core HR &amp; ATS">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
              </Link>
            </article>

            <article className="mac-resource-card">
              <div>
                <div className="mac-resource-top"><span className="mac-dot" style={{ background: "#E8573A" }} /><span>5 min read</span></div>
                <h3 style={{ fontSize: "1.35rem", marginBlock: "1rem 0.65rem" }}>Flokwise vs. Keka, greytHR &amp; Zoho Payroll</h3>
                <p style={{ fontSize: "0.9rem", color: "var(--slate-500)" }}>See how flat-tier pricing saves ₹30,000+ annually without sacrificing EPF, ESIC, PT, or biometric sync.</p>
              </div>
              <Link to="/compare" className="mac-resource-arrow" aria-label="Read Comparison">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
              </Link>
            </article>

            <article className="mac-resource-card">
              <div>
                <div className="mac-resource-top"><span className="mac-dot" style={{ background: "#6B2BEA" }} /><span>Compliance guide</span></div>
                <h3 style={{ fontSize: "1.35rem", marginBlock: "1rem 0.65rem" }}>State-Wise PT, EPF ECR &amp; Form 16 Checklist</h3>
                <p style={{ fontSize: "0.9rem", color: "var(--slate-500)" }}>How Flokwise automatically updates your payroll rules whenever Indian Government circulars change.</p>
              </div>
              <Link to="/payroll" className="mac-resource-arrow" aria-label="Explore Payroll Compliance">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* 8. Dark Conversion Banner (Unified Pill CTA) */}
      <section className="section" style={{ paddingBlockStart: 0 }}>
        <div className="container">
          <div className="cta-banner">
            <h2>Ready to run stress-free Indian payroll?</h2>
            <p>Start your 14-day free trial with free 48-hour Excel migration—no credit card required.</p>

            <form className="cta-form" id="cta-email-form" noValidate onSubmit={handleCtaSubmit}>
              <label htmlFor="cta-work-email" className="visually-hidden">Work Email Address</label>
              <span id="cta-email-hint" className="cta-hint">Work email (e.g., founder@company.in) &bull; Setup in 5 minutes</span>
              <div className="cta-input-row">
                <input
                  type="email"
                  id="cta-work-email"
                  name="email"
                  className={`cta-input${ctaError ? " user-invalid-fallback" : ""}`}
                  placeholder="you@company.in"
                  value={ctaEmail}
                  onChange={(e) => {
                    setCtaEmail(e.target.value);
                    if (ctaError) setCtaError(false);
                  }}
                  required
                  autoComplete="email"
                />
                <button type="submit" className="btn btn-primary btn-lg btn-pill-cta">
                  <span>Start Free Trial</span>
                  <ChevronCircle />
                </button>
              </div>
              {ctaError && (
                <div className="error-msg" style={{ display: "block" }}>
                  Enter a valid work email address in the format you@company.in.
                </div>
              )}
              {confirmedEmail && (
                <div className="cta-success is-visible" role="status">
                  Welcome to Flokwise! Your 14-day free trial link has been sent to {confirmedEmail}.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
}
