import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-inner mx-footer-inner">
        <div><strong>MatchX × SmartStat</strong><span>© {year} MatchX. SmartStat ilə tərəfdaşlıqda.</span></div>
        <nav className="footer-legal" aria-label="Sayt xəritəsi">
          <a href="https://smartstat.tech" target="_blank" rel="noopener noreferrer">SmartStat</a><a href="mailto:support@matchx.az">Əlaqə</a><Link to="/legal">Hüquqi məlumat</Link><Link to="/privacy-policy">Məxfilik siyasəti</Link><Link to="/delete-account">Hesabın silinməsi</Link><Link to="/legal/tournament-rules">Turnir qaydaları</Link>
        </nav>
      </div>
    </footer>
  );
}
