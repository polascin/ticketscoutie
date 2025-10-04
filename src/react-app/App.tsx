import { BrowserRouter as Router, Routes, Route } from "react-router";
import { AuthProvider } from "@getmocha/users-service/react";
import { usePerformanceMonitoring, useCriticalResourceLoading, ResourceHints } from "@/react-app/components/Performance";

import { preloadCriticalResources, useLazyLoading, useWebVitals, injectCriticalCSS } from "@/react-app/components/EnhancedSEO";
import HomePage from "@/react-app/pages/Home";
import Dashboard from "@/react-app/pages/Dashboard";
import AuthCallback from "@/react-app/pages/AuthCallback";
import AdminPanel from "@/react-app/pages/AdminPanel";
import Register from "@/react-app/pages/Register";
import Login from "@/react-app/pages/Login";
import Profile from "@/react-app/pages/Profile";
import Pricing from "@/react-app/pages/Pricing";
import TermsOfService from "@/react-app/pages/TermsOfService";
import PrivacyPolicy from "@/react-app/pages/PrivacyPolicy";
import Disclaimer from "@/react-app/pages/Disclaimer";
import GDPRCompliance from "@/react-app/pages/GDPRCompliance";
import DataProcessingAgreement from "@/react-app/pages/DataProcessingAgreement";
import CookiePolicy from "@/react-app/pages/CookiePolicy";
import AcceptableUsePolicy from "@/react-app/pages/AcceptableUsePolicy";
import LegalNotices from "@/react-app/pages/LegalNotices";
import PaymentSuccess from "@/react-app/pages/PaymentSuccess";
import PaymentFailure from "@/react-app/pages/PaymentFailure";
import EmailVerification from "@/react-app/pages/EmailVerification";

export default function App() {
  // Performance monitoring and optimization
  usePerformanceMonitoring();
  useCriticalResourceLoading();
  useLazyLoading();
  useWebVitals();

  // Inject critical CSS for above-the-fold content
  const criticalCSS = `
    .hero-section { font-display: swap; }
    .logo-container img { will-change: transform; }
    .match-card { contain: layout style paint; }
    .lazy { opacity: 0; transition: opacity 0.3s; }
    .lazy-loaded { opacity: 1; }
  `;
  injectCriticalCSS(criticalCSS);
  
  // Preload critical resources
  preloadCriticalResources();

  return (
    <>
      <ResourceHints />
      <AuthProvider>
        <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/gdpr" element={<GDPRCompliance />} />
          <Route path="/data-processing" element={<DataProcessingAgreement />} />
          <Route path="/cookies" element={<CookiePolicy />} />
          <Route path="/acceptable-use" element={<AcceptableUsePolicy />} />
          <Route path="/legal-notices" element={<LegalNotices />} />
          <Route path="/payment/success" element={<PaymentSuccess />} />
          <Route path="/payment/failure" element={<PaymentFailure />} />
          <Route path="/verify-email" element={<EmailVerification />} />
        </Routes>
        </Router>
      </AuthProvider>
      
    </>
  );
}
