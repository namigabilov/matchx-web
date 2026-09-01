export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span>© {year} MatchX</span>
        <a href="/mexfilik-siyaseti">Məxfilik siyasəti</a>
      </div>
    </footer>
  );
}
