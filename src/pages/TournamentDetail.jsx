import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getTournamentById, getTournaments } from "../api/client";

const appUrl = "https://app.matchx.az";
const imageFields = ["imageUrl", "image", "url", "path", "fileUrl"];

function getImage(item, fields = imageFields) {
  return fields.map((field) => item?.[field]).find((value) => typeof value === "string" && value.trim()) || "";
}

function unwrapList(result) {
  return Array.isArray(result?.data?.data) ? result.data.data : Array.isArray(result?.data) ? result.data : [];
}

function cleanHtml(html) {
  if (typeof html !== "string") return "";
  const document = new DOMParser().parseFromString(html, "text/html");
  document.querySelectorAll("script, style, iframe, object, embed, form").forEach((element) => element.remove());
  document.querySelectorAll("*").forEach((element) => {
    [...element.attributes].forEach((attribute) => {
      const name = attribute.name.toLowerCase();
      const value = attribute.value.trim().toLowerCase();
      if (name.startsWith("on") || name === "style" || (name === "href" && !/^(https?:|mailto:|tel:|#|\/)/.test(value))) element.removeAttribute(attribute.name);
    });
    if (element.tagName === "A" && element.getAttribute("href")?.startsWith("http")) {
      element.setAttribute("target", "_blank");
      element.setAttribute("rel", "noopener noreferrer");
    }
  });
  return document.body.innerHTML;
}

function SocialLink({ social }) {
  const labels = { 1: "YouTube", 2: "TikTok", 3: "Instagram" };
  if (!social?.link) return null;
  return <a className="mx-social-link" href={social.link} target="_blank" rel="noopener noreferrer">{labels[social.type] || "Sosial media"} <span aria-hidden="true">↗</span></a>;
}

export default function TournamentDetail() {
  const { tournamentId } = useParams();
  const [state, setState] = useState({ loading: true, item: null, error: "" });
  const [bannerFailed, setBannerFailed] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([getTournamentById(tournamentId), getTournaments()]).then(([detailResult, listResult]) => {
      if (!active) return;
      const detail = detailResult?.data?.data || detailResult?.data || null;
      const summary = unwrapList(listResult).find((item) => String(item?.id) === String(tournamentId));
      const item = detail && typeof detail === "object" ? { ...summary, ...detail } : summary;
      setState({ loading: false, item, error: item ? "" : detailResult?.message || detailResult?.errorMessage || "Turnir məlumatını yükləmək mümkün olmadı." });
    });
    return () => { active = false; };
  }, [tournamentId]);

  const description = useMemo(() => cleanHtml(state.item?.description), [state.item?.description]);
  const tournament = state.item;
  const banner = getImage(tournament, ["banner", "bannerUrl", "coverImage", "imageUrl"]);
  const logo = getImage(tournament, ["logo", "logoUrl", "logoImage"]);
  const title = tournament?.title || tournament?.name || "Turnir";
  const manager = tournament?.manager;
  const referee = tournament?.referee;

  if (state.loading) return <div className="mx-tournament-detail"><div className="mx-shell"><div className="mx-detail-loading" aria-label="Turnir yüklənir" /></div></div>;
  if (!tournament) return <div className="mx-tournament-detail"><div className="mx-shell mx-detail-error"><h1>Turnir tapılmadı</h1><p>{state.error}</p><Link className="mx-button mx-button-secondary" to="/tournaments">Turnirlərə qayıt</Link></div></div>;

  return <div className="mx-tournament-detail">
    <div className="mx-shell">
      <Link className="mx-back-link" to="/tournaments">← Bütün turnirlər</Link>
      <header className="mx-detail-hero">
        <div className="mx-detail-banner">
          {banner && !bannerFailed ? <img src={banner} alt={`${title} banneri`} onError={() => setBannerFailed(true)} /> : <div className="mx-detail-banner-fallback" aria-hidden="true" />}
          <div className="mx-detail-overlay" />
        </div>
        <div className="mx-detail-heading">
          <span className="mx-detail-logo">{logo && !logoFailed ? <img src={logo} alt={`${title} loqosu`} onError={() => setLogoFailed(true)} /> : <span aria-hidden="true">⚽</span>}</span>
          <div><p className="mx-kicker">Turnir</p><h1>{title}</h1></div>
        </div>
      </header>

      <div className="mx-detail-layout">
        <article className="mx-detail-main">
          <section><h2>Turnir haqqında</h2>{description ? <div className="mx-description" dangerouslySetInnerHTML={{ __html: description }} /> : <p className="mx-detail-muted">Ətraflı açıqlama hələ əlavə edilməyib.</p>}</section>
          {tournament.socials?.length > 0 && <section><h2>Sosial media</h2><div className="mx-socials">{tournament.socials.map((social, index) => <SocialLink key={`${social.type}-${index}`} social={social} />)}</div></section>}
        </article>
        <aside className="mx-detail-aside" aria-label="Turnir məlumatları">
          <dl className="mx-detail-facts">
            <div><dt>Başlama tarixi</dt><dd>{tournament.startDate || "Məlumat yoxdur"}</dd></div>
            <div><dt>Məkan</dt><dd>{tournament.location || "Məlumat yoxdur"}</dd></div>
            <div><dt>Mərhələ</dt><dd>{tournament.stage ?? "Məlumat yoxdur"}</dd></div>
          </dl>
          {manager && <div className="mx-person"><span>Menecer</span><strong>{manager.fullName || "Məlumat yoxdur"}</strong>{manager.phoneNumber && <a href={`tel:${manager.phoneNumber}`}>{manager.phoneNumber}</a>}</div>}
          {referee && <div className="mx-person"><span>Hakim</span><strong>{referee.fullName || "Məlumat yoxdur"}</strong></div>}
        </aside>
      </div>
      <div className="mx-detail-cta"><div><strong>Turnirdə iştirak et</strong><span>Qeydiyyat və komandalar üçün MatchX tətbiqinə keçin.</span></div><a className="mx-button mx-button-primary" href={appUrl}>MatchX tətbiqinə keç <span aria-hidden="true">→</span></a></div>
    </div>
  </div>;
}
