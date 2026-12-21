import { useState } from "react";
import { NavLink } from "react-router-dom";
import logoUrl from "../media/Logo.png";
const SMARTSTAT_URL = "https://smartstat.tech";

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
          <span>MatchX <small>× SmartStat</small></span>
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
          <li><a href={SMARTSTAT_URL} target="_blank" rel="noopener noreferrer">SmartStat-a keç</a></li>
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
                <li><NavLink to="/privacy-policy" onClick={closeMenu}>Məxfilik siyasəti</NavLink></li>
                <li><NavLink to="/legal/tournament-rules" onClick={closeMenu}>Turnir qaydaları</NavLink></li>
              </ul>
            )}
          </li>
        </ul>
      </div>
    </header>
  );
}
