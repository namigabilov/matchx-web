import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Tournaments from "./pages/Tournaments";
import TournamentDetail from "./pages/TournamentDetail";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import DeleteAccount from "./pages/DeleteAccount";
import Legal from "./pages/Legal";
import LegalPlaceholderPage from "./pages/LegalPlaceholderPage";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import VerifyEmail from "./pages/VerifyEmail";
import TournamentAgreement from "./pages/TournamentAgreement";
import NotFound from "./pages/NotFound";
import PageMetadata from "./components/PageMetadata";
import CookieConsentBanner from "./components/CookieConsentBanner";
import {
  advertisingTermsDocument,
  cookiePolicyDocument,
  organizerAgreementDocument,
  tournamentRulesDocument,
  userTermsDocument,
} from "./data/legalDocuments";

export default function App() {
  return (
    <div className="page">
      <PageMetadata />
      <NavBar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tournaments" element={<Tournaments />} />
          <Route path="/tournaments/:tournamentId" element={<TournamentDetail />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/delete-account" element={<DeleteAccount />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/legal/terms" element={<LegalPlaceholderPage document={userTermsDocument} />} />
          <Route path="/legal/organizer-agreement" element={<LegalPlaceholderPage document={organizerAgreementDocument} />} />
          <Route path="/legal/advertising-terms" element={<LegalPlaceholderPage document={advertisingTermsDocument} />} />
          <Route path="/legal/cookie-policy" element={<LegalPlaceholderPage document={cookiePolicyDocument} />} />
          <Route path="/legal/tournament-rules" element={<LegalPlaceholderPage document={tournamentRulesDocument} />} />
          <Route path="/forgot-pass" element={<ForgotPassword />} />
          {/* "/reset" backend-in e-poçtla göndərdiyi keçidlə eynidir, dəyişmə */}
          <Route path="/reset" element={<ResetPassword />} />
          <Route path="/verify" element={<VerifyEmail />} />

          <Route
            path="/tournament-agreement/:token"
            element={<TournamentAgreement />}
          />
          <Route path="*" element={<NotFound />} />

          {/* Yeni səhifə əlavə etmək üçün buraya bir <Route> sətri əlavə et. */}
        </Routes>
      </main>
      <Footer />
      <CookieConsentBanner />
    </div>
  );
}
