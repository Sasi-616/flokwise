import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronCircle } from "./ChevronCircle";
import { PRICING_MAP, PRICING_TIERS } from "../data/pricing";

const formatINR = (num: number) => "₹" + Math.round(num).toLocaleString("en-IN");

export function PricingRoiSection({ showHeader = true }: { showHeader?: boolean }) {
  const [isAnnual, setIsAnnual] = useState(false);
  const [employees, setEmployees] = useState(50);

  const cycle = isAnnual ? "annual" : "monthly";
  const legacyMonthly = 2500 + employees * 110;

  let recommendedTier = PRICING_MAP.starter;
  if (employees > 100) {
    recommendedTier = PRICING_MAP.scale;
  } else if (employees > 25) {
    recommendedTier = PRICING_MAP.growth;
  }

  const flokMonthly = isAnnual ? recommendedTier.annual : recommendedTier.monthly;
  const annualSavings = Math.max(12000, (legacyMonthly - flokMonthly) * 12);

  const CheckIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--emerald-700)" strokeWidth="2.5" aria-hidden="true">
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
                {employees >= 500 ? "500 employees" : `${employees} employees`}
              </output>
            </div>
            <input
              id="team-size-slider"
              type="range"
              className="roi-slider"
              min={5}
              max={500}
              step={5}
              value={employees}
              onChange={(e) => setEmployees(Number(e.target.value))}
            />
            <div className="roi-scale-marks">
              <span>5</span>
              <span>125</span>
              <span>250</span>
              <span>375</span>
              <span>500</span>
            </div>
          </div>

          <div className="roi-output-box">
            <div className="roi-output-label">Estimated Annual Savings vs. Legacy HR</div>
            <div className="roi-output-value" id="roi-annual-savings">
              {formatINR(annualSavings)} / yr
            </div>
            <div className="roi-output-sub" id="roi-recommended-plan">
              Recommended: {recommendedTier.name} ({recommendedTier.bracketLabel} &middot; {formatINR(flokMonthly)}/mo)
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
          {PRICING_TIERS.map((tier) => {
            const price = isAnnual ? tier.annual : tier.monthly;
            const isPopular = Boolean(tier.badge);
            return (
              <article key={tier.key} className={`pricing-card${isPopular ? " popular" : ""}`}>
                {tier.badge && <span className="popular-badge">{tier.badge}</span>}
                <h3 className="plan-name">{tier.name}</h3>
                <p className="plan-desc">{tier.description}</p>
                <div className="plan-price-row">
                  <span className="plan-price">{formatINR(price)}</span>
                  <span className="plan-period">/mo</span>
                </div>
                <p className="plan-billing-note">{isAnnual ? "Billed annually (Save 20%)" : "Billed monthly"}</p>
                <ul className="plan-features">
                  {tier.features.map((feat) => (
                    <li key={feat}>
                      <CheckIcon />
                      {feat}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/pages/auth/signup.html?plan=${tier.key}&billing=${cycle}`}
                  className={isPopular ? "btn btn-primary" : "btn btn-secondary"}
                >
                  <span>Start 14-Day Free Trial</span>
                  <ChevronCircle small />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
