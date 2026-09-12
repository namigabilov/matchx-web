import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-inner mx-footer-inner">
        <div><strong>MatchX</strong><span>© {year} MatchX. Bütün hüquqlar qorunur.</span></div>
        <nav className="footer-legal" aria-label="Sayt xəritəsi">
          <a href="https://app.matchx.az">Ana səhifə</a><a href="https://app.matchx.az/tournaments">Turnirlər</a><a href="https://app.matchx.az/teams">Komandalar</a>
          <a href="mailto:support@matchx.az">Əlaqə</a><Link to="/legal">Haqqımızda</Link><Link to="/privacy-policy">Məxfilik Siyasəti</Link><Link to="/delete-account">Hesabın Silinməsi</Link><Link to="/legal/cookie-policy">Cookie Siyasəti</Link><Link to="/legal/terms">İstifadəçi Şərtləri</Link><Link to="/legal/tournament-rules">Turnir Qaydaları</Link><Link to="/legal/advertising-terms">Reklam Şərtləri</Link>
        </nav>
      </div>
    </footer>
  );
}
