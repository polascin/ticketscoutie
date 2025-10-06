import { BrowserRouter as Router, Routes, Route } from "react-router";
import { AuthProvider } from "@getmocha/users-service/react";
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
import Status from "@/react-app/pages/Status";
import LiveMonitoring from "@/react-app/pages/LiveMonitoring";

function AppContent() {
  return (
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
        <Route path="/live-monitoring" element={<LiveMonitoring />} />
        <Route path="/status" element={<Status />} />
      </Routes>
    </Router>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
