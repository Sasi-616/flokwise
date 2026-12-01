import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ToastProvider } from './components/ToastContext';
import { Preloader } from './components/Preloader';
import { HomePage } from './pages/HomePage';
import { LoginPage, SignupPage } from './pages/AuthPages';
import {
  ComparePage,
  ContactPage,
  CtcCalculatorPage,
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

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Preloader />
        <ScrollToTop />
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
          <Route path="/pages/resources/ctc-calculator.html" element={<CtcCalculatorPage />} />
          <Route path="/ctc-calculator" element={<CtcCalculatorPage />} />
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
      </ToastProvider>
    </BrowserRouter>
  );
};

export default App;
