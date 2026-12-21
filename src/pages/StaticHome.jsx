const SMARTSTAT_URL = "https://smartstat.tech";

const highlights = [
  ["01", "Turnirlər SmartStat-da", "Turnir elanları, qeydiyyat və bütün yeniliklər üçün SmartStat tətbiqinə və saytına keçin."],
  ["02", "Tək platforma", "Komandalar, oyunlar və nəticələr SmartStat ekosistemində vahid təcrübədə birləşir."],
  ["03", "Rəsmi tərəfdaşlıq", "MatchX turnir təcrübəsi SmartStat-ın tətbiqi və saytı daxilində davam edir."],
];

export default function StaticHome() {
  return <div className="mx-home">
    <section className="mx-hero" aria-labelledby="home-title">
      <div className="mx-shell mx-hero-grid">
        <div>
          <p className="mx-kicker"><span /> SmartStat ilə tərəfdaşlıq</p>
          <h1 id="home-title">Turnirlərinizin yeni ünvanı SmartStat.</h1>
          <p className="mx-lead">MatchX artıq müstəqil turnir platforması kimi fəaliyyət göstərmir. Turnirlər və futbol icması ilə bağlı bütün məlumatlar SmartStat tətbiqində və smartstat.tech saytında təqdim olunur.</p>
          <div className="mx-actions"><a className="mx-button mx-button-primary" href={SMARTSTAT_URL} target="_blank" rel="noopener noreferrer">SmartStat-a keç <span aria-hidden="true">→</span></a></div>
        </div>
        <div className="mx-pitch" aria-hidden="true"><div className="mx-pitch-circle" /><div className="mx-pitch-line" /><div className="mx-pitch-label">SMARTSTAT <strong>Turnirlər bir ünvanda</strong></div></div>
      </div>
    </section>
    <section className="mx-section mx-shell" aria-labelledby="smartstat-title">
      <div className="mx-section-heading"><div><p className="mx-kicker">Yeni istiqamət</p><h2 id="smartstat-title">Bizi SmartStat-da tapın</h2></div></div>
      <div className="mx-player-grid">{highlights.map(([number, title, text]) => <article className="mx-player-card" key={number}><span className="mx-player-position">{number}</span><div className="mx-player-info"><h3>{title}</h3><p>{text}</p></div></article>)}</div>
    </section>
    <section className="mx-newsletter"><div className="mx-shell mx-newsletter-inner"><div><p className="mx-kicker">SmartStat</p><h2>Oyuna qoşulmağa hazırsınız?</h2><p>Aktiv turnirlər, komandalar və oyun məlumatları üçün SmartStat-a daxil olun.</p></div><a className="mx-button mx-button-primary" href={SMARTSTAT_URL} target="_blank" rel="noopener noreferrer">smartstat.tech <span aria-hidden="true">↗</span></a></div></section>
  </div>;
}
