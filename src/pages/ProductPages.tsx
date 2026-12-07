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
    { label: `Income Tax TDS (${regime === 'new' ? 'New Regime FY26' : 'Old Regime 80C'})`, amount: regime === 'new' ? 4850 : 6120 },
  ];

  const gross = earnings.reduce((s, i) => s + i.amount, 0);
  const totalDed = deductions.reduce((s, i) => s + i.amount, 0);
  const netPay = gross - totalDed;

  const fmt = (n: number) => '₹' + n.toLocaleString('en-IN');

  return (
    <Layout>
      {/* Hero */}
      <section className="section" style={{ paddingTop: '4.5rem', paddingBottom: '2.5rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
            <div>
              <span className="pill-badge" style={{ marginBottom: '1rem' }}>
                <IndiaFlag width={16} height={11} />
                END-TO-END PAYROLL &amp; INDIAN STATUTORY ENGINE
              </span>
              <h1 style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.5rem)', lineHeight: 1.08, marginBottom: '1rem' }}>
                Set salary structures once. Run compliant payroll in one click.
              </h1>
              <p className="text-lead" style={{ marginBottom: '1.75rem' }}>
                Configure Basic, HRA, Allowances, Commissions, Loans, Saturation Deductions, and Overtime—then auto-compute EPF ECR, ESIC, 28+ state Professional Tax slabs, and TDS with instant HDFC/ICICI/SBI NEFT bank files.
              </p>
              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <Link to="/pages/auth/signup.html" className="btn btn-dark-cta">
                  Start 14-Day Free Trial
                  <ChevronCircle />
                </Link>
                <Link to="/pages/product/demo.html" className="btn btn-secondary">
                  Book 15-Min Walkthrough
                </Link>
              </div>
            </div>

            {/* Interactive Live Payslip Preview */}
            <div style={{ background: '#010205', color: '#FFFFFF', borderRadius: '1.5rem', padding: '1.85rem', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', gap: '0.75rem', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#7DD3FC', letterSpacing: '0.07em' }}>LIVE PAYSLIP ENGINE PREVIEW</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: '0.15rem' }}>Monthly Salary Run &middot; NEFT Ready</div>
                </div>
                <div style={{ display: 'flex', gap: '0.35rem', background: 'rgba(255,255,255,0.08)', padding: '0.25rem', borderRadius: '9999px' }}>
                  {(['new', 'old'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRegime(r)}
                      style={{
                        padding: '0.3rem 0.75rem',
                        borderRadius: '9999px',
                        border: 'none',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        background: regime === r ? '#0284C7' : 'transparent',
                        color: regime === r ? '#FFFFFF' : 'rgba(255,255,255,0.68)',
                      }}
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

              <div style={{ marginTop: '1.15rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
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
            </div>
          </div>
        </div>
      </section>

      {/* 8 Granular Payroll Sub-Modules */}
      <section className="section-sm" style={{ background: '#FFFFFF', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ maxWidth: '720px', marginBottom: '2.25rem' }}>
            <span className="eyebrow">Granular Compensation Control</span>
            <h2 className="section-title">8 Payroll Modules Built for Real Indian Companies</h2>
            <p className="text-lead">
              Every earning head, recurring recovery, loan EMI, and variable payout lives inside one auditable ledger.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            {[
              { tag: '01 / STRUCTURE', title: 'Set Salary & CTC Templates', desc: 'Define percentage or fixed rules for Basic, HRA, DA, Conveyance, and Special Allowances per grade or department.' },
              { tag: '02 / PAYSLIP', title: '1-Click Bulk Payslip Generation', desc: 'Generate, preview, bulk-send via email/ESS, or retract and re-run monthly payslips in seconds.' },
              { tag: '03 / ALLOWANCES', title: 'Allowances & Expense Claims', desc: 'Attach tax-exempt or taxable allowances (LTA, fuel, phone) and approved travel/bill reimbursements directly to payroll.' },
              { tag: '04 / VARIABLE', title: 'Commissions & Bonuses', desc: 'Push sales incentives, festival bonuses, and quarterly variable pay directly into the active pay cycle.' },
              { tag: '05 / LOANS', title: 'Employee Loans & Advances', desc: 'Issue salary advances or interest-free loans with automatic monthly EMI scheduling and balance tracking.' },
              { tag: '06 / RECOVERY', title: 'Saturation Deductions', desc: 'Configure fixed-limit recurring deductions (uniform, asset penalty, advance recovery) that auto-stop once the target total is fulfilled.' },
              { tag: '07 / ADJUSTMENTS', title: 'Other Payments & Arrears', desc: 'Process backdated increment arrears, relocation stipends, and off-cycle payouts cleanly with TDS recalculation.' },
              { tag: '08 / OVERTIME', title: 'Attendance-Linked Overtime', desc: 'Automatically pull approved overtime hours and late-mark LOP deductions from biometric and GPS attendance.' },
            ].map((item) => (
              <div key={item.tag} className="card" style={{ padding: '1.6rem' }}>
                <span className="pill-badge" style={{ marginBottom: '0.85rem' }}>{item.tag}</span>
                <h3 style={{ fontSize: '1.12rem', marginBottom: '0.45rem' }}>{item.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statutory & Banking Outputs */}
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '720px', marginBottom: '2.25rem' }}>
            <span className="eyebrow">Auto-Updated Govt. Rules</span>
            <h2 className="section-title">Zero-Error Statutory Filings &amp; Bank Payouts</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            {[
              { code: 'EPF ECR', title: 'TRRN-Ready #~# Text Files', desc: 'Automatic 12% + 12% Provident Fund with ₹15,000 statutory wage-cap option and instant EPFO portal upload format.' },
              { code: 'ESIC', title: '0.75% + 3.25% ESIC Challans', desc: 'Auto-applies ESIC for gross wages ≤ ₹21,000/month and exports monthly contribution sheets.' },
              { code: '28+ STATES PT', title: 'State Professional Tax', desc: 'Handles Karnataka, Maharashtra (₹300 Feb rule), Tamil Nadu half-yearly slabs, Telangana, Gujarat, and West Bengal.' },
              { code: 'TDS & FORM 16', title: 'Section 192 & Form 24Q', desc: 'Supports New & Old Tax Regimes, investment proof verification, quarterly Form 24Q, and Part A/B Form 16.' },
              { code: 'BANK NEFT', title: 'HDFC, ICICI, SBI & Axis Files', desc: 'Download checksum-validated NEFT/IMPS bulk salary transfer sheets for instant corporate net-banking upload.' },
              { code: 'AUDIT REPORTS', title: 'Account Statement & Registers', desc: 'Export month-on-month variance reports, department cost-center ledgers, and CA-ready statutory summaries.' },
            ].map((item) => (
              <div key={item.code} className="card" style={{ padding: '1.65rem' }}>
                <span className="pill-badge" style={{ marginBottom: '0.85rem' }}>{item.code}</span>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.45rem' }}>{item.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{item.desc}</p>
              </div>
            ))}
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
  const [mode, setMode] = useState<'biometric' | 'gps' | 'leave'>('biometric');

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
      <section className="section" style={{ paddingTop: '4.5rem', paddingBottom: '2.5rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
            <div>
              <span className="pill-badge" style={{ marginBottom: '1rem' }}>TIME, BIOMETRIC, TIMESHEETS &amp; LEAVE</span>
              <h1 style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.5rem)', lineHeight: 1.08, marginBottom: '1rem' }}>
                Every punch, shift, timesheet, and leave synced straight to payroll.
              </h1>
              <p className="text-lead" style={{ marginBottom: '1.75rem' }}>
                Unify office biometric devices, remote GPS/Wi-Fi check-ins, project timesheets, and multi-level leave approvals in one real-time attendance engine.
              </p>
              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <Link to="/pages/auth/signup.html" className="btn btn-dark-cta">
                  Start 14-Day Free Trial
                  <ChevronCircle />
                </Link>
                <Link to="/pages/product/payroll.html" className="btn btn-secondary">
                  See Payroll Integration
                </Link>
              </div>
            </div>

            {/* Interactive Mode Switcher */}
            <div style={{ background: '#010205', color: '#FFFFFF', borderRadius: '1.5rem', padding: '1.85rem' }}>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1.35rem' }}>
                {([
                  { id: 'biometric', label: 'Biometric Push' },
                  { id: 'gps', label: 'GPS & Wi-Fi' },
                  { id: 'leave', label: 'Leave Workflows' },
                ] as const).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMode(tab.id)}
                    style={{
                      padding: '0.45rem 0.9rem',
                      borderRadius: '9999px',
                      border: 'none',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      background: mode === tab.id ? '#0284C7' : 'rgba(255,255,255,0.08)',
                      color: mode === tab.id ? '#FFFFFF' : 'rgba(255,255,255,0.7)',
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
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
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ background: '#FFFFFF', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ maxWidth: '720px', marginBottom: '2.25rem' }}>
            <span className="eyebrow">Complete Time &amp; Leave Suite</span>
            <h2 className="section-title">Everything HR Needs Before Salary Lock</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            {[
              { title: 'Shift & Roster Scheduling', desc: 'Build fixed, rotational, or night shifts with configurable grace periods, late-arrival rules, and half-day cutoffs.' },
              { title: 'Timesheet Management', desc: 'Track daily/weekly project hours, billable vs non-billable time, and manager sign-offs in one clean grid.' },
              { title: 'Bulk Attendance & Regularization', desc: 'Let employees request missed-punch regularizations with manager approval, or bulk-mark attendance for field teams.' },
              { title: 'Overtime & Comp-Off Rules', desc: 'Convert extra shift hours or weekend work into 1.5x/2x payroll overtime or compensatory leave credits.' },
              { title: 'State-Wise Holiday Calendars', desc: 'Assign distinct public holiday calendars per office branch (Bengaluru, Mumbai, Delhi, Chennai) automatically.' },
              { title: 'Monthly Attendance & Leave Reports', desc: 'Export audit-ready muster rolls, late-mark summaries, and leave liability reports in Excel or PDF.' },
            ].map((card) => (
              <div key={card.title} className="card" style={{ padding: '1.65rem' }}>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.45rem' }}>{card.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{card.desc}</p>
              </div>
            ))}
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

const HR_SUITES: Record<HrSuiteTab, { label: string; headline: string; sub: string; modules: { name: string; desc: string }[] }> = {
  core: {
    label: 'Core HR & Org Setup',
    headline: 'Centralized Employee Directory, Org Hierarchy & Self-Service',
    sub: 'Replace scattered spreadsheets with structured employee records, role-based access, and an Employee Self-Service (ESS) portal.',
    modules: [
      { name: 'Employee Master Profiles', desc: 'Store personal details, PAN, Aadhaar, UAN, ESIC, bank IFSC, emergency contacts, and employment history securely.' },
      { name: 'Branch, Department & Designation Setup', desc: 'Model multi-branch org charts, reporting managers, departments, and job titles across India.' },
      { name: 'Custom Roles & Approval Chains', desc: 'Granular RBAC permissions for Super Admin, HR Manager, Accountant, Branch Lead, and Employee.' },
      { name: 'Employee Self-Service (ESS) Portal', desc: 'Employees download payslips, Form 16, apply for leave, view holiday calendars, and read company notices independently.' },
      { name: 'Contract Management', desc: 'Track fixed-term, probation, and consultant contracts with renewal reminders and digital status.' },
      { name: 'Multi-Company Workspace Support', desc: 'Manage multiple entities or client organizations from a unified admin console with isolated data.' },
    ],
  },
  recruitment: {
    label: 'Recruitment & ATS',
    headline: 'Hire Faster from Job Posting to Seamless Onboarding',
    sub: 'Run your entire hiring pipeline without paying for a separate ATS subscription.',
    modules: [
      { name: 'Branded Career Page & Job Listings', desc: 'Publish open roles with custom job descriptions, skill tags, and unique shareable application links.' },
      { name: 'Kanban Candidate Pipeline', desc: 'Track applicants across Applied, Shortlisted, Technical Round, HR Round, and Offer stages.' },
      { name: 'Custom Screening Questions', desc: 'Capture notice period, current/expected CTC, and role-specific answers right on the application form.' },
      { name: 'Interview Scheduling & Feedback', desc: 'Assign interviewers, schedule slots, and collect structured scorecard ratings in one place.' },
      { name: 'Employee Referral Tracking', desc: 'Let existing employees refer candidates directly and track referral bonus eligibility.' },
      { name: '1-Click Hire to Onboarding', desc: 'Convert selected candidates straight into active employees with pre-filled salary and KYC checklists.' },
    ],
  },
  performance: {
    label: 'Performance & Training',
    headline: 'KPIs, Appraisals, OKR Goal Tracking & Training Programs',
    sub: 'Align individual output with company targets through structured reviews and upskilling.',
    modules: [
      { name: 'Performance Indicators (KPIs)', desc: 'Define technical, behavioral, and role-specific competency benchmarks per designation.' },
      { name: 'Periodic Appraisals', desc: 'Run quarterly or annual self + manager appraisal cycles with rating histories tied to increments.' },
      { name: 'OKR & Goal Tracking', desc: 'Set measurable Objectives & Key Results with real-time progress bars and milestone dates.' },
      { name: 'Training & Upskilling', desc: 'Schedule internal or external training cohorts, assign trainers, and track completion status.' },
      { name: 'Awards & Recognition', desc: 'Celebrate top performers with Employee of the Month awards, certificates, and optional cash bonuses.' },
      { name: 'Performance Analytics', desc: 'Spot high performers and coaching needs across departments before appraisal season.' },
    ],
  },
  admin: {
    label: 'HR Admin & Offboarding',
    headline: 'Complete Lifecycle Actions from Promotion to Full & Final Exit',
    sub: 'Every formal HR event—transfers, warnings, resignations, and terminations—logged with audit-ready documentation.',
    modules: [
      { name: 'Promotions & Transfers', desc: 'Record role upgrades, department moves, and inter-branch transfers with effective dates and letters.' },
      { name: 'Official Trips & Travel Logs', desc: 'Approve business travel requests and link travel expenses cleanly to monthly payroll.' },
      { name: 'Complaints & Formal Warnings', desc: 'Maintain confidential disciplinary records, show-cause notices, and resolution logs.' },
      { name: 'Announcements & Notice Board', desc: 'Broadcast company-wide or branch-specific updates directly onto employee dashboards.' },
      { name: 'Resignation & Notice Period Tracking', desc: 'Self-service resignation submission, notice period countdown, exit checklist, and F&F settlement.' },
      { name: 'Formal Termination Records', desc: 'Log formal exits with compliance reasons, exit dates, and automatic payroll/ESS deactivation.' },
    ],
  },
  assets: {
    label: 'Assets, Docs & Comms',
    headline: 'IT Asset Tracking, Company Policies, Meetings & Tickets',
    sub: 'Keep laptops, policies, internal communication, and HR helpdesk tickets organized in one place.',
    modules: [
      { name: 'Company Asset Management', desc: 'Assign laptops, ID cards, phones, and monitors to employees with serial numbers and return tracking on exit.' },
      { name: 'Document Library & Expiry Alerts', desc: 'Store KYC, offer letters, NDAs, and certifications with expiry reminders.' },
      { name: 'Company Policy Acknowledgments', desc: 'Publish POSH, IT security, and leave handbooks with employee read/accept tracking.' },
      { name: 'Events & Meetings Calendar', desc: 'Schedule all-hands, 1:1s, and video/Zoom meetings with department invites.' },
      { name: 'Internal Messenger', desc: 'Built-in team chat so HR and employees resolve queries without losing context.' },
      { name: 'HR Helpdesk Support Tickets', desc: 'Track payroll queries, tax proof issues, and IT requests with priority status and resolution SLAs.' },
    ],
  },
};

export const CoreHrPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<HrSuiteTab>('core');
  const current = HR_SUITES[activeTab];

  return (
    <Layout>
      <section className="section" style={{ paddingTop: '4.5rem', paddingBottom: '2rem' }}>
        <div className="container">
          <div style={{ maxWidth: '860px' }}>
            <span className="pill-badge" style={{ marginBottom: '1rem' }}>COMPLETE HRMS LIFECYCLE SUITE</span>
            <h1 style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.5rem)', lineHeight: 1.08, marginBottom: '1rem' }}>
              Core HR, Recruitment (ATS), Appraisals, Assets &amp; HR Admin—all included.
            </h1>
            <p className="text-lead" style={{ marginBottom: '1.75rem' }}>
              Everything from hiring and onboarding to KPIs, goal tracking, awards, asset allocation, internal messenger, and Full &amp; Final exit settlements—under one flat monthly price.
            </p>
            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <Link to="/pages/auth/signup.html" className="btn btn-dark-cta">
                Start 14-Day Free Trial
                <ChevronCircle />
              </Link>
              <Link to="/pages/resources/compare.html" className="btn btn-secondary">
                Compare vs Keka &amp; greytHR
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 5-Suite Explorer */}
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

          <div style={{ marginBottom: '2rem', maxWidth: '760px' }}>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)', marginBottom: '0.5rem' }}>{current.headline}</h2>
            <p className="text-lead">{current.sub}</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '1.25rem' }}>
            {current.modules.map((mod) => (
              <div key={mod.name} className="card" style={{ padding: '1.65rem' }}>
                <h3 style={{ fontSize: '1.12rem', marginBottom: '0.45rem', color: '#1E1B4B' }}>{mod.name}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{mod.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

/* ==========================================================================
   4. PRICING PAGE (ROI + Full Module Inclusion)
   ========================================================================== */
export const PricingPage: React.FC = () => (
  <Layout>
    <div style={{ paddingTop: '2rem' }}>
      <PricingRoiSection />
    </div>
    <section className="section-sm" style={{ background: '#FFFFFF', borderTop: '1px solid var(--border)' }}>
      <div className="container">
        <div style={{ maxWidth: '720px', marginBottom: '2rem' }}>
          <span className="eyebrow">All-Inclusive Flat Brackets</span>
          <h2 className="section-title">No Hidden Per-Module Upsells</h2>
          <p className="text-lead">
            Unlike legacy Indian HR tools that charge extra for biometric sync, recruitment, or performance reviews, every core module is built in.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
          {[
            { title: 'Included in Starter (≤25 Staff)', desc: 'Full Payroll, EPF ECR, ESIC, State PT, TDS, Form 16, ESS Portal, Leave & Attendance, and NEFT Bank Exports.' },
            { title: 'Included in Growth (≤100 Staff)', desc: 'Everything in Starter + Biometric ADMS Sync, Recruitment (ATS), Appraisals & OKRs, Assets, Loans & Saturation Deductions.' },
            { title: 'Included in Scale (101–500 Staff)', desc: 'Everything in Growth + Multi-Branch/Entity Setup, Custom RBAC Workflows, Dedicated IST Account Manager, and 48h Migration.' },
          ].map((tier) => (
            <div key={tier.title} className="card" style={{ padding: '1.65rem' }}>
              <h3 style={{ fontSize: '1.12rem', marginBottom: '0.45rem' }}>{tier.title}</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{tier.desc}</p>
            </div>
          ))}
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
      <section className="section" style={{ paddingTop: '4.5rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', alignItems: 'start' }}>
            <div>
              <span className="pill-badge" style={{ marginBottom: '1rem' }}>15-MINUTE LIVE WALKTHROUGH</span>
              <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginBottom: '0.85rem' }}>Book a Flokwise Demo</h1>
              <p className="text-lead" style={{ marginBottom: '2rem' }}>
                See how we migrate your Excel, Keka, or greytHR payroll, biometric devices, and YTD tax history in 48 hours at ₹0 migration cost.
              </p>

              <div className="card" style={{ padding: '1.65rem' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.85rem' }}>What We Cover in 15 Minutes</h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', padding: 0, listStyle: 'none', margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  <li>✓ Importing your current salary structure, loans &amp; YTD TDS</li>
                  <li>✓ Connecting eSSL / ZKTeco biometric devices or GPS geofencing</li>
                  <li>✓ Generating a live EPF ECR, ESIC &amp; HDFC/ICICI NEFT payout sheet</li>
                  <li>✓ Setting up Recruitment, Appraisals, Assets &amp; ESS portal</li>
                </ul>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="card" style={{ padding: '2rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="demo-name">Full Name</label>
                <input id="demo-name" type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Full Name" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="demo-email">Work Email</label>
                <input id="demo-email" type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="hr@company.in" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="demo-company">Company Name</label>
                <input id="demo-company" type="text" className="form-control" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="ScaleLabs India Pvt Ltd" />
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
