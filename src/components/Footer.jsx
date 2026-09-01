import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span>© {year} MatchX</span>
        <Link to="/privacy-policy">Məxfilik siyasəti</Link>
      </div>
    </footer>
  );
}
