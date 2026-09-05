import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getNextAd, getTournaments, searchUsers, subscribeToNewsletter } from "../api/client";

const appUrl = "https://app.matchx.az";
const imageFields = ["imageUrl", "image", "url", "path", "fileUrl"];

function getImage(item, fields = imageFields) {
  return fields.map((field) => item?.[field]).find((value) => typeof value === "string" && value.trim()) || "";
}

function formatMoney(value) {
  if (value === null || value === undefined || value === "") return "Məlumat yoxdur";
  const number = Number(value);
  return Number.isFinite(number) ? `${new Intl.NumberFormat("az-AZ").format(number)} ₼` : String(value);
}

function ImageFallback({ className, label }) {
  return <div className={className} role="img" aria-label={label}>MX</div>;
}

function TournamentCard({ tournament }) {
  const [bannerFailed, setBannerFailed] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const banner = getImage(tournament, ["banner", "bannerUrl", "coverImage", "imageUrl"]);
  const logo = getImage(tournament, ["logo", "logoUrl", "logoImage"]);
  const registered = Number(tournament.registered) || 0;
  const maxTeams = Number(tournament.maxTeamCount) || 0;
  const percentage = maxTeams ? Math.min(100, Math.round((registered / maxTeams) * 100)) : 0;
  const title = tournament.title || tournament.name || "Turnir";
  const href = tournament.id ? `/tournaments/${encodeURIComponent(tournament.id)}` : "/tournaments";

  return (
    <article className="mx-tournament-card">
      <Link className="mx-tournament-visual" to={href} aria-label={`${title} turnirinə bax`}>
        {banner && !bannerFailed ? <img src={banner} alt={`${title} banneri`} onError={() => setBannerFailed(true)} /> : <ImageFallback className="mx-tournament-banner-fallback" label={`${title} banneri mövcud deyil`} />}
        <span className="mx-stage">{tournament.stage || tournament.status || "Turnir"}</span>
        <span className="mx-tournament-logo">
          {logo && !logoFailed ? <img src={logo} alt={`${title} loqosu`} onError={() => setLogoFailed(true)} /> : <span aria-hidden="true">⚽</span>}
        </span>
      </Link>
      <div className="mx-tournament-body">
        <h3><Link to={href}>{title}</Link></h3>
        <div className="mx-registration">
          <div><span>Qeydiyyat</span><strong>{maxTeams ? `${registered}/${maxTeams} komanda` : `${registered} komanda`}</strong></div>
          <div className="mx-progress" aria-label={`Qeydiyyat ${percentage}% doludur`}><span style={{ width: `${percentage}%` }} /></div>
        </div>
        <dl className="mx-tournament-meta">
          <div><dt>İştirak haqqı</dt><dd>{formatMoney(tournament.entryFee)}</dd></div>
          <div><dt>Mükafat fondu</dt><dd>{formatMoney(tournament.prizePool)}</dd></div>
        </dl>
      </div>
    </article>
  );
}

function PlayerCard({ player, position }) {
  const [imageFailed, setImageFailed] = useState(false);
  const name = player.fullName || player.userName || "MatchX oyunçusu";
  const initials = name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();

  return <article className="mx-player-card">
    <span className="mx-player-position">{position}</span>
    {player.image && !imageFailed ? <img className="mx-player-avatar" src={player.image} alt={`${name} profil şəkli`} onError={() => setImageFailed(true)} /> : <span className="mx-player-avatar mx-player-avatar-fallback" aria-label={`${name} profil şəkli yoxdur`}>{initials}</span>}
    <div className="mx-player-info"><h3>{name}</h3><p>{player.userName ? `@${player.userName}` : "MatchX oyunçusu"}</p></div>
    <div className="mx-player-goals"><strong>{Number(player.goalCount) || 0}</strong><span>qol</span></div>
  </article>;
}

function TournamentSkeleton() {
  return <article className="mx-tournament-card mx-skeleton" aria-hidden="true"><div className="mx-skeleton-visual" /><div className="mx-skeleton-lines"><span /><span /><span /></div></article>;
}

function Advertisement({ ad }) {
  const [failed, setFailed] = useState(false);
  const image = getImage(ad);
  const href = ad?.redirectUrl || ad?.targetUrl || ad?.link || ad?.websiteUrl;
  if (!image || failed) return null;
  const content = <img src={image} alt={ad?.title || "Sponsorlu reklam"} onError={() => setFailed(true)} />;
  return <aside className="mx-ad" aria-label="Sponsorlu reklam"><span>Reklam</span>{href ? <a href={href} target="_blank" rel="sponsored noopener noreferrer">{content}</a> : content}</aside>;
}

export default function Home() {
  const [tournamentState, setTournamentState] = useState({ loading: true, items: [], error: false });
  const [scorerState, setScorerState] = useState({ loading: true, items: [], error: false });
  const [ad, setAd] = useState(null);
  const [email, setEmail] = useState("");
  const [subscription, setSubscription] = useState({ status: "idle", message: "" });

  useEffect(() => {
    let active = true;
    getTournaments().then((result) => {
      if (!active) return;
      const items = Array.isArray(result?.data?.data) ? result.data.data : Array.isArray(result?.data) ? result.data : [];
      setTournamentState({ loading: false, items, error: !result?.success && !items.length });
    });
    searchUsers({ sort: 1, hasTeam: true, page: 1 }).then((result) => {
      if (!active) return;
      const items = Array.isArray(result?.data?.data) ? result.data.data : [];
      setScorerState({ loading: false, items, error: !result?.success && !items.length });
    });
    getNextAd().then((result) => { if (active && result?.success !== false) setAd(result?.data?.data || result?.data || null); });
    return () => { active = false; };
  }, []);

  async function handleSubscribe(event) {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setSubscription({ status: "error", message: "Düzgün e-poçt ünvanı daxil edin." });
      return;
    }
    setSubscription({ status: "loading", message: "" });
    const result = await subscribeToNewsletter(email.trim());
    if (result?.success) {
      setSubscription({ status: "success", message: result.message || "Abunəliyiniz qeydə alındı." });
      setEmail("");
    } else setSubscription({ status: "error", message: result?.message || result?.errorMessage || "Abunəliyi tamamlamaq mümkün olmadı. Yenidən cəhd edin." });
  }

  return <div className="mx-home">
    <section className="mx-hero" aria-labelledby="home-title">
      <div className="mx-shell mx-hero-grid">
        <div>
          <p className="mx-kicker"><span /> Futbol platforması</p>
          <h1 id="home-title">Futbolun rəqəmsal meydanı.</h1>
          <p className="mx-lead">MatchX komandaları, turnirləri, oyunları və futbol icmasını eyni platformada birləşdirir.</p>
          <div className="mx-actions"><Link className="mx-button mx-button-primary" to="/tournaments">Turnirlərə bax <span aria-hidden="true">→</span></Link><a className="mx-button mx-button-secondary" href={appUrl}>MatchX-ə qoşul</a></div>
        </div>
        <div className="mx-pitch" aria-hidden="true"><div className="mx-pitch-circle" /><div className="mx-pitch-line" /><div className="mx-pitch-label">MATCHDAY <strong>Platformada bütün oyun</strong></div></div>
      </div>
    </section>

    <section className="mx-section mx-shell" aria-labelledby="tournaments-title">
      <div className="mx-section-heading"><div><p className="mx-kicker">Turnirlər</p><h2 id="tournaments-title">Aktiv turnirlər</h2></div><Link className="mx-text-link" to="/tournaments">Hamısına bax <span aria-hidden="true">→</span></Link></div>
      {tournamentState.loading ? <div className="mx-tournaments-grid" aria-label="Turnirlər yüklənir"><TournamentSkeleton /><TournamentSkeleton /><TournamentSkeleton /></div> : tournamentState.items.length ? <div className="mx-tournaments-grid">{tournamentState.items.slice(0, 3).map((tournament, index) => <TournamentCard key={tournament.id || tournament.seoUrl || index} tournament={tournament} />)}</div> : <div className="mx-empty"><strong>{tournamentState.error ? "Turnirləri yükləmək mümkün olmadı." : "Hazırda aktiv turnir yoxdur."}</strong><p>{tournamentState.error ? "Bir qədər sonra yenidən cəhd edin." : "Yeni turnirlər elan olunduqda burada görünəcək."}</p></div>}
    </section>

    <section className="mx-section mx-shell mx-scorers" aria-labelledby="scorers-title">
      <div className="mx-section-heading"><div><p className="mx-kicker">Bombardirlər</p><h2 id="scorers-title">Ən çox qol vuranlar</h2></div><span className="mx-ranking-note">Canlı sıralama</span></div>
      {scorerState.loading ? <div className="mx-player-grid" aria-label="Bombardirlər yüklənir"><div className="mx-player-card mx-player-skeleton" /><div className="mx-player-card mx-player-skeleton" /><div className="mx-player-card mx-player-skeleton" /></div> : scorerState.items.length ? <div className="mx-player-grid">{scorerState.items.slice(0, 3).map((player, index) => <PlayerCard key={player.userName || `${player.fullName}-${index}`} player={player} position={index + 1} />)}</div> : <div className="mx-empty"><strong>{scorerState.error ? "Bombardir sıralamasını yükləmək mümkün olmadı." : "Hələ sıralama məlumatı yoxdur."}</strong></div>}
    </section>

    <div className="mx-shell"><Advertisement ad={ad} /></div>

    <section className="mx-newsletter"><div className="mx-shell mx-newsletter-inner"><div><p className="mx-kicker">MatchX bülleteni</p><h2>MatchX-dən xəbərləri qaçırma.</h2><p>Yeni turnirlər, oyun yenilikləri və futbol icmasından vacib xəbərlər birbaşa e-poçtuna gəlsin.</p></div><form className="mx-subscribe" onSubmit={handleSubscribe} noValidate><label className="sr-only" htmlFor="newsletter-email">E-poçt ünvanı</label><div><input id="newsletter-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="E-poçt ünvanın" autoComplete="email" aria-describedby="subscription-feedback" disabled={subscription.status === "loading"} /><button className="mx-button mx-button-primary" type="submit" disabled={subscription.status === "loading"}>{subscription.status === "loading" ? "Göndərilir…" : "Abunə ol"}</button></div><p id="subscription-feedback" className={`mx-form-message ${subscription.status}`} aria-live="polite">{subscription.message}</p></form></div></section>
  </div>;
}
