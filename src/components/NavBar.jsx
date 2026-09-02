import { useState } from "react";
import { NavLink } from "react-router-dom";
import logoUrl from "../media/Logo.png";

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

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
            <NavLink
              to="/forgot-pass"
              onClick={closeMenu}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Şifrəni unutdum
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/privacy-policy"
              onClick={closeMenu}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Məxfilik siyasəti
            </NavLink>
          </li>
        </ul>
      </div>
    </header>
  );
}
