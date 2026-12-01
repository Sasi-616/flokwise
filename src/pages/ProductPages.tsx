import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { IndiaFlag } from '../components/IndiaFlag';
import { ChevronCircle } from '../components/ChevronCircle';
import { PricingRoiSection } from '../components/PricingRoiSection';
import { useToast } from '../components/ToastContext';

export const PayrollPage: React.FC = () => (
  <Layout>
    <section className="section" style={{ paddingTop: '4.5rem' }}>
      <div className="container">
        <span className="pill-badge" style={{ marginBottom: '1rem' }}>
          <IndiaFlag width={16} height={11} />
          AUTOMATED INDIAN PAYROLL &amp; COMPLIANCE
        </span>
        <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', maxWidth: '860px', marginBottom: '1rem' }}>
          One-click payroll with auto-updated Indian Govt. rules.
        </h1>
        <p className="text-lead" style={{ maxWidth: '680px', marginBottom: '2.5rem' }}>
          Flokwise computes EPF, ESIC, 28+ state Professional Tax slabs, and New/Old Regime TDS automatically, then exports bank-ready NEFT payout files.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
          {[
            { code: 'EPF ECR', title: '12% + 12% Provident Fund', desc: 'Generates TRRN-ready #~# delimited ECR text files with automatic ₹15,000 wage-cap options.' },
            { code: 'ESIC', title: '0.75% + 3.25% ESIC', desc: 'Applies ESIC automatically for gross wages ≤ ₹21,000/month and exports challan-ready sheets.' },
            { code: 'PT SLABS', title: '28+ State PT Rules', desc: 'Handles Karnataka, Maharashtra (₹300 Feb rule), Tamil Nadu, Telangana, and West Bengal slabs.' },
            { code: 'TDS & 16', title: 'Section 192 & Form 16', desc: 'Supports FY 2025–26 New Regime slabs, ₹75,000 standard deduction, and Part A/B Form 16.' },
          ].map((item) => (
            <div key={item.code} className="card" style={{ padding: '1.75rem' }}>
              <span className="pill-badge" style={{ marginBottom: '1rem' }}>{item.code}</span>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{item.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{item.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/pages/auth/signup.html" className="btn btn-primary">Start 14-Day Free Trial</Link>
          <Link to="/pages/resources/ctc-calculator.html" className="btn btn-secondary">Try CTC Calculator</Link>
        </div>
      </div>
    </section>
  </Layout>
);

export const AttendancePage: React.FC = () => (
  <Layout>
    <section className="section" style={{ paddingTop: '4.5rem' }}>
      <div className="container">
        <span className="pill-badge" style={{ marginBottom: '1rem' }}>BIOMETRIC &amp; GPS ATTENDANCE</span>
        <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', maxWidth: '820px', marginBottom: '1rem' }}>
          Sync eSSL, ZKTeco, Hikvision &amp; mobile GPS directly to payroll.
        </h1>
        <p className="text-lead" style={{ maxWidth: '680px', marginBottom: '2.5rem' }}>
          No more manual CSV imports on the 29th. Biometric logs, overtime hours, and approved leave deductions flow into salary calculations automatically.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
          {[
            { title: 'Cloud Biometric Push', desc: 'Native ADMS push support for eSSL, ZKTeco, and Hikvision terminals with 30-second sync.' },
            { title: 'Geo-Fenced Mobile Punch', desc: 'Restrict field or hybrid check-ins to custom office radiuses with selfie verification.' },
            { title: 'Shift & Overtime Engine', desc: 'Configure rotational shifts, grace periods, half-day thresholds, and 1.5x/2x overtime multipliers.' },
          ].map((card) => (
            <div key={card.title} className="card" style={{ padding: '1.75rem' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{card.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export const CoreHrPage: React.FC = () => (
  <Layout>
    <section className="section" style={{ paddingTop: '4.5rem' }}>
      <div className="container">
        <span className="pill-badge" style={{ marginBottom: '1rem' }}>CORE HR &amp; EMPLOYEE SELF-SERVICE</span>
        <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', maxWidth: '820px', marginBottom: '1rem' }}>
          Clean employee records, onboarding, and self-service.
        </h1>
        <p className="text-lead" style={{ maxWidth: '680px', marginBottom: '2.5rem' }}>
          Give employees instant access to monthly payslips, Form 16, leave balances, and tax investment declarations without pinging HR.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
          {[
            { title: 'Digital Onboarding', desc: 'Collect PAN, Aadhaar, UAN, ESIC, and bank IFSC details with automated validation.' },
            { title: 'Leave & Holiday Calendars', desc: 'State-wise holiday calendars, earned/casual/sick leave accruals, and Slack/email approvals.' },
            { title: 'Exit & F&F Settlement', desc: 'Automated Full & Final settlement computing notice pay, leave encashment, and gratuity.' },
          ].map((card) => (
            <div key={card.title} className="card" style={{ padding: '1.75rem' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{card.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export const PricingPage: React.FC = () => (
  <Layout>
    <div style={{ paddingTop: '2rem' }}>
      <PricingRoiSection />
    </div>
  </Layout>
);

export const DemoPage: React.FC = () => {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [teamSize, setTeamSize] = useState('16-50');
  const [booked, setBooked] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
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
        <div className="container" style={{ maxWidth: '720px' }}>
          <span className="pill-badge" style={{ marginBottom: '1rem' }}>15-MINUTE LIVE WALKTHROUGH</span>
          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginBottom: '0.85rem' }}>Book a Flokwise Demo</h1>
          <p className="text-lead" style={{ marginBottom: '2rem' }}>
            See how we migrate your Excel, Keka, or greytHR payroll data in 48 hours at zero extra cost.
          </p>

          <form onSubmit={handleSubmit} className="card" style={{ padding: '2rem' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="demo-name">Full Name</label>
              <input id="demo-name" type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} placeholder="Vikramaditya Nair" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="demo-email">Work Email</label>
              <input id="demo-email" type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="vikram@company.in" />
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
      </section>
    </Layout>
  );
};
