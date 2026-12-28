import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ToastProvider } from './components/ToastContext';
import { Preloader } from './components/Preloader';
import { ConsentBanner } from './components/ConsentBanner';
import routes from './routes.json';
import { NotFoundPage } from './pages/NotFoundPage';
import { LoginPage, SignupPage } from './pages/AuthPages';
import {
  ComparePage,
  DocsPage,
  StatusPage,
} from './pages/ResourcePages';
import {
  AttendancePage,
  CoreHrPage,
  DemoPage,
  PayrollPage,
} from './pages/ProductPages';
import {
  DpaPage,
  PrivacyPage,
  RefundPolicyPage,
  SecurityPage,
  TermsPage,
} from './pages/LegalPages';

const ROUTE_META: Record<string, { title: string; description: string }> = routes;

// The home, pricing and contact pages belong to the Astro site, so load them from the server.
const OpenSitePage: React.FC = () => {
  useEffect(() => window.location.reload(), []);
  return null;
};

const RouteSync: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const meta = ROUTE_META[pathname];
    if (!meta) return;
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
          <Route path="/" element={<OpenSitePage />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />

          {/* Clean Official Product Routes */}
          <Route path="/payroll" element={<PayrollPage />} />
          <Route path="/attendance" element={<AttendancePage />} />
          <Route path="/core-hr" element={<CoreHrPage />} />
          <Route path="/pricing" element={<OpenSitePage />} />
          <Route path="/demo" element={<DemoPage />} />

          {/* Clean Official Resource Routes */}
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="/status" element={<StatusPage />} />
          <Route path="/contact" element={<OpenSitePage />} />

          {/* Clean Official Auth Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* Clean Official Legal Routes */}
          <Route path="/security" element={<SecurityPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/refund-policy" element={<RefundPolicyPage />} />
          <Route path="/dpa" element={<DpaPage />} />

          {/* Legacy .html Redirects */}
          <Route path="/pages/product/payroll.html" element={<Navigate to="/payroll" replace />} />
          <Route path="/pages/product/attendance.html" element={<Navigate to="/attendance" replace />} />
          <Route path="/pages/product/core-hr.html" element={<Navigate to="/core-hr" replace />} />
          <Route path="/pages/product/pricing.html" element={<Navigate to="/pricing" replace />} />
          <Route path="/pages/product/demo.html" element={<Navigate to="/demo" replace />} />
          <Route path="/pages/resources/compare.html" element={<Navigate to="/compare" replace />} />
          <Route path="/pages/resources/docs.html" element={<Navigate to="/docs" replace />} />
          <Route path="/pages/resources/status.html" element={<Navigate to="/status" replace />} />
          <Route path="/pages/resources/contact.html" element={<Navigate to="/contact" replace />} />
          <Route path="/pages/auth/login.html" element={<Navigate to="/login" replace />} />
          <Route path="/pages/auth/signup.html" element={<Navigate to="/signup" replace />} />
          <Route path="/pages/legal/security.html" element={<Navigate to="/security" replace />} />
          <Route path="/pages/legal/privacy.html" element={<Navigate to="/privacy" replace />} />
          <Route path="/pages/legal/terms.html" element={<Navigate to="/terms" replace />} />
          <Route path="/pages/legal/refund-policy.html" element={<Navigate to="/refund-policy" replace />} />
          <Route path="/pages/legal/dpa.html" element={<Navigate to="/dpa" replace />} />

          {/* Fallback */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <ConsentBanner />
      </ToastProvider>
    </BrowserRouter>
  );
};

export default App;
