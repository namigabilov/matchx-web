import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-inner mx-footer-inner">
        <div><strong>MatchX × SmartStat</strong><span>© {year} MatchX. SmartStat ilə tərəfdaşlıqda.</span></div>
        <nav className="footer-legal" aria-label="Sayt xəritəsi">
<<<<<<< HEAD
          <a href="https://app.matchx.az">Ana səhifə</a><a href="https://app.matchx.az/tournaments">Turnirlər</a><a href="https://app.matchx.az/teams">Komandalar</a>
          <a href="mailto:support@matchx.az">Əlaqə</a><Link to="/legal">Haqqımızda</Link><Link to="/privacy-policy">Məxfilik Siyasəti</Link><Link to="/delete-account">Hesabın Silinməsi</Link><Link to="/legal/cookie-policy">Cookie Siyasəti</Link><Link to="/legal/terms">İstifadəçi Şərtləri</Link><Link to="/legal/tournament-rules">Turnir Qaydaları</Link><Link to="/legal/advertising-terms">Reklam Şərtləri</Link>
=======
          <a href="https://smartstat.tech" target="_blank" rel="noopener noreferrer">SmartStat</a><a href="mailto:support@matchx.az">Əlaqə</a><Link to="/legal">Hüquqi məlumat</Link><Link to="/privacy-policy">Məxfilik siyasəti</Link><Link to="/legal/tournament-rules">Turnir qaydaları</Link>
>>>>>>> 4d3c76c (finish)
        </nav>
      </div>
    </footer>
  );
}
