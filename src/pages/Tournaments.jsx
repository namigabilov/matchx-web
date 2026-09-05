import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTournaments } from "../api/client";

const imageFields = ["imageUrl", "image", "url", "path", "fileUrl"];
const getImage = (item, fields = imageFields) => fields.map((field) => item?.[field]).find((value) => typeof value === "string" && value.trim()) || "";
const formatMoney = (value) => {
  if (value === null || value === undefined || value === "") return "Məlumat yoxdur";
  const number = Number(value);
  return Number.isFinite(number) ? `${new Intl.NumberFormat("az-AZ").format(number)} ₼` : String(value);
};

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

  return <article className="mx-tournament-card">
    <Link className="mx-tournament-visual" to={href} aria-label={`${title} turnirinə bax`}>
      {banner && !bannerFailed ? <img src={banner} alt={`${title} banneri`} onError={() => setBannerFailed(true)} /> : <span className="mx-tournament-banner-fallback" role="img" aria-label={`${title} banneri mövcud deyil`}>MX</span>}
      <span className="mx-stage">{tournament.stage || tournament.status || "Turnir"}</span>
      <span className="mx-tournament-logo">{logo && !logoFailed ? <img src={logo} alt={`${title} loqosu`} onError={() => setLogoFailed(true)} /> : <span aria-hidden="true">⚽</span>}</span>
    </Link>
    <div className="mx-tournament-body"><h2><Link to={href}>{title}</Link></h2><div className="mx-registration"><div><span>Qeydiyyat</span><strong>{maxTeams ? `${registered}/${maxTeams} komanda` : `${registered} komanda`}</strong></div><div className="mx-progress" aria-label={`Qeydiyyat ${percentage}% doludur`}><span style={{ width: `${percentage}%` }} /></div></div><dl className="mx-tournament-meta"><div><dt>İştirak haqqı</dt><dd>{formatMoney(tournament.entryFee)}</dd></div><div><dt>Mükafat fondu</dt><dd>{formatMoney(tournament.prizePool)}</dd></div></dl></div>
  </article>;
}

export default function Tournaments() {
  const [state, setState] = useState({ loading: true, items: [], error: false });
  useEffect(() => {
    let active = true;
    getTournaments().then((result) => {
      if (!active) return;
      const items = Array.isArray(result?.data?.data) ? result.data.data : Array.isArray(result?.data) ? result.data : [];
      setState({ loading: false, items, error: !result?.success && !items.length });
    });
    return () => { active = false; };
  }, []);

  return <div className="mx-tournaments-page"><div className="mx-shell"><header className="mx-page-heading"><p className="mx-kicker">Turnirlər</p><h1>Bütün turnirlər</h1><p>MatchX-də keçirilən və elan olunan turnirləri izləyin.</p></header>{state.loading ? <div className="mx-tournaments-grid mx-all-tournaments" aria-label="Turnirlər yüklənir">{Array.from({ length: 6 }, (_, index) => <article className="mx-tournament-card mx-skeleton" key={index}><div className="mx-skeleton-visual" /><div className="mx-skeleton-lines"><span /><span /><span /></div></article>)}</div> : state.items.length ? <div className="mx-tournaments-grid mx-all-tournaments">{state.items.map((tournament, index) => <TournamentCard key={tournament.id || tournament.seoUrl || index} tournament={tournament} />)}</div> : <div className="mx-empty"><strong>{state.error ? "Turnirləri yükləmək mümkün olmadı." : "Hazırda turnir yoxdur."}</strong><p>{state.error ? "Bir qədər sonra yenidən cəhd edin." : "Yeni turnirlər elan olunduqda burada görünəcək."}</p></div>}</div></div>;
}
