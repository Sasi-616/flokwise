import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { IndiaFlag } from '../components/IndiaFlag';
import { ChevronCircle } from '../components/ChevronCircle';
import { useToast } from '../components/ToastContext';

type Category = 'all' | 'pricing' | 'statutory' | 'attendance' | 'security';

interface CompareRow {
  category: Exclude<Category, 'all'>;
  feature: string;
  flokwise: string;
  keka: string;
  greythr: string;
  zoho: string;
}

const COMPARE_ROWS: CompareRow[] = [
  { category: 'pricing', feature: 'Pricing Architecture (50 Staff)', flokwise: '₹1,299/mo flat (Save ~₹86k/yr)', keka: '₹6,999+ base + ₹100/seat', greythr: '₹3,495/mo + ₹60/seat', zoho: '₹3,750+/mo + per-seat' },
  { category: 'pricing', feature: 'Extra Seat Fee (Up to Tier Cap)', flokwise: '₹0 (Flat Bracket)', keka: '₹100–₹150 / user / mo', greythr: '₹60–₹90 / user / mo', zoho: '₹75 / user / mo' },
  { category: 'pricing', feature: 'Data Migration Fee (Excel / Legacy)', flokwise: '₹0 (48-Hr White-Glove)', keka: '₹25,000+ Onboarding Fee', greythr: 'Paid Implementation', zoho: 'Self-serve CSV only' },
  { category: 'pricing', feature: '14-Day Free Trial (No Card)', flokwise: 'Full Sandbox + Support', keka: 'Demo-gated', greythr: 'Limited 7-day trial', zoho: 'Free tier ≤10 staff' },
  { category: 'statutory', feature: 'Auto-Updated Indian Govt. Rules', flokwise: 'Included (Budget + State Slabs)', keka: 'Included', greythr: 'Included', zoho: 'Included' },
  { category: 'statutory', feature: 'One-Click EPF ECR (TRRN Ready)', flokwise: 'Included in Starter', keka: 'Included', greythr: 'Included', zoho: 'Included' },
  { category: 'statutory', feature: 'ESIC Return & Form 16 Part A/B', flokwise: 'Included in Starter', keka: 'Included', greythr: 'Included', zoho: 'Included' },
  { category: 'statutory', feature: '28+ State Professional Tax (PT)', flokwise: 'Auto-detected by Work State', keka: 'Included', greythr: 'Included', zoho: 'Included' },
  { category: 'statutory', feature: 'Old vs New Tax Regime Comparison', flokwise: 'Side-by-Side + Per-Employee Switch', keka: 'Included', greythr: 'Included', zoho: 'Basic toggle' },
  { category: 'statutory', feature: 'HDFC / ICICI / SBI / Axis Bank NEFT', flokwise: 'Native Bank-Ready Formats', keka: 'Bank integration add-on', greythr: 'CSV export', zoho: 'ICICI direct / CSV' },
  { category: 'attendance', feature: 'eSSL / ZKTeco / Hikvision Biometric', flokwise: 'Native Cloud Push (Included)', keka: 'Extra Per-Seat Charge', greythr: 'Extra Add-on Module', zoho: 'Third-party Connector' },
  { category: 'attendance', feature: 'GPS Geo-Fenced Mobile Punch', flokwise: 'Included (Selfie + Radius)', keka: 'Growth Plan Only', greythr: 'Paid Add-on', zoho: 'Zoho People Separate' },
  { category: 'attendance', feature: 'Custom Shift & Overtime Rules', flokwise: 'Included', keka: 'Included', greythr: 'Included', zoho: 'Requires Zoho People' },
  { category: 'attendance', feature: 'Employee Self-Service (ESS) Portal', flokwise: 'Included (Payslips + Tax Proofs)', keka: 'Included', greythr: 'Included', zoho: 'Included' },
  { category: 'security', feature: 'Primary Data Residency', flokwise: 'Bengaluru (BLR1), India', keka: 'India / Multi-region', greythr: 'India', zoho: 'India (Chennai/Mumbai)' },
  { category: 'security', feature: 'SOC 2 Type II & ISO 27001', flokwise: 'Verified & Audited', keka: 'Verified', greythr: 'Verified', zoho: 'Verified' },
  { category: 'security', feature: 'DPDP Act 2023 Consent & Audit Trail', flokwise: 'Built-in Immutable Logs', keka: 'Enterprise Tier', greythr: 'Enterprise Tier', zoho: 'Standard Logs' },
  { category: 'security', feature: 'Human Support SLA (India IST)', flokwise: '< 15 Min Priority IST', keka: 'Ticket Queue (24–48 hrs)', greythr: 'Email/Ticket SLA', zoho: 'Email SLA' },
];

export const ComparePage: React.FC = () => {
  const [filter, setFilter] = useState<Category>('all');
  const filteredRows = useMemo(
    () => (filter === 'all' ? COMPARE_ROWS : COMPARE_ROWS.filter((r) => r.category === filter)),
    [filter]
  );

  return (
    <Layout>
      <section className="section" style={{ paddingTop: '4.5rem', paddingBottom: '2.5rem' }}>
        <div className="container">
          <div style={{ maxWidth: '820px' }}>
            <span className="pill-badge" style={{ marginBottom: '1rem' }}>
              <IndiaFlag width={16} height={11} />
              FLOKWISE VS KEKA, GREYTHR &amp; ZOHO PAYROLL
            </span>
            <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', marginBottom: '1rem' }}>
              Stop paying per-employee tax on your own growth.
            </h1>
            <p className="text-lead" style={{ maxWidth: '680px' }}>
              Compare all 18 capabilities across pricing, statutory compliance, biometric attendance, and Indian data residency.
            </p>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="compare-tabs">
            {([
              { id: 'all', label: 'All 18 Features' },
              { id: 'pricing', label: 'Pricing & Migration' },
              { id: 'statutory', label: 'Statutory Compliance' },
              { id: 'attendance', label: 'Biometric & Attendance' },
              { id: 'security', label: 'Security & SLA' },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`compare-tab${filter === tab.id ? ' active' : ''}`}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="matrix-wrap">
            <table className="matrix-table">
              <thead>
                <tr>
                  <th>Capability / Module</th>
                  <th className="col-flokwise">Flokwise (Flat Tier)</th>
                  <th>Keka HR</th>
                  <th>greytHR</th>
                  <th>Zoho Payroll</th>
                </tr>
              </thead>
              <tbody>
                {filteredRows.map((row) => (
                  <tr key={row.feature}>
                    <td><strong>{row.feature}</strong></td>
                    <td className="col-flokwise"><strong>✓ {row.flokwise}</strong></td>
                    <td>{row.keka}</td>
                    <td>{row.greythr}</td>
                    <td>{row.zoho}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ marginTop: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem', background: '#010205', color: '#FFFFFF', padding: '2rem 2.25rem', borderRadius: '1.5rem' }}>
            <div>
              <h2 style={{ color: '#FFFFFF', fontSize: '1.6rem', marginBottom: '0.35rem' }}>Switch from Keka, greytHR, or Excel in 48 hours</h2>
              <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '0.95rem' }}>Zero migration fees. Full historical YTD payroll import included.</p>
            </div>
            <Link to="/pages/auth/signup.html?plan=growth&billing=annual" className="btn btn-dark-cta">
              Start 14-Day Free Trial
              <ChevronCircle />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export const CtcCalculatorPage: React.FC = () => {
  const [annualCtc, setAnnualCtc] = useState(1200000);
  const [statePt, setStatePt] = useState(200);
  const [epfCapped, setEpfCapped] = useState(true);

  const breakdown = useMemo(() => {
    const monthlyGross = Math.round(annualCtc / 12);
    const basicMonthly = Math.round(monthlyGross * 0.5);
    const employeeEpf = epfCapped ? Math.min(1800, Math.round(basicMonthly * 0.12)) : Math.round(basicMonthly * 0.12);
    const employerEpf = employeeEpf;

    // FY 2025-26 New Regime estimate (₹75,000 standard deduction)
    const taxable = Math.max(0, annualCtc - employerEpf * 12 - 75000);
    let annualTax = 0;
    if (taxable > 1200000) {
      if (taxable > 2400000) annualTax += (taxable - 2400000) * 0.30;
      if (taxable > 2000000) annualTax += (Math.min(taxable, 2400000) - 2000000) * 0.25;
      if (taxable > 1600000) annualTax += (Math.min(taxable, 2000000) - 1600000) * 0.20;
      if (taxable > 1200000) annualTax += (Math.min(taxable, 1600000) - 1200000) * 0.15;
      if (taxable > 800000) annualTax += (Math.min(taxable, 1200000) - 800000) * 0.10;
      if (taxable > 400000) annualTax += (Math.min(taxable, 800000) - 400000) * 0.05;
      annualTax = Math.round(annualTax * 1.04); // 4% cess
    }
    const monthlyTds = Math.round(annualTax / 12);
    const inHand = Math.max(0, monthlyGross - employeeEpf - statePt - monthlyTds);

    return { monthlyGross, basicMonthly, employeeEpf, monthlyTds, inHand };
  }, [annualCtc, statePt, epfCapped]);

  const fmt = (n: number) => '₹' + n.toLocaleString('en-IN');

  return (
    <Layout>
      <section className="section" style={{ paddingTop: '4.5rem' }}>
        <div className="container">
          <div style={{ maxWidth: '760px', marginBottom: '2.5rem' }}>
            <span className="pill-badge" style={{ marginBottom: '1rem' }}>
              <IndiaFlag width={16} height={11} />
              INDIA FY 2025–26 NEW TAX REGIME CALCULATOR
            </span>
            <h1 style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.4rem)', marginBottom: '0.85rem' }}>
              CTC to In-Hand Salary Calculator
            </h1>
            <p className="text-lead">
              Calculate monthly take-home pay with automatic EPF ceiling, state Professional Tax, and FY 2025–26 New Regime TDS slabs.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', alignItems: 'start' }}>
            <div className="card" style={{ padding: '2rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="ctc-input">Annual CTC (₹)</label>
                <input
                  id="ctc-input"
                  type="number"
                  className="form-control"
                  min={100000}
                  max={20000000}
                  step={25000}
                  value={annualCtc || ''}
                  onChange={(e) => setAnnualCtc(Math.max(0, Number(e.target.value) || 0))}
                  onBlur={() => setAnnualCtc((prev) => Math.max(100000, Math.min(20000000, prev || 100000)))}
                />
                <input
                  type="range"
                  min={300000}
                  max={6000000}
                  step={50000}
                  value={Math.min(6000000, annualCtc)}
                  onChange={(e) => setAnnualCtc(Number(e.target.value))}
                  style={{ width: '100%', marginTop: '0.85rem', accentColor: '#0284C7' }}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="pt-state">Work State (Professional Tax)</label>
                <select
                  id="pt-state"
                  className="form-control"
                  value={statePt}
                  onChange={(e) => setStatePt(Number(e.target.value))}
                >
                  <option value={200}>Karnataka / Maharashtra / Telangana (₹200/mo)</option>
                  <option value={208}>Tamil Nadu (₹208/mo avg)</option>
                  <option value={0}>Delhi NCR / Haryana / UP (₹0 PT)</option>
                </select>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'var(--bg-muted)', borderRadius: '0.85rem' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Cap EPF at ₹15,000 Statutory Wage</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Caps Employee &amp; Employer PF at ₹1,800/mo</div>
                </div>
                <input
                  type="checkbox"
                  checked={epfCapped}
                  onChange={(e) => setEpfCapped(e.target.checked)}
                  style={{ width: '18px', height: '18px', accentColor: '#0284C7' }}
                />
              </div>
            </div>

            <div style={{ background: '#010205', color: '#FFFFFF', borderRadius: '1.5rem', padding: '2rem' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#7DD3FC', letterSpacing: '0.06em' }}>ESTIMATED MONTHLY BREAKDOWN</span>
              <div style={{ fontSize: 'clamp(2.2rem, 4vw, 3rem)', fontWeight: 700, color: '#FFFFFF', marginTop: '0.5rem', marginBottom: '0.25rem' }}>
                {fmt(breakdown.inHand)} <span style={{ fontSize: '1rem', fontWeight: 500, color: 'rgba(255,255,255,0.65)' }}>/ mo in-hand</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.65)', marginBottom: '1.5rem' }}>
                Annualized Take-Home: {fmt(breakdown.inHand * 12)}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '1.25rem', fontSize: '0.92rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'rgba(255,255,255,0.72)' }}>Monthly Gross Salary</span>
                  <strong>{fmt(breakdown.monthlyGross)}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'rgba(255,255,255,0.72)' }}>Employee EPF Deduction</span>
                  <strong style={{ color: '#FCA5A5' }}>-{fmt(breakdown.employeeEpf)}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'rgba(255,255,255,0.72)' }}>State Professional Tax (PT)</span>
                  <strong style={{ color: '#FCA5A5' }}>-{fmt(statePt)}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'rgba(255,255,255,0.72)' }}>Estimated Monthly TDS (New Regime)</span>
                  <strong style={{ color: '#FCA5A5' }}>-{fmt(breakdown.monthlyTds)}</strong>
                </div>
              </div>

              <Link to="/pages/auth/signup.html" className="btn btn-dark-cta" style={{ width: '100%', marginTop: '1.75rem' }}>
                Automate This in Flokwise
                <ChevronCircle />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export const DocsPage: React.FC = () => (
  <Layout>
    <section className="section" style={{ paddingTop: '4.5rem' }}>
      <div className="container" style={{ maxWidth: '880px' }}>
        <span className="pill-badge" style={{ marginBottom: '1rem' }}>DOCUMENTATION &amp; COMPLIANCE GUIDES</span>
        <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginBottom: '1rem' }}>Flokwise Help Center</h1>
        <p className="text-lead" style={{ marginBottom: '2.5rem' }}>
          Step-by-step guides for EPF ECR generation, biometric device push setup, and 48-hour Excel migration.
        </p>

        <div className="faq-list">
          <details className="faq-item" open>
            <summary>1. How to generate and upload your monthly EPF ECR file</summary>
            <p>Once payroll is locked in Flokwise, navigate to Statutory &rarr; EPF ECR and click Download ECR (.txt). The file uses the exact EPFO #~# delimiter specification and is ready for direct upload to the Unified Shram Suvidha / EPFO Employer Portal.</p>
          </details>
          <details className="faq-item">
            <summary>2. Connecting eSSL, ZKTeco, or Hikvision biometric devices</summary>
            <p>Enter your Flokwise Cloud Push endpoint in your device ADMS / Cloud Server settings. Attendance punches stream into Flokwise within 30 seconds and map automatically to shift rules and late-mark policies.</p>
          </details>
          <details className="faq-item">
            <summary>3. State Professional Tax (PT) multi-branch setup</summary>
            <p>Assign each employee&apos;s primary work state in their profile. Flokwise automatically applies state-specific slabs (e.g., ₹200 in Karnataka/Maharashtra, ₹300 in February for Maharashtra, half-yearly slabs in Tamil Nadu).</p>
          </details>
          <details className="faq-item">
            <summary>4. Exporting HDFC, ICICI, SBI &amp; Axis NEFT payout sheets</summary>
            <p>After approving payroll, choose your corporate bank template under Bank Payouts to export a checksum-validated NEFT/IMPS batch upload file.</p>
          </details>
        </div>
      </div>
    </section>
  </Layout>
);

export const StatusPage: React.FC = () => (
  <Layout>
    <section className="section" style={{ paddingTop: '4.5rem' }}>
      <div className="container" style={{ maxWidth: '860px' }}>
        <span className="pill-badge" style={{ marginBottom: '1rem' }}>BLR1 CLOUD STATUS</span>
        <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginBottom: '1rem' }}>All Systems Operational</h1>
        <p className="text-lead" style={{ marginBottom: '2.5rem' }}>
          99.98% uptime over the last 90 days across our Bengaluru (BLR1) primary cluster.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[
            { name: 'Payroll Calculation & Payslip Engine', uptime: '100.00%' },
            { name: 'EPF / ESIC / TDS Compliance Rule Engine', uptime: '99.99%' },
            { name: 'Biometric ADMS Cloud Push Ingestion', uptime: '99.98%' },
            { name: 'Employee Self-Service (ESS) Web & Mobile', uptime: '99.99%' },
            { name: 'Cashfree Subscription & GST Invoicing', uptime: '100.00%' },
          ].map((svc) => (
            <div key={svc.name} className="card" style={{ padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontWeight: 700 }}>{svc.name}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 700, color: '#0284C7' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981' }} />
                Operational ({svc.uptime})
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export const ContactPage: React.FC = () => {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      showToast('Please fill in your name, work email, and message.');
      return;
    }
    setSent(true);
    showToast('Support ticket received! Our Bengaluru team will reply within 15 minutes (IST).');
  };

  return (
    <Layout>
      <section className="section" style={{ paddingTop: '4.5rem' }}>
        <div className="container" style={{ maxWidth: '720px' }}>
          <span className="pill-badge" style={{ marginBottom: '1rem' }}>BENGALURU SUPPORT &amp; SALES</span>
          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginBottom: '0.85rem' }}>Talk to an Indian Payroll Specialist</h1>
          <p className="text-lead" style={{ marginBottom: '2rem' }}>
            Questions on migrating from Keka, greytHR, or Excel? Reach our team at support@flokwise.com.
          </p>

          <form onSubmit={handleSubmit} className="card" style={{ padding: '2rem' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="contact-name">Your Name</label>
              <input id="contact-name" type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ananya Sharma" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="contact-email">Work Email</label>
              <input id="contact-email" type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ananya@company.in" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="contact-msg">How can we help?</label>
              <textarea id="contact-msg" rows={4} className="form-control" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us about your team size, states, or biometric devices..." />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.9rem' }}>
              {sent ? 'Message Sent ✓' : 'Send Message'}
            </button>
          </form>
        </div>
      </section>
    </Layout>
  );
};
