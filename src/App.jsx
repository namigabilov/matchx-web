import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Home from "./pages/StaticHome";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import DeleteAccount from "./pages/DeleteAccount";
import Legal from "./pages/Legal";
import NotFound from "./pages/NotFound";
import PageMetadata from "./components/PageMetadata";
import LegalPlaceholderPage from "./pages/LegalPlaceholderPage";
import { tournamentRulesDocument } from "./data/legalDocuments";

export default function App() {
  return (
    <div className="page">
      <PageMetadata />
      <NavBar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/delete-account" element={<DeleteAccount />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/legal/tournament-rules" element={<LegalPlaceholderPage document={tournamentRulesDocument} />} />
          <Route path="*" element={<NotFound />} />

          {/* Yeni səhifə əlavə etmək üçün buraya bir <Route> sətri əlavə et. */}
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
