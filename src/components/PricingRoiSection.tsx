import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronCircle } from "./ChevronCircle";

const formatINR = (num: number) => "₹" + Math.round(num).toLocaleString("en-IN");

export function PricingRoiSection({ showHeader = true }: { showHeader?: boolean }) {
  const [isAnnual, setIsAnnual] = useState(false);
  const [employees, setEmployees] = useState(50);

  const cycle = isAnnual ? "annual" : "monthly";
  const legacyMonthly = 2500 + employees * 110;

  let planName = "Starter";
  let flokMonthly = isAnnual ? 1039 : 1299;
  if (employees > 75) {
    planName = "Scale";
    flokMonthly = isAnnual ? 4799 : 5999;
  } else if (employees > 20) {
    planName = "Growth";
    flokMonthly = isAnnual ? 2399 : 2999;
  }

  const annualSavings = Math.max(12000, (legacyMonthly - flokMonthly) * 12);

  const CheckIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--emerald-600)" strokeWidth="2.5" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );

  return (
    <section className="section" id="pricing" tabIndex={-1}>
      <div className="container">
        {showHeader && (
          <div className="section-header">
            <span className="eyebrow">Transparent Flat Pricing</span>
            <h2 className="section-title">No Per-Seat Penalties as You Grow</h2>
            <p className="section-subtitle">
              All plans include 14-day free access, Indian statutory updates, and zero hidden setup fees.
            </p>
          </div>
        )}

        {/* Interactive ROI Savings Calculator */}
        <div className="roi-calculator" aria-label="Payroll Savings Calculator">
          <div>
            <div className="roi-slider-head">
              <label htmlFor="team-size-slider">Your Team Size</label>
              <output id="team-size-output" htmlFor="team-size-slider">
                {employees >= 1000 ? "1,000+ employees" : `${employees} employees`}
              </output>
            </div>
            <input
              id="team-size-slider"
              type="range"
              className="roi-slider"
              min={5}
              max={1000}
              step={5}
              value={employees}
              onChange={(e) => setEmployees(Number(e.target.value))}
            />
            <div className="roi-scale-marks">
              <span>5</span>
              <span>250</span>
              <span>500</span>
              <span>750</span>
              <span>1,000+</span>
            </div>
          </div>

          <div className="roi-output-box">
            <div className="roi-output-label">Estimated Annual Savings vs. Legacy HR</div>
            <div className="roi-output-value" id="roi-annual-savings">
              {formatINR(annualSavings)} / yr
            </div>
            <div className="roi-output-sub" id="roi-recommended-plan">
              Recommended: {planName} Plan ({formatINR(flokMonthly)}/mo)
            </div>
          </div>
        </div>

        {/* Monthly / Annual Billing Toggle */}
        <div className="billing-toggle-wrap">
          <div className="billing-toggle-bar">
            <label htmlFor="billing-switch" className={`billing-label${!isAnnual ? " is-active" : ""}`}>
              Monthly
            </label>
            <input
              id="billing-switch"
              type="checkbox"
              role="switch"
              className="switch-input"
              checked={isAnnual}
              onChange={(e) => setIsAnnual(e.target.checked)}
              aria-label="Toggle annual billing for 20% savings"
            />
            <label htmlFor="billing-switch" className={`billing-label${isAnnual ? " is-active" : ""}`}>
              Annual <span className="save-pill">Save 20%</span>
            </label>
          </div>
        </div>

        <div className="pricing-grid">
          <article className="pricing-card">
            <h3 className="plan-name">Starter</h3>
            <p className="plan-desc">For early-stage teams setting up structured HR &amp; attendance.</p>
            <div className="plan-price-row">
              <span className="plan-price">{formatINR(isAnnual ? 1039 : 1299)}</span>
              <span className="plan-period">/mo</span>
            </div>
            <p className="plan-billing-note">{isAnnual ? "Billed annually (Save 20%)" : "Billed monthly"}</p>
            <ul className="plan-features">
              <li><CheckIcon />Up to 20 employees</li>
              <li><CheckIcon />GPS &amp; Biometric Attendance</li>
              <li><CheckIcon />Basic Payslips &amp; Leave Tracking</li>
              <li><CheckIcon />Employee Self-Service Portal</li>
            </ul>
            <Link to={`/pages/auth/signup.html?plan=starter&billing=${cycle}`} className="btn btn-secondary">
              <span>Start Free Trial</span>
              <ChevronCircle small />
            </Link>
          </article>

          <article className="pricing-card popular">
            <span className="popular-badge">Most Popular</span>
            <h3 className="plan-name">Growth</h3>
            <p className="plan-desc">For growing Indian SMBs automating statutory payroll.</p>
            <div className="plan-price-row">
              <span className="plan-price">{formatINR(isAnnual ? 2399 : 2999)}</span>
              <span className="plan-period">/mo</span>
            </div>
            <p className="plan-billing-note">{isAnnual ? "Billed annually (Save 20%)" : "Billed monthly"}</p>
            <ul className="plan-features">
              <li><CheckIcon />Up to 75 employees</li>
              <li><CheckIcon />Automated PF / ESI / PT / TDS</li>
              <li><CheckIcon />NEFT Bank Exports &amp; Reimbursements</li>
              <li><CheckIcon />ATS Hiring &amp; Employee Self-Service</li>
            </ul>
            <Link to={`/pages/auth/signup.html?plan=growth&billing=${cycle}`} className="btn btn-primary">
              <span>Start Trial / Pay via Cashfree</span>
              <ChevronCircle small />
            </Link>
          </article>

          <article className="pricing-card">
            <h3 className="plan-name">Scale</h3>
            <p className="plan-desc">For multi-branch teams with custom compliance &amp; RBAC.</p>
            <div className="plan-price-row">
              <span className="plan-price">{formatINR(isAnnual ? 4799 : 5999)}</span>
              <span className="plan-period">/mo</span>
            </div>
            <p className="plan-billing-note">{isAnnual ? "Billed annually (Save 20%)" : "Billed monthly"}</p>
            <ul className="plan-features">
              <li><CheckIcon />Unlimited employees</li>
              <li><CheckIcon />Multi-Branch Payroll &amp; State PT</li>
              <li><CheckIcon />Custom RBAC Roles &amp; API/Biometric Sync</li>
              <li><CheckIcon />Dedicated Migration Manager</li>
            </ul>
            <Link to={`/pages/auth/signup.html?plan=scale&billing=${cycle}`} className="btn btn-secondary">
              <span>Subscribe / Book Migration</span>
              <ChevronCircle small />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
