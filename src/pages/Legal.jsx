import { Link } from "react-router-dom";
import { LegalDocumentSeo } from "../components/LegalDocumentLayout";
import { legalDocumentRegistry } from "../data/legalDocuments";

const publishedDocuments = legalDocumentRegistry.filter((document) => document.path);

export default function Legal() {
  return (
    <main className="legal-page legal-hub-page">
      <LegalDocumentSeo
        title="MatchX və SmartStat hüquqi məlumatı"
        description="MatchX və SmartStat əməkdaşlığı ilə bağlı hüquqi məlumatlar."
      />
      <div className="legal-container">
        <header className="legal-hero legal-hub-hero">
          <div className="legal-label">
            <span aria-hidden="true" />
            Hüquqi məlumat
          </div>
          <h1>MatchX <span>Legal</span></h1>
          <p>
            MatchX və SmartStat əməkdaşlığı ilə bağlı tətbiq olunan hüquqi sənədləri burada tapa bilərsiniz.
          </p>
        </header>

        <nav className="legal-document-list" aria-label="MatchX legal documents">
          {publishedDocuments.map((document) => (
            <Link className="legal-document-card" key={document.type} to={document.path}>
              <div>
                <span className="legal-document-audience">{document.audienceLabel}</span>
                <h2>{document.title}</h2>
                <p>{document.hubDescription || document.description}</p>
              </div>
              <span className="legal-document-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
