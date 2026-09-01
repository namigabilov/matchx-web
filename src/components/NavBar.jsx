import { NavLink } from "react-router-dom";

export default function NavBar() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <NavLink to="/" className="wordmark">
          MatchX
        </NavLink>
        <ul className="nav-links">
          <li>
            <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
              Ana səhifə
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/forgot-pass"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Şifrəni unutdum
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/privacy-policy"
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
