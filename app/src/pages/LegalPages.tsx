import React from 'react';
import { Layout } from '../components/Layout';
import { IndiaFlag } from '../components/IndiaFlag';

export const SecurityPage: React.FC = () => (
  <Layout>
    <section className="section" style={{ paddingTop: '4.5rem' }}>
      <div className="container" style={{ maxWidth: '880px' }}>
        <span className="pill-badge" style={{ marginBottom: '1rem' }}>
          <IndiaFlag width={16} height={11} />
          SECURITY &amp; INDIAN DATA RESIDENCY
        </span>
        <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginBottom: '1rem' }}>
          Hosted in Bengaluru (BLR1) with AES-256 Encryption
        </h1>
        <p className="text-lead" style={{ marginBottom: '2rem' }}>
          Your employee PAN, Aadhaar, UAN, and salary records never leave Indian cloud regions.
        </p>
        <div className="faq-list">
          <details className="faq-item" open>
            <summary>ISO 27001 &amp; SOC 2 Aligned Security Controls</summary>
            <p>Flokwise is architected around role-based access control (RBAC), TLS 1.3 in transit, AES-256 encryption at rest, and immutable audit logs on all salary revisions and bank file exports.</p>
          </details>
          <details className="faq-item">
            <summary>DPDP Act 2023 Readiness</summary>
            <p>Built-in employee consent tracking, data retention policies, and right-to-correction workflows aligned with India&apos;s Digital Personal Data Protection Act.</p>
          </details>
        </div>
      </div>
    </section>
  </Layout>
);

export const PrivacyPage: React.FC = () => (
  <Layout>
    <section className="section" style={{ paddingTop: '4.5rem' }}>
      <div className="container" style={{ maxWidth: '860px' }}>
        <span className="pill-badge" style={{ marginBottom: '1rem' }}>PRIVACY POLICY</span>
        <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginBottom: '1rem' }}>Privacy Policy</h1>
        <p className="text-lead" style={{ marginBottom: '2rem' }}>
          Effective Date: April 1, 2026 &middot; Governed by the Digital Personal Data Protection Act, 2023 (India).
        </p>
        <div className="card" style={{ padding: '2rem', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
          <p style={{ marginBottom: '1rem' }}>
            Flokwise processes payroll, attendance, and statutory compliance data solely on behalf of your organization (the Data Fiduciary) in accordance with Indian law.
          </p>
          <p>
            All production databases are hosted in Bengaluru (BLR1), India. We never sell or share employee PII with third-party advertisers.
          </p>
        </div>
      </div>
    </section>
  </Layout>
);

export const TermsPage: React.FC = () => (
  <Layout>
    <section className="section" style={{ paddingTop: '4.5rem' }}>
      <div className="container" style={{ maxWidth: '880px' }}>
        <span className="pill-badge" style={{ marginBottom: '1rem' }}>TERMS OF SERVICE</span>
        <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginBottom: '1rem' }}>Terms of Service</h1>
        <p className="text-lead" style={{ marginBottom: '2rem' }}>
          Governing your use of Flokwise HR, Payroll, and Indian Statutory Compliance software.
        </p>

        <div className="faq-list">
          <details className="faq-item" open>
            <summary>1. Continuous Auto-Updates for Indian Government Laws</summary>
            <p>Flokwise continuously updates tax slabs, EPF/ESIC thresholds, and state Professional Tax rules in line with Union Budgets and state gazette notifications.</p>
          </details>
          <details className="faq-item">
            <summary>2. Subscription &amp; GST Billing</summary>
            <p>Each plan (Starter, Growth, Scale) is billed as a base price that includes a set number of employees, a published rate for each additional active employee, and 18% GST (SAC 998314) via Cashfree Payments. You may cancel or switch plans anytime.</p>
          </details>
          <details className="faq-item">
            <summary>3. Data Ownership &amp; Export</summary>
            <p>You retain 100% ownership of your employee and payroll records and may export complete Excel/CSV/PDF archives at any time.</p>
          </details>
        </div>
      </div>
    </section>
  </Layout>
);

export const RefundPolicyPage: React.FC = () => (
  <Layout>
    <section className="section" style={{ paddingTop: '4.5rem' }}>
      <div className="container" style={{ maxWidth: '860px' }}>
        <span className="pill-badge" style={{ marginBottom: '1rem' }}>REFUND &amp; CANCELLATION</span>
        <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginBottom: '1rem' }}>Refund Policy</h1>
        <p className="text-lead" style={{ marginBottom: '2rem' }}>
          Transparent cancellation and 14-day risk-free trial policy.
        </p>
        <div className="card" style={{ padding: '2rem', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
          <p style={{ marginBottom: '1rem' }}>
            Every new Flokwise workspace includes a full-featured 14-day free trial with no credit card required.
          </p>
          <p>
            For annual plans paid via Cashfree, you may request a full refund within 14 days of initial purchase if you have not yet completed a live payroll disbursal. Contact support@flokwise.in with your GST invoice number.
          </p>
        </div>
      </div>
    </section>
  </Layout>
);

export const DpaPage: React.FC = () => (
  <Layout>
    <section className="section" style={{ paddingTop: '4.5rem' }}>
      <div className="container" style={{ maxWidth: '860px' }}>
        <span className="pill-badge" style={{ marginBottom: '1rem' }}>DATA PROCESSING ADDENDUM</span>
        <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginBottom: '1rem' }}>Data Processing Addendum (DPA)</h1>
        <p className="text-lead" style={{ marginBottom: '2rem' }}>
          DPDP Act 2023 &amp; ISO 27001 processor commitments for Indian employers.
        </p>
        <div className="card" style={{ padding: '2rem', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
          <p>
            Flokwise acts strictly as a Data Processor on instructions from the Customer (Data Fiduciary), maintaining Bengaluru (BLR1) residency, AES-256 encryption, and 72-hour incident notification SLAs.
          </p>
        </div>
      </div>
    </section>
  </Layout>
);
