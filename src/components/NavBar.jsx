import { useState } from "react";
import { NavLink } from "react-router-dom";
import logoUrl from "../media/Logo.png";
import { legalDocumentRegistry } from "../data/legalDocuments";

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLegalMenuOpen, setIsLegalMenuOpen] = useState(false);
  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsLegalMenuOpen(false);
  };

  return (
    <header className="nav">
      <div className="nav-inner">
        <NavLink to="/" className="wordmark" onClick={closeMenu}>
          <img src={logoUrl} alt="MatchX" />
          <span>MatchX</span>
        </NavLink>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          aria-label={isMenuOpen ? "Menyunu bağla" : "Menyunu aç"}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <ul id="primary-navigation" className={`nav-links ${isMenuOpen ? "is-open" : ""}`}>
          <li>
            <NavLink to="/" end onClick={closeMenu} className={({ isActive }) => (isActive ? "active" : "")}>
              Ana səhifə
            </NavLink>
          </li>
          <li>
            <NavLink to="/tournaments" onClick={closeMenu} className={({ isActive }) => (isActive ? "active" : "")}>
              Turnirlər
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/forgot-pass"
              onClick={closeMenu}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Şifrəni unutdum
            </NavLink>
          </li>
          <li className="nav-legal">
            <button
              className="nav-legal-toggle"
              type="button"
              aria-expanded={isLegalMenuOpen}
              aria-controls="legal-navigation"
              onClick={() => setIsLegalMenuOpen((open) => !open)}
            >
              Məxfilik siyasəti
              <span aria-hidden="true">▾</span>
            </button>
            {isLegalMenuOpen && (
              <ul id="legal-navigation" className="nav-legal-menu" aria-label="Hüquqi sənədlər">
                <li>
                  <NavLink to="/legal" onClick={closeMenu}>
                    Hüquqi sənədlər
                  </NavLink>
                </li>
                {legalDocumentRegistry
                  .filter((document) => document.path)
                  .map((document) => (
                    <li key={document.type}>
                      <NavLink
                        to={document.path}
                        onClick={closeMenu}
                        className={({ isActive }) => (isActive ? "active" : "")}
                      >
                        {document.title}
                      </NavLink>
                    </li>
                  ))}
              </ul>
            )}
          </li>
        </ul>
      </div>
    </header>
  );
}
