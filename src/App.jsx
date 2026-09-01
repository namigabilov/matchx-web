import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import TournamentAgreement from "./pages/TournamentAgreement";

export default function App() {
  return (
    <div className="page">
      <NavBar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privarcy-policy" element={<PrivacyPolicy />} />
          <Route path="/forgot-pass" element={<ForgotPassword />} />
          {/* "/reset" backend-in e-poçtla göndərdiyi keçidlə eynidir, dəyişmə */}
          <Route path="/reset" element={<ResetPassword />} />

          <Route path="/tournamnet-agreement" element={<TournamentAgreement />} />

          {/* Yeni səhifə əlavə etmək üçün buraya bir <Route> sətri əlavə et. */}
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
