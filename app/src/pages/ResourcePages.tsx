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
  { category: 'pricing', feature: 'Pricing Architecture (50 Staff)', flokwise: '₹5,399/mo annual (Growth, 50 included)', keka: '₹9,999+/mo (up to 100 staff)', greythr: '₹3,495/mo + ₹60/seat', zoho: '₹3,750+/mo + per-seat' },
  { category: 'pricing', feature: 'Each Extra Employee', flokwise: '₹60–₹120 / user / mo', keka: '₹90–₹150 / user / mo', greythr: '₹60–₹90 / user / mo', zoho: '₹75 / user / mo' },
  { category: 'pricing', feature: 'Data Migration Fee (Excel / Legacy)', flokwise: '₹0 on Annual Plans', keka: '₹25,000+ Onboarding Fee', greythr: 'Paid Implementation', zoho: 'Self-serve CSV only' },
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
  { category: 'security', feature: 'SOC 2 Type II & ISO 27001 Controls', flokwise: 'Aligned Architecture (BLR1)', keka: 'Verified', greythr: 'Verified', zoho: 'Verified' },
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
              See how Flokwise compares for Indian teams.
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

          <div className="mobile-scroll-hint" aria-hidden="true">Swipe table horizontally &rarr;</div>
          <div className="matrix-wrap">
            <table className="matrix-table">
              <thead>
                <tr>
                  <th>Capability / Module</th>
                  <th className="col-flokwise">Flokwise</th>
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
              <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '0.95rem' }}>Free migration on annual plans, with full historical YTD payroll import.</p>
            </div>
            <Link to="/signup?plan=growth&billing=annual" className="btn btn-dark-cta">
              Start 14-Day Free Trial
              <ChevronCircle />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

const DOC_GUIDES = [
  {
    cat: 'payroll',
    title: '1. Generating & uploading your monthly EPF ECR (#~#) file',
    body: 'Once payroll is locked in Flokwise, navigate to Statutory -> EPF ECR and click Download ECR (.txt). The file uses the exact EPFO #~# delimiter specification with ₹15,000 statutory wage-cap support and is ready for direct upload to the Unified Shram Suvidha / EPFO Employer Portal.',
  },
  {
    cat: 'payroll',
    title: '2. ESIC 0.75% + 3.25% calculation & ₹21,000 wage ceiling',
    body: 'Flokwise automatically checks each employee’s monthly gross salary against the ₹21,000 ESIC threshold (₹25,000 for differently-abled employees), applies 0.75% employee + 3.25% employer contributions, and generates monthly challan sheets.',
  },
  {
    cat: 'payroll',
    title: '3. Multi-branch State Professional Tax (PT) slabs',
    body: 'Assign each employee’s primary work state in their profile. Flokwise applies state-specific slabs automatically (₹200/mo in Karnataka & Telangana, ₹300 in February for Maharashtra, half-yearly slabs in Tamil Nadu, and ₹0 in Delhi NCR/Haryana).',
  },
  {
    cat: 'payroll',
    title: '4. Configuring Loans, Advances & Saturation Deductions',
    body: 'Issue employee loans or salary advances with fixed monthly EMI recovery, or configure Saturation Deductions (uniforms, asset deposits) that automatically stop once the target recovery amount reaches zero.',
  },
  {
    cat: 'payroll',
    title: '5. Exporting HDFC, ICICI, SBI & Axis NEFT bulk payout sheets',
    body: 'After approving payroll, choose your corporate bank template under Bank Payouts to export a checksum-validated NEFT/IMPS batch upload file—no forced current-account migration required.',
  },
  {
    cat: 'attendance',
    title: '6. Connecting eSSL, ZKTeco & Hikvision biometric devices via ADMS',
    body: 'Enter your Flokwise Cloud Push URL in your biometric device’s ADMS / Cloud Server settings. Attendance punches stream into Flokwise within 30 seconds and sync directly to shift grace periods, overtime, and LOP.',
  },
  {
    cat: 'core',
    title: '7. Running Recruitment (ATS) & 1-click hire-to-onboarding',
    body: 'Publish open roles to your branded career page, collect custom screening answers, schedule interviews, and convert accepted offers straight into active employee profiles with pre-filled salary & KYC checklists.',
  },
  {
    cat: 'migration',
    title: '8. 48-Hour White-Glove Migration from Excel, Keka, or greytHR',
    body: 'Export your employee master and YTD payroll register from Excel, Keka, or greytHR. Our Bengaluru onboarding team maps UAN/ESIC/PAN, previous TDS deducted, and historical payslips within 48 hours and runs a rupee-for-rupee dry run before go-live. This is free on annual plans; monthly plans import by CSV.',
  },
];

export const DocsPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<'all' | 'payroll' | 'attendance' | 'core' | 'migration'>('all');

  const visibleGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOC_GUIDES.filter((g) => {
      const catMatch = cat === 'all' || g.cat === cat;
      const textMatch = !q || g.title.toLowerCase().includes(q) || g.body.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [query, cat]);

  return (
    <Layout>
      <section className="section" style={{ paddingTop: '4.5rem' }}>
        <div className="container" style={{ maxWidth: '880px' }}>
          <span className="pill-badge" style={{ marginBottom: '1rem' }}>DOCUMENTATION &amp; COMPLIANCE GUIDES</span>
          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginBottom: '1rem' }}>Flokwise Help Center</h1>
          <p className="text-lead" style={{ marginBottom: '1.75rem' }}>
            Step-by-step guides for EPF ECR generation, biometric ADMS push, saturation deductions, ATS onboarding, and 48-hour migration.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            <input
              type="search"
              aria-label="Search documentation guides"
              className="form-control"
              placeholder="Search guides (e.g. EPF ECR, biometric, State PT, NEFT, saturation)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="compare-tabs" style={{ marginBottom: 0 }}>
              {([
                { id: 'all', label: 'All Guides (8)' },
                { id: 'payroll', label: 'Payroll & Statutory' },
                { id: 'attendance', label: 'Biometric & Attendance' },
                { id: 'core', label: 'Core HR & ATS' },
                { id: 'migration', label: '48h Migration' },
              ] as const).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`compare-tab${cat === t.id ? ' active' : ''}`}
                  onClick={() => setCat(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="faq-list">
            {visibleGuides.length === 0 ? (
              <div className="card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                No guides matched &ldquo;{query}&rdquo;. Try searching &ldquo;EPF&rdquo;, &ldquo;biometric&rdquo;, or &ldquo;NEFT&rdquo;.
              </div>
            ) : (
              visibleGuides.map((g, i) => (
                <details key={g.title} className="faq-item" open={i === 0}>
                  <summary>{g.title}</summary>
                  <p>{g.body}</p>
                </details>
              ))
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export const StatusPage: React.FC = () => (
  <Layout>
    <section className="section" style={{ paddingTop: '4.5rem' }}>
      <div className="container" style={{ maxWidth: '860px' }}>
        <span className="pill-badge" style={{ marginBottom: '1rem' }}>BLR1 INFRASTRUCTURE STATUS</span>
        <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginBottom: '1rem' }}>Service &amp; Rollout Status</h1>
        <p className="text-lead" style={{ marginBottom: '2.5rem' }}>
          Real-time component transparency for our Bengaluru (BLR1) edge site and tenant workspace provisioning.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[
            { name: 'Marketing Website, Docs & Pricing Engine', state: 'Operational', color: '#047857' },
            { name: 'Trial Workspace & 48h Migration Intake', state: 'Operational', color: '#047857' },
            { name: 'Customer App Portal (app.flokwise.in)', state: 'Provisioning (Onboarding)', color: '#0369A1' },
            { name: 'Payroll & Biometric ADMS Sandbox', state: 'Pre-Launch Sandbox', color: '#0369A1' },
            { name: 'Billing & GST Invoicing Gateway', state: 'Sandbox Ready', color: '#0369A1' },
          ].map((svc) => (
            <div key={svc.name} className="card" style={{ padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 700 }}>{svc.name}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 700, color: svc.color }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: svc.color }} />
                {svc.state}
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
            Questions on migrating from Keka, greytHR, or Excel? Reach our team at support@flokwise.in.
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
