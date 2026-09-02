import { Link } from "react-router-dom";
import { legalDocumentRegistry } from "../data/legalDocuments";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span>© {year} MatchX</span>
        <nav className="footer-legal" aria-label="Legal">
          <Link className="footer-legal-title" to="/legal">Legal</Link>
          {legalDocumentRegistry
            .filter((document) => document.path)
            .map((document) => (
              <Link key={document.type} to={document.path}>
                {document.title}
              </Link>
            ))}
        </nav>
      </div>
    </footer>
  );
}
