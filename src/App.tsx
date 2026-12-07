import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ToastProvider } from './components/ToastContext';
import { Preloader } from './components/Preloader';
import { ConsentBanner } from './components/ConsentBanner';
import { HomePage } from './pages/HomePage';
import { LoginPage, SignupPage } from './pages/AuthPages';
import {
  ComparePage,
  ContactPage,
  DocsPage,
  StatusPage,
} from './pages/ResourcePages';
import {
  AttendancePage,
  CoreHrPage,
  DemoPage,
  PayrollPage,
  PricingPage,
} from './pages/ProductPages';
import {
  DpaPage,
  PrivacyPage,
  RefundPolicyPage,
  SecurityPage,
  TermsPage,
} from './pages/LegalPages';

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Flokwise — Indian Payroll, Attendance & HR at a Flat Monthly Price',
    description: 'Run 100% compliant Indian payroll (EPF, ESIC, PT, TDS), biometric & GPS attendance, and bank NEFT payouts in 5 minutes. Flat monthly pricing from ₹1,299/mo.',
  },
  '/pages/product/payroll.html': {
    title: 'Indian Payroll, EPF ECR, ESIC, PT & TDS Engine — Flokwise',
    description: 'Automate CTC structures, allowances, loans, saturation deductions, EPF ECR, ESIC, 28+ state PT slabs, and HDFC/ICICI/SBI NEFT bank payouts.',
  },
  '/pages/product/attendance.html': {
    title: 'Biometric ADMS, GPS Attendance, Timesheets & Leave — Flokwise',
    description: 'Sync eSSL, ZKTeco & Hikvision biometric devices, GPS/Wi-Fi punches, project timesheets, and leave approval workflows directly into payroll.',
  },
  '/pages/product/core-hr.html': {
    title: 'Core HR, Recruitment (ATS), Appraisals & Assets — Flokwise',
    description: 'Complete employee lifecycle HRMS: org hierarchy, ATS hiring pipeline, KPIs, OKR goals, company asset tracking, and F&F exit settlements.',
  },
  '/pages/product/pricing.html': {
    title: 'Flat-Bracket Pricing & ROI Calculator — Flokwise',
    description: 'Flat monthly Indian HR & Payroll pricing starting at ₹1,299/mo (≤25 staff), ₹2,999/mo (≤100 staff), and ₹5,999/mo (101–500 staff).',
  },
  '/pages/product/demo.html': {
    title: 'Book a 15-Minute Demo & 48-Hour Migration — Flokwise',
    description: 'Migrate from Excel, Keka, or greytHR in 48 hours at ₹0 migration cost with full YTD TDS & EPF history.',
  },
  '/pages/resources/compare.html': {
    title: 'Flokwise vs Keka, greytHR & Zoho Payroll (18-Point Matrix)',
    description: 'Detailed side-by-side comparison of flat-bracket pricing, Indian statutory compliance, biometric sync, and support SLAs.',
  },
  '/pages/resources/docs.html': {
    title: 'Documentation & Indian Compliance Guides — Flokwise',
    description: 'Step-by-step guides for EPF ECR generation, eSSL/ZKTeco ADMS setup, state Professional Tax, and NEFT bank templates.',
  },
  '/pages/resources/status.html': {
    title: 'System Status & Service Availability — Flokwise',
    description: 'Live status for Flokwise marketing, documentation, sandbox API, and Bengaluru (BLR1) infrastructure.',
  },
  '/pages/resources/contact.html': {
    title: 'Contact Sales & Bengaluru Support — Flokwise',
    description: 'Reach Flokwise Indian payroll and migration specialists at support@flokwise.com.',
  },
  '/pages/auth/login.html': {
    title: 'Sign In to Your Workspace — Flokwise',
    description: 'Sign in to your Flokwise Indian payroll, attendance, and HRMS workspace.',
  },
  '/pages/auth/signup.html': {
    title: 'Start Your 14-Day Free Trial — Flokwise',
    description: 'Create your Flokwise workspace with zero credit card required or activate an annual bracket with GST invoicing.',
  },
  '/pages/legal/security.html': {
    title: 'Security & Bengaluru (BLR1) Data Residency — Flokwise',
    description: 'AES-256 encryption, TLS 1.3, RBAC controls, and Indian data residency in Bengaluru (BLR1).',
  },
  '/pages/legal/privacy.html': {
    title: 'Privacy Policy & DPDP Act 2023 Notice — Flokwise',
    description: 'How Flokwise processes payroll and HR data in alignment with India’s Digital Personal Data Protection Act, 2023.',
  },
  '/pages/legal/terms.html': {
    title: 'Terms of Service — Flokwise',
    description: 'Terms governing Flokwise HR, Payroll, and Indian Statutory Compliance subscriptions.',
  },
  '/pages/legal/refund-policy.html': {
    title: 'Refund & Cancellation Policy — Flokwise',
    description: '14-day free trial and transparent cancellation/refund policy for Flokwise subscriptions.',
  },
  '/pages/legal/dpa.html': {
    title: 'Data Processing Addendum (DPA) — Flokwise',
    description: 'DPDP Act 2023 Data Processor commitments for Indian employers using Flokwise.',
  },
};

const RouteSync: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const meta = ROUTE_META[pathname] || ROUTE_META['/'];
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const canonicalUrl = `https://flokwise.in${pathname === '/' ? '/' : pathname}`;
    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    const ogUrlEl = document.querySelector('meta[property="og:url"]');
    if (ogUrlEl) ogUrlEl.setAttribute('content', canonicalUrl);
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Preloader />
        <RouteSync />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/index.html" element={<HomePage />} />

          {/* Product */}
          <Route path="/pages/product/payroll.html" element={<PayrollPage />} />
          <Route path="/payroll" element={<PayrollPage />} />
          <Route path="/pages/product/attendance.html" element={<AttendancePage />} />
          <Route path="/attendance" element={<AttendancePage />} />
          <Route path="/pages/product/core-hr.html" element={<CoreHrPage />} />
          <Route path="/core-hr" element={<CoreHrPage />} />
          <Route path="/pages/product/pricing.html" element={<PricingPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/pages/product/demo.html" element={<DemoPage />} />
          <Route path="/demo" element={<DemoPage />} />

          {/* Resources */}
          <Route path="/pages/resources/compare.html" element={<ComparePage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/pages/resources/docs.html" element={<DocsPage />} />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="/pages/resources/status.html" element={<StatusPage />} />
          <Route path="/status" element={<StatusPage />} />
          <Route path="/pages/resources/contact.html" element={<ContactPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Auth */}
          <Route path="/pages/auth/login.html" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/pages/auth/signup.html" element={<SignupPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* Legal */}
          <Route path="/pages/legal/security.html" element={<SecurityPage />} />
          <Route path="/security" element={<SecurityPage />} />
          <Route path="/pages/legal/privacy.html" element={<PrivacyPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/pages/legal/terms.html" element={<TermsPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/pages/legal/refund-policy.html" element={<RefundPolicyPage />} />
          <Route path="/refund-policy" element={<RefundPolicyPage />} />
          <Route path="/pages/legal/dpa.html" element={<DpaPage />} />
          <Route path="/dpa" element={<DpaPage />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ConsentBanner />
      </ToastProvider>
    </BrowserRouter>
  );
};

export default App;
