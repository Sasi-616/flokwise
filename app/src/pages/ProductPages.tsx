import React, { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { IndiaFlag } from '../components/IndiaFlag';
import { ChevronCircle } from '../components/ChevronCircle';
import { PricingRoiSection } from '../components/PricingRoiSection';
import { useToast } from '../components/ToastContext';

/* ==========================================================================
   1. PAYROLL & STATUTORY COMPLIANCE PAGE
   ========================================================================== */
export const PayrollPage: React.FC = () => {
  const { showToast } = useToast();
  const [regime, setRegime] = useState<'new' | 'old'>('new');
  const [includeOvertime, setIncludeOvertime] = useState(true);

  const earnings = [
    { label: 'Basic Salary (50% of CTC)', amount: 45000 },
    { label: 'House Rent Allowance (HRA)', amount: 22500 },
    { label: 'Special & Conveyance Allowance', amount: 18500 },
    { label: 'Performance Commission / Bonus', amount: 6000 },
    ...(includeOvertime ? [{ label: 'Approved Overtime (12 hrs @ 1.5x)', amount: 4200 }] : []),
  ];

  const deductions = [
    { label: 'Employee EPF (12% capped at ₹15k)', amount: 1800 },
    { label: 'State Professional Tax (Karnataka)', amount: 200 },
    { label: 'Salary Advance / Loan EMI (Saturation)', amount: 2500 },
    {
      label: `Income Tax TDS (${regime === 'new' ? 'New Regime FY26' : 'Old Regime 80C'})`,
      amount: regime === 'new' ? 4850 : 6120,
    },
  ];

  const gross = earnings.reduce((s, i) => s + i.amount, 0);
  const totalDed = deductions.reduce((s, i) => s + i.amount, 0);
  const netPay = gross - totalDed;
  const fmt = (n: number) => '₹' + n.toLocaleString('en-IN');

  return (
    <Layout>
      <section className="section" style={{ paddingTop: '3.5rem', paddingBottom: '3rem' }}>
        <div className="container">
          <div className="product-hero-grid">
            <div>
              <span className="pill-badge" style={{ marginBottom: '1rem' }}>
                <IndiaFlag width={16} height={11} />
                END-TO-END PAYROLL &amp; INDIAN STATUTORY ENGINE
              </span>
              <h1 style={{ fontSize: 'clamp(2.2rem, 4.3vw, 3.45rem)', lineHeight: 1.07, marginBottom: '1rem' }}>
                Set salary structures once. Run compliant payroll in one click.
              </h1>
              <p className="text-lead" style={{ marginBottom: '1.75rem' }}>
                Configure Basic, HRA, Allowances, Commissions, Loans, Saturation Deductions, and Overtime—then auto-compute EPF ECR, ESIC, 28+ state Professional Tax slabs, and TDS with instant HDFC/ICICI/SBI NEFT bank files.
              </p>
              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <Link to="/signup" className="btn btn-dark-cta">
                  Start 14-Day Free Trial
                  <ChevronCircle />
                </Link>
                <Link to="/demo" className="btn btn-secondary">
                  Book 15-Min Walkthrough
                </Link>
              </div>
            </div>

            <div className="obsidian-console">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', gap: '0.75rem', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#7DD3FC', letterSpacing: '0.07em' }}>LIVE PAYSLIP ENGINE PREVIEW</div>
                  <div style={{ fontSize: '1.08rem', fontWeight: 700, marginTop: '0.15rem' }}>Monthly Salary Run &middot; NEFT Ready</div>
                </div>
                <div className="console-pill-switch">
                  {(['new', 'old'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRegime(r)}
                      className={`console-pill-btn${regime === r ? ' active' : ''}`}
                    >
                      {r === 'new' ? 'New Regime' : 'Old Regime'}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.86rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
                {earnings.map((e) => (
                  <div key={e.label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'rgba(255,255,255,0.75)' }}>{e.label}</span>
                    <strong style={{ color: '#FFFFFF' }}>{fmt(e.amount)}</strong>
                  </div>
                ))}
                <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '0.35rem 0' }} />
                {deductions.map((d) => (
                  <div key={d.label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'rgba(255,255,255,0.68)' }}>{d.label}</span>
                    <strong style={{ color: '#FCA5A5' }}>-{fmt(d.amount)}</strong>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '1.15rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'rgba(255,255,255,0.78)', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={includeOvertime}
                    onChange={(e) => setIncludeOvertime(e.target.checked)}
                    style={{ accentColor: '#38BDF8' }}
                  />
                  Sync Attendance Overtime
                </label>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.6)' }}>Net Bank Payout</div>
                  <div style={{ fontSize: '1.45rem', fontWeight: 700, color: '#38BDF8' }}>{fmt(netPay)}</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                <button
                  type="button"
                  onClick={() => showToast('Sample HDFC NEFT batch & EPF ECR (#~#) preview generated.')}
                  className="console-pill-btn active"
                  style={{ flex: 1, padding: '0.55rem 0.75rem' }}
                >
                  Preview NEFT &amp; EPF ECR Export
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Hairline Grid: 8 Payroll Sub-Modules */}
      <section className="section-sm" style={{ background: '#FFFFFF', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ maxWidth: '42rem', marginBottom: '2.25rem' }}>
            <div className="editorial-kicker">01 / Granular Compensation</div>
            <h2 className="section-title">8 Payroll Modules Built for Real Indian Companies</h2>
            <p className="text-lead">
              Every earning head, recurring recovery, loan EMI, and variable payout lives inside one auditable ledger.
            </p>
          </div>

          <div className="hairline-grid">
            {[
              { tag: 'STRUCTURE', tone: 'cell-icon-indigo', title: 'Set Salary & CTC Templates', desc: 'Define percentage or fixed rules for Basic, HRA, DA, Conveyance, and Special Allowances per grade or department.' },
              { tag: 'PAYSLIP', tone: 'cell-icon-sky', title: '1-Click Bulk Payslip Engine', desc: 'Generate, preview, bulk-send via email/ESS, or retract and re-run monthly payslips in seconds.' },
              { tag: 'CLAIMS', tone: 'cell-icon-emerald', title: 'Allowances & Expense Claims', desc: 'Attach tax-exempt or taxable allowances (LTA, fuel, phone) and approved travel/bill reimbursements directly to payroll.' },
              { tag: 'VARIABLE', tone: 'cell-icon-indigo', title: 'Commissions & Bonuses', desc: 'Push sales incentives, festival bonuses, and quarterly variable pay directly into the active pay cycle.' },
              { tag: 'LOANS', tone: 'cell-icon-sky', title: 'Employee Loans & Advances', desc: 'Issue salary advances or interest-free loans with automatic monthly EMI scheduling and balance tracking.' },
              { tag: 'RECOVERY', tone: 'cell-icon-emerald', title: 'Saturation Deductions', desc: 'Configure fixed-limit recurring deductions (uniform, asset penalty, advance recovery) that auto-stop once the target total is fulfilled.' },
              { tag: 'ARREARS', tone: 'cell-icon-indigo', title: 'Other Payments & Arrears', desc: 'Process backdated increment arrears, relocation stipends, and off-cycle payouts cleanly with TDS recalculation.' },
              { tag: 'OVERTIME', tone: 'cell-icon-sky', title: 'Attendance-Linked Overtime', desc: 'Automatically pull approved overtime hours and late-mark LOP deductions from biometric and GPS attendance.' },
              { tag: 'STATUTORY', tone: 'cell-icon-emerald', title: 'EPF, ESIC, PT & Form 16', desc: 'TRRN-ready #~# ECR files, ESIC contribution sheets, 28+ state PT slabs, Form 24Q, and Part A/B Form 16s.' },
            ].map((item) => (
              <article key={item.tag} className="hairline-cell">
                <div className={`cell-icon ${item.tone}`} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <polyline points="9 12 11 14 15 10" />
                  </svg>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="cell-footer">
                  <span className="cell-tag">{item.tag}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '42rem', marginBottom: '2rem' }}>
            <div className="editorial-kicker">02 / Statutory &amp; Banking Outputs</div>
            <h2 className="section-title">Zero-Error Filings &amp; Any-Bank NEFT Exports</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            {[
              { code: 'EPF ECR', title: 'TRRN-Ready #~# Text Files', desc: 'Automatic 12% + 12% Provident Fund with ₹15,000 statutory wage-cap option and instant EPFO portal upload format.' },
              { code: 'ESIC', title: '0.75% + 3.25% ESIC Challans', desc: 'Auto-applies ESIC for gross wages ≤ ₹21,000/month and exports monthly contribution sheets.' },
              { code: '28+ STATES PT', title: 'State Professional Tax', desc: 'Handles Karnataka, Maharashtra (₹300 Feb rule), Tamil Nadu half-yearly slabs, Telangana, Gujarat, and West Bengal.' },
              { code: 'BANK NEFT', title: 'HDFC, ICICI, SBI & Axis Files', desc: 'Download checksum-validated NEFT/IMPS bulk salary transfer sheets for instant corporate net-banking upload.' },
            ].map((item) => (
              <div key={item.code} className="card" style={{ padding: '1.65rem' }}>
                <span className="pill-badge" style={{ marginBottom: '0.85rem' }}>{item.code}</span>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.45rem' }}>{item.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="obsidian-console" style={{ marginTop: '2.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#7DD3FC', letterSpacing: '0.07em' }}>STATUTORY CALENDAR AUTOMATION</div>
                <h3 style={{ color: '#FFFFFF', fontSize: '1.35rem', marginTop: '0.2rem' }}>Never Miss an Indian Govt. Filing Deadline</h3>
              </div>
              <Link to="/docs" className="console-pill-btn active" style={{ textDecoration: 'none' }}>
                Read Compliance Guides &rarr;
              </Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '0.85rem' }}>
              {[
                { due: '7TH OF MONTH', name: 'Income Tax TDS Deposit', desc: 'Challan 281 & Sec 192 / 194J' },
                { due: '15TH OF MONTH', name: 'EPF ECR & ESIC Challan', desc: 'TRRN #~# file + 0.75%/3.25%' },
                { due: '20TH–30TH', name: 'State Professional Tax', desc: 'KA, MH, TN, TG, WB & 23+ states' },
                { due: 'QUARTERLY / ANNUAL', name: 'Form 24Q & Form 16', desc: 'Part A/B PDFs in Employee ESS' },
              ].map((d) => (
                <div key={d.due} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.9rem', padding: '1rem' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#7DD3FC', letterSpacing: '0.05em' }}>{d.due}</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFFFFF', margin: '0.3rem 0 0.2rem' }}>{d.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>{d.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

/* ==========================================================================
   2. ATTENDANCE, BIOMETRIC & LEAVE MANAGEMENT PAGE
   ========================================================================== */
export const AttendancePage: React.FC = () => {
  const { showToast } = useToast();
  const [mode, setMode] = useState<'biometric' | 'gps' | 'leave'>('biometric');
  const [samplePunched, setSamplePunched] = useState(false);

  const modeDetails = {
    biometric: {
      badge: 'HARDWARE ADMS PUSH',
      title: 'eSSL, ZKTeco & Hikvision Live Sync',
      points: [
        '30-second cloud ADMS push with zero manual USB pen-drive exports',
        'Automatic employee ID & UAN mapping across multiple factory/office branches',
        'Bulk CSV attendance upload fallback for remote sites & contractors',
      ],
    },
    gps: {
      badge: 'MOBILE & IP GEOFENCING',
      title: 'Web Portal, GPS Radius & Wi-Fi Lock',
      points: [
        'Restrict mobile clock-in/out to verified office GPS coordinates with selfie capture',
        'Optional corporate Wi-Fi / static IP restriction for desktop browser check-ins',
        'Live field-sales check-in timestamps, working-hour totals, and break logs',
      ],
    },
    leave: {
      badge: 'LEAVE & HOLIDAY WORKFLOWS',
      title: 'Custom Leave Policies & Approval Chains',
      points: [
        'Configure Earned, Casual, Sick, Maternity, Paternity, and Comp-Off balances',
        'Date-range applications route to reporting managers with automated email alerts',
        'Unapproved absences & exhausted balances automatically trigger LOP in payroll',
      ],
    },
  }[mode];

  return (
    <Layout>
      <section className="section" style={{ paddingTop: '3.5rem', paddingBottom: '3rem' }}>
        <div className="container">
          <div className="product-hero-grid">
            <div>
              <span className="pill-badge" style={{ marginBottom: '1rem' }}>TIME, BIOMETRIC, TIMESHEETS &amp; LEAVE</span>
              <h1 style={{ fontSize: 'clamp(2.2rem, 4.3vw, 3.45rem)', lineHeight: 1.07, marginBottom: '1rem' }}>
                Every punch, shift, timesheet, and leave synced straight to payroll.
              </h1>
              <p className="text-lead" style={{ marginBottom: '1.75rem' }}>
                Unify office biometric devices, remote GPS/Wi-Fi check-ins, project timesheets, and multi-level leave approvals in one real-time attendance engine.
              </p>
              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <Link to="/signup" className="btn btn-dark-cta">
                  Start 14-Day Free Trial
                  <ChevronCircle />
                </Link>
                <Link to="/payroll" className="btn btn-secondary">
                  See Payroll Integration
                </Link>
              </div>
            </div>

            <div className="obsidian-console">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                <div className="console-pill-switch">
                  {([
                    { id: 'biometric', label: 'Biometric Push' },
                    { id: 'gps', label: 'GPS & Wi-Fi' },
                    { id: 'leave', label: 'Leave Workflows' },
                  ] as const).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setMode(tab.id)}
                      className={`console-pill-btn${mode === tab.id ? ' active' : ''}`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSamplePunched((p) => !p);
                    showToast(!samplePunched ? 'Test clock-in recorded (09:28 AM · On Time)' : 'Shift clocked out (06:34 PM · 9h 06m)');
                  }}
                  className="console-pill-btn"
                  style={{ border: '1px solid rgba(56,189,248,0.45)', color: '#7DD3FC' }}
                >
                  {samplePunched ? 'Clock Out Test' : 'Simulate Clock-In'}
                </button>
              </div>

              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#7DD3FC', letterSpacing: '0.06em' }}>{modeDetails.badge}</span>
              <h3 style={{ color: '#FFFFFF', fontSize: '1.35rem', margin: '0.4rem 0 1rem' }}>{modeDetails.title}</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: 0, listStyle: 'none', margin: 0 }}>
                {modeDetails.points.map((pt) => (
                  <li key={pt} style={{ display: 'flex', gap: '0.6rem', fontSize: '0.9rem', color: 'rgba(255,255,255,0.82)', lineHeight: 1.5 }}>
                    <span style={{ color: '#38BDF8', fontWeight: 700 }}>✓</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.12)', display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'rgba(255,255,255,0.72)' }}>
                <span>Live Shift Status: <strong style={{ color: '#FFFFFF' }}>{samplePunched ? 'Active • 09:28 AM' : 'Ready • 09:30 AM Shift'}</strong></span>
                <span style={{ color: '#38BDF8', fontWeight: 700 }}>LOP Sync: Enabled</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ background: '#FFFFFF', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ maxWidth: '42rem', marginBottom: '2.25rem' }}>
            <div className="editorial-kicker">01 / Complete Time &amp; Leave Suite</div>
            <h2 className="section-title">Everything HR Needs Before Salary Lock</h2>
          </div>

          <div className="hairline-grid">
            {[
              { tag: 'SHIFTS', tone: 'cell-icon-indigo', title: 'Shift & Roster Scheduling', desc: 'Build fixed, rotational, or night shifts with configurable grace periods, late-arrival rules, and half-day cutoffs.' },
              { tag: 'TIMESHEETS', tone: 'cell-icon-sky', title: 'Project Timesheets', desc: 'Track daily/weekly project hours, billable vs non-billable time, and manager sign-offs in one clean grid.' },
              { tag: 'REGULARIZE', tone: 'cell-icon-emerald', title: 'Bulk Attendance & Regularization', desc: 'Let employees request missed-punch regularizations with manager approval, or bulk-mark attendance for field teams.' },
              { tag: 'OVERTIME', tone: 'cell-icon-indigo', title: 'Overtime & Comp-Off Rules', desc: 'Convert extra shift hours or weekend work into 1.5x/2x payroll overtime or compensatory leave credits.' },
              { tag: 'HOLIDAYS', tone: 'cell-icon-sky', title: 'State-Wise Holiday Calendars', desc: 'Assign distinct public holiday calendars per office branch (Bengaluru, Mumbai, Delhi, Chennai) automatically.' },
              { tag: 'REPORTS', tone: 'cell-icon-emerald', title: 'Muster Rolls & Leave Ledgers', desc: 'Export audit-ready muster rolls, late-mark summaries, and leave liability reports in Excel or PDF.' },
            ].map((card) => (
              <article key={card.title} className="hairline-cell">
                <div className={`cell-icon ${card.tone}`} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <circle cx="12" cy="12" r="9" />
                    <polyline points="12 7 12 12 15.5 14" />
                  </svg>
                </div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
                <div className="cell-footer">
                  <span className="cell-tag">{card.tag}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Universal Biometric Hardware Compatibility Showcase */}
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '46rem', marginBottom: '2rem' }}>
            <div className="editorial-kicker">02 / Universal Hardware Support</div>
            <h2 className="section-title">Compatible with Any Biometric Device in India</h2>
            <p className="text-lead">
              Already own wall-mounted fingerprint, face-recognition, or RFID terminals? Connect any brand via Cloud ADMS Push, LAN TCP/IP utility, REST API, or bulk CSV—zero proprietary hardware lock-in.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1.75rem' }}>
            {[
              {
                brand: 'eSSL Security',
                proto: 'ADMS Cloud Push / LAN',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
                    <path d="M12 11a2 2 0 0 1 2 2c0 2.5-.5 4.5-1.5 6" />
                    <path d="M8.5 13a3.5 3.5 0 0 1 7 0c0 3-1 5.5-2.5 7.5" />
                    <path d="M5.5 12a6.5 6.5 0 0 1 13 0c0 3.5-1.2 6.5-3 8.5" />
                  </svg>
                ),
              },
              {
                brand: 'Hikvision',
                proto: 'ISAPI / Face & Card',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 3v5M12 16v5M3 12h5M16 12h5" strokeLinecap="round" />
                  </svg>
                ),
              },
              {
                brand: 'ZKTeco',
                proto: 'Push SDK / ZKBioTime',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="4" y="3" width="16" height="18" rx="3" />
                    <path d="M8 8h8l-8 8h8" />
                  </svg>
                ),
              },
              {
                brand: 'Matrix COSEC',
                proto: 'Door & Time API',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="3" width="7" height="7" rx="1.5" />
                    <rect x="3" y="14" width="7" height="7" rx="1.5" />
                    <rect x="14" y="14" width="7" height="7" rx="1.5" />
                  </svg>
                ),
              },
              {
                brand: 'Realtime / Biomax',
                proto: 'Cloud Push / USB / LAN',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <polyline points="12 7 12 12 15.5 14" />
                  </svg>
                ),
              },
              {
                brand: 'Any Other Terminal',
                proto: 'REST Webhook / CSV',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                ),
              },
            ].map((hw) => (
              <div key={hw.brand} className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div className="cell-icon cell-icon-indigo" style={{ marginBottom: 0 }}>
                  {hw.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>{hw.brand}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{hw.proto}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="obsidian-console" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#7DD3FC', letterSpacing: '0.07em' }}>ZERO HARDWARE LOCK-IN</div>
              <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#FFFFFF', marginTop: '0.2rem' }}>
                Cloud ADMS Push &bull; Local LAN Sync &bull; REST Webhook &bull; USB/CSV Import
              </div>
            </div>
            <Link to="/demo" className="console-pill-btn active" style={{ textDecoration: 'none', padding: '0.55rem 1.1rem' }}>
              Test Your Device in 15 Mins &rarr;
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

/* ==========================================================================
   3. CORE HR, ATS, PERFORMANCE, HR ADMIN & ASSETS PAGE
   ========================================================================== */
type HrSuiteTab = 'core' | 'recruitment' | 'performance' | 'admin' | 'assets';

const HR_SUITES: Record<
  HrSuiteTab,
  {
    label: string;
    headline: string;
    sub: string;
    previewTitle: string;
    previewStats: { k: string; v: string }[];
    modules: { tag: string; name: string; desc: string }[];
  }
> = {
  core: {
    label: 'Core HR & Org Setup',
    headline: 'Centralized Employee Directory, Org Hierarchy & Self-Service',
    sub: 'Replace scattered spreadsheets with structured employee records, role-based access, and an Employee Self-Service (ESS) portal.',
    previewTitle: 'Multi-Branch Org & ESS Console',
    previewStats: [
      { k: 'Active Profiles', v: 'PAN · UAN · ESIC · IFSC' },
      { k: 'Org Hierarchy', v: 'Branches · Depts · Roles' },
      { k: 'Self-Service', v: 'Payslips · Form 16 · Leaves' },
    ],
    modules: [
      { tag: 'DIRECTORY', name: 'Employee Master Profiles', desc: 'Store personal details, PAN, Aadhaar, UAN, ESIC, bank IFSC, emergency contacts, and employment history securely.' },
      { tag: 'ORG CHART', name: 'Branch, Department & Designation', desc: 'Model multi-branch org charts, reporting managers, departments, and job titles across India.' },
      { tag: 'RBAC', name: 'Custom Roles & Approval Chains', desc: 'Granular RBAC permissions for Super Admin, HR Manager, Accountant, Branch Lead, and Employee.' },
      { tag: 'ESS PORTAL', name: 'Employee Self-Service (ESS)', desc: 'Employees download payslips, Form 16, apply for leave, view holiday calendars, and read company notices independently.' },
      { tag: 'CONTRACTS', name: 'Contract Management', desc: 'Track fixed-term, probation, and consultant contracts with renewal reminders and digital status.' },
      { tag: 'MULTI-ENTITY', name: 'Multi-Company Workspace Support', desc: 'Manage multiple entities or client organizations from a unified admin console with isolated data.' },
    ],
  },
  recruitment: {
    label: 'Recruitment & ATS',
    headline: 'Hire Faster from Job Posting to Seamless Onboarding',
    sub: 'Run your entire hiring pipeline without paying for a separate ATS subscription.',
    previewTitle: 'Live ATS Candidate Pipeline',
    previewStats: [
      { k: 'Applied', v: '24 Candidates · Screening Qs' },
      { k: 'Interviewing', v: '6 Technical + HR Rounds' },
      { k: 'Offer Accepted', v: '1-Click Convert to Payroll' },
    ],
    modules: [
      { tag: 'CAREER PAGE', name: 'Branded Career Page & Jobs', desc: 'Publish open roles with custom job descriptions, skill tags, and unique shareable application links.' },
      { tag: 'PIPELINE', name: 'Kanban Candidate Pipeline', desc: 'Track applicants across Applied, Shortlisted, Technical Round, HR Round, and Offer stages.' },
      { tag: 'SCREENING', name: 'Custom Screening Questions', desc: 'Capture notice period, current/expected CTC, and role-specific answers right on the application form.' },
      { tag: 'INTERVIEWS', name: 'Interview Scheduling & Feedback', desc: 'Assign interviewers, schedule slots, and collect structured scorecard ratings in one place.' },
      { tag: 'REFERRALS', name: 'Employee Referral Tracking', desc: 'Let existing employees refer candidates directly and track referral bonus eligibility.' },
      { tag: 'ONBOARDING', name: '1-Click Hire to Onboarding', desc: 'Convert selected candidates straight into active employees with pre-filled salary and KYC checklists.' },
    ],
  },
  performance: {
    label: 'Performance & Training',
    headline: 'KPIs, Appraisals, OKR Goal Tracking & Training Programs',
    sub: 'Align individual output with company targets through structured reviews and upskilling.',
    previewTitle: 'KPI, Appraisal & OKR Cycle',
    previewStats: [
      { k: 'OKR Goal Progress', v: '84% Q3 Target Achieved' },
      { k: 'Appraisal Cycle', v: 'Self + Manager Rating' },
      { k: 'Recognition', v: 'Awards & Increment Sync' },
    ],
    modules: [
      { tag: 'KPIS', name: 'Performance Indicators (KPIs)', desc: 'Define technical, behavioral, and role-specific competency benchmarks per designation.' },
      { tag: 'APPRAISALS', name: 'Periodic Appraisals', desc: 'Run quarterly or annual self + manager appraisal cycles with rating histories tied to increments.' },
      { tag: 'OKRS', name: 'OKR & Goal Tracking', desc: 'Set measurable Objectives & Key Results with real-time progress bars and milestone dates.' },
      { tag: 'TRAINING', name: 'Training & Upskilling', desc: 'Schedule internal or external training cohorts, assign trainers, and track completion status.' },
      { tag: 'AWARDS', name: 'Awards & Recognition', desc: 'Celebrate top performers with Employee of the Month awards, certificates, and optional cash bonuses.' },
      { tag: 'ANALYTICS', name: 'Performance Analytics', desc: 'Spot high performers and coaching needs across departments before appraisal season.' },
    ],
  },
  admin: {
    label: 'HR Admin & Offboarding',
    headline: 'Complete Lifecycle Actions from Promotion to Full & Final Exit',
    sub: 'Every formal HR event—transfers, warnings, resignations, and terminations—logged with audit-ready documentation.',
    previewTitle: 'HR Lifecycle & F&F Offboarding',
    previewStats: [
      { k: 'Movements', v: 'Promotions · Branch Transfers' },
      { k: 'Compliance', v: 'Warnings · Trips · Notices' },
      { k: 'Exit & F&F', v: 'Notice Pay · Leave · Gratuity' },
    ],
    modules: [
      { tag: 'CAREER', name: 'Promotions & Transfers', desc: 'Record role upgrades, department moves, and inter-branch transfers with effective dates and letters.' },
      { tag: 'TRAVEL', name: 'Official Trips & Travel Logs', desc: 'Approve business travel requests and link travel expenses cleanly to monthly payroll.' },
      { tag: 'DISCIPLINE', name: 'Complaints & Formal Warnings', desc: 'Maintain confidential disciplinary records, show-cause notices, and resolution logs.' },
      { tag: 'NOTICES', name: 'Announcements & Notice Board', desc: 'Broadcast company-wide or branch-specific updates directly onto employee dashboards.' },
      { tag: 'RESIGNATION', name: 'Resignation & Notice Period', desc: 'Self-service resignation submission, notice period countdown, exit checklist, and F&F settlement.' },
      { tag: 'TERMINATION', name: 'Formal Termination Records', desc: 'Log formal exits with compliance reasons, exit dates, and automatic payroll/ESS deactivation.' },
    ],
  },
  assets: {
    label: 'Assets, Docs & Comms',
    headline: 'IT Asset Tracking, Company Policies, Meetings & Tickets',
    sub: 'Keep laptops, policies, internal communication, and HR helpdesk tickets organized in one place.',
    previewTitle: 'Assets, Policy & Helpdesk Hub',
    previewStats: [
      { k: 'Asset Ledger', v: 'Laptops · IDs · Return Lock' },
      { k: 'Policies & Docs', v: 'POSH · NDAs · Expiry Alerts' },
      { k: 'Collaboration', v: 'Messenger · Meetings · Tickets' },
    ],
    modules: [
      { tag: 'ASSETS', name: 'Company Asset Management', desc: 'Assign laptops, ID cards, phones, and monitors to employees with serial numbers and return tracking on exit.' },
      { tag: 'DOCUMENTS', name: 'Document Library & Expiry', desc: 'Store KYC, offer letters, NDAs, and certifications with expiry reminders.' },
      { tag: 'POLICIES', name: 'Company Policy Acknowledgments', desc: 'Publish POSH, IT security, and leave handbooks with employee read/accept tracking.' },
      { tag: 'MEETINGS', name: 'Events & Meetings Calendar', desc: 'Schedule all-hands, 1:1s, and video/Zoom meetings with department invites.' },
      { tag: 'CHAT', name: 'Internal Messenger', desc: 'Built-in team chat so HR and employees resolve queries without losing context.' },
      { tag: 'HELPDESK', name: 'HR Helpdesk Support Tickets', desc: 'Track payroll queries, tax proof issues, and IT requests with priority status and resolution SLAs.' },
    ],
  },
};

export const CoreHrPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<HrSuiteTab>('core');
  const current = HR_SUITES[activeTab];

  return (
    <Layout>
      <section className="section" style={{ paddingTop: '3.5rem', paddingBottom: '2.25rem' }}>
        <div className="container">
          <div style={{ maxWidth: '860px' }}>
            <span className="pill-badge" style={{ marginBottom: '1rem' }}>COMPLETE HRMS LIFECYCLE SUITE</span>
            <h1 style={{ fontSize: 'clamp(2.2rem, 4.3vw, 3.45rem)', lineHeight: 1.07, marginBottom: '1rem' }}>
              Core HR, Recruitment (ATS), Appraisals, Assets &amp; HR Admin—all included.
            </h1>
            <p className="text-lead" style={{ marginBottom: '1.75rem' }}>
              Everything from hiring and onboarding to KPIs, goal tracking, awards, asset allocation, internal messenger, and Full &amp; Final exit settlements—under one flat monthly price.
            </p>
            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <Link to="/signup" className="btn btn-dark-cta">
                Start 14-Day Free Trial
                <ChevronCircle />
              </Link>
              <Link to="/compare" className="btn btn-secondary">
                Compare vs Keka &amp; greytHR
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ background: '#FFFFFF', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div className="compare-tabs" role="tablist" aria-label="HRMS Module Suites">
            {(Object.keys(HR_SUITES) as HrSuiteTab[]).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeTab === key}
                className={`compare-tab${activeTab === key ? ' active' : ''}`}
                onClick={() => setActiveTab(key)}
              >
                {HR_SUITES[key].label}
              </button>
            ))}
          </div>

          <div className="suite-preview-banner">
            <div>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#7DD3FC', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
                {current.label}
              </span>
              <h2 style={{ color: '#FFFFFF', fontSize: 'clamp(1.45rem, 2.5vw, 2rem)', margin: '0.45rem 0 0.6rem', lineHeight: 1.15 }}>
                {current.headline}
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '0.92rem', lineHeight: 1.55 }}>{current.sub}</p>
            </div>

            <div className="kanban-mini-grid" aria-label={current.previewTitle}>
              {current.previewStats.map((stat) => (
                <div key={stat.k} className="kanban-mini-col">
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#7DD3FC', marginBottom: '0.35rem' }}>{stat.k}</div>
                  <div style={{ fontSize: '0.86rem', fontWeight: 600, color: '#FFFFFF', lineHeight: 1.4 }}>{stat.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hairline-grid">
            {current.modules.map((mod, idx) => {
              const tone = idx % 3 === 0 ? 'cell-icon-indigo' : idx % 3 === 1 ? 'cell-icon-sky' : 'cell-icon-emerald';
              return (
                <article key={mod.name} className="hairline-cell">
                  <div className={`cell-icon ${tone}`} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <rect x="3" y="3" width="18" height="18" rx="4" />
                      <polyline points="9 12 11 14 15 10" />
                    </svg>
                  </div>
                  <h3>{mod.name}</h3>
                  <p>{mod.desc}</p>
                  <div className="cell-footer">
                    <span className="cell-tag">{mod.tag}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
};

/* ==========================================================================
   4. PRICING PAGE (ROI + Full Module Inclusion Matrix)
   ========================================================================== */
export const PricingPage: React.FC = () => (
  <Layout>
    <section className="section" style={{ paddingTop: '3.5rem', paddingBottom: 0 }}>
      <div className="container">
        <div className="section-header" style={{ marginBlockEnd: 0 }}>
          <span className="eyebrow">Transparent Flat Pricing</span>
          <h1 className="section-title">No Per-Seat Penalties as You Grow</h1>
          <p className="section-subtitle">
            All plans include 14-day free access, Indian statutory updates, and zero hidden setup fees.
          </p>
        </div>
      </div>
    </section>
    <PricingRoiSection showHeader={false} />
    <section className="section-sm" style={{ background: '#FFFFFF', borderTop: '1px solid var(--border)' }}>
      <div className="container">
        <div style={{ maxWidth: '42rem', marginBottom: '2rem' }}>
          <div className="editorial-kicker">All-Inclusive Flat Brackets</div>
          <h2 className="section-title">No Hidden Per-Module Upsells</h2>
          <p className="text-lead">
            Every core HRMS, payroll, biometric, and statutory module included—compare what is unlocked across each flat bracket.
          </p>
        </div>

        <div className="mobile-scroll-hint" aria-hidden="true">Swipe table horizontally &rarr;</div>
        <div className="matrix-wrap">
          <table className="matrix-table">
            <thead>
              <tr>
                <th>Module / Capability</th>
                <th className="col-flokwise">Starter (≤25)</th>
                <th>Growth (≤100)</th>
                <th>Scale (101–500)</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Automated Payroll, EPF ECR, ESIC, PT & Form 16', 'Included', 'Included', 'Included'],
                ['HDFC / ICICI / SBI / Axis Bank NEFT Batch Files', 'Included', 'Included', 'Included'],
                ['Loans, Saturation Deductions & Expense Claims', 'Included', 'Included', 'Included'],
                ['GPS / Wi-Fi Attendance, Leave & ESS Portal', 'Included', 'Included', 'Included'],
                ['eSSL / ZKTeco / Hikvision Biometric ADMS Sync', 'Add-on', 'Included', 'Included'],
                ['Recruitment (ATS), Appraisals, OKRs & Assets', 'Core HR', 'Included', 'Included'],
                ['Multi-Entity Setup & 48h White-Glove Migration', 'Self-serve CSV', 'Included', 'Dedicated IST Lead'],
              ].map(([feat, s, g, sc]) => (
                <tr key={feat}>
                  <td><strong>{feat}</strong></td>
                  <td className="col-flokwise">{s}</td>
                  <td><strong>{g}</strong></td>
                  <td><strong>{sc}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </Layout>
);

/* ==========================================================================
   5. DEMO & 48-HOUR MIGRATION PAGE
   ========================================================================== */
export const DemoPage: React.FC = () => {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [teamSize, setTeamSize] = useState('16-50');
  const [booked, setBooked] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !company.trim()) {
      showToast('Please enter your name, work email, and company name.');
      return;
    }
    setBooked(true);
    showToast('15-Minute Demo booked! Calendar invite sent to ' + email);
  };

  return (
    <Layout>
      <section className="section" style={{ paddingTop: '3.5rem' }}>
        <div className="container">
          <div className="product-hero-grid" style={{ alignItems: 'start' }}>
            <div>
              <span className="pill-badge" style={{ marginBottom: '1rem' }}>15-MINUTE LIVE WALKTHROUGH</span>
              <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginBottom: '0.85rem' }}>Book a Flokwise Demo</h1>
              <p className="text-lead" style={{ marginBottom: '1.75rem' }}>
                See how we migrate your Excel, Keka, or greytHR payroll, biometric devices, and YTD tax history in 48 hours at ₹0 migration cost.
              </p>

              <div className="timeline-strip">
                {[
                  { step: 'HOUR 0', title: 'Upload Excel / Keka Export', desc: 'Share employee master & YTD register.' },
                  { step: 'HOUR 12', title: 'Salary & Tax Mapping', desc: 'EPF, ESIC, State PT & TDS verified.' },
                  { step: 'HOUR 24', title: 'Biometric & ESS Setup', desc: 'Connect eSSL/ZKTeco & invite staff.' },
                  { step: 'HOUR 48', title: 'Dry-Run Payroll Sign-Off', desc: 'Match old net pay to the last rupee.' },
                ].map((t) => (
                  <div key={t.step} className="card" style={{ padding: '1.15rem' }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#0284C7', letterSpacing: '0.06em' }}>{t.step}</div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem', margin: '0.25rem 0' }}>{t.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>{t.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="card" style={{ padding: '2rem' }}>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '1.25rem' }}>Schedule Your Walkthrough</h2>
              <div className="form-group">
                <label className="form-label" htmlFor="demo-name">Full Name</label>
                <input id="demo-name" type="text" required className="form-control" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Full Name" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="demo-email">Work Email</label>
                <input id="demo-email" type="email" required className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="hr@company.in" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="demo-company">Company Name</label>
                <input id="demo-company" type="text" required className="form-control" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="ScaleLabs India Pvt Ltd" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="demo-size">Team Size</label>
                <select id="demo-size" className="form-control" value={teamSize} onChange={(e) => setTeamSize(e.target.value)}>
                  <option value="1-15">1–15 Employees</option>
                  <option value="16-50">16–50 Employees</option>
                  <option value="51-150">51–150 Employees</option>
                  <option value="150+">150+ Employees</option>
                </select>
              </div>
              <button type="submit" className="btn btn-dark-cta" style={{ width: '100%', padding: '0.95rem' }}>
                {booked ? 'Demo Scheduled ✓' : 'Confirm 15-Min Demo'}
                <ChevronCircle />
              </button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};
