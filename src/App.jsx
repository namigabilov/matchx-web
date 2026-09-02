import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import VerifyEmail from "./pages/VerifyEmail";
import TournamentAgreement from "./pages/TournamentAgreement";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <div className="page">
      <NavBar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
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
    </div>
  );
}
