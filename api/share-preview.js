import { SITE_ORIGIN, isPublicIndexablePath } from "../src/seo/siteRoutes.js";

const DEFAULT_META = {
  title: "MatchX × SmartStat",
  description: "MatchX turnirləri və futbol icması SmartStat tətbiqində və smartstat.tech saytında.",
};

const ROUTES = {
  "/": DEFAULT_META,
  "/privacy-policy": {
    title: "Məxfilik siyasəti | MatchX",
    description: "MatchX və SmartStat əməkdaşlığı çərçivəsində məxfilik siyasəti.",
  },
  "/legal": {
    title: "Hüquqi məlumat | MatchX",
    description: "MatchX və SmartStat əməkdaşlığı ilə bağlı hüquqi məlumat.",
  },
  "/legal/tournament-rules": {
    title: "Turnir qaydaları | MatchX",
    description: "MatchX turnirlərində iştirak və yarış qaydaları.",
  },
};

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;",
  }[character]));
}

function getMetadata(pathname) {
  return ROUTES[pathname] || {
    title: "Səhifə tapılmadı | MatchX",
    description: "Axtardığınız MatchX səhifəsi mövcud deyil.",
  };
}

export default function handler(request, response) {
  const pathname = `/${(request.query.path || "").replace(/^\/+/, "")}`;
  const { title, description } = getMetadata(pathname);
  const pageUrl = new URL(pathname, SITE_ORIGIN).href;
  const imageUrl = new URL("/logo.png", SITE_ORIGIN).href;
  const robots = isPublicIndexablePath(pathname) ? "index, follow" : "noindex, nofollow";
  const safeTitle = escapeHtml(title);
  const safeDescription = escapeHtml(description);

  response.setHeader("Content-Type", "text/html; charset=utf-8");
  response.setHeader("Cache-Control", "public, max-age=0, s-maxage=3600");
  response.status(200).send(`<!doctype html>
<html lang="az"><head>
<title>${safeTitle}</title>
<meta name="description" content="${safeDescription}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="MatchX × SmartStat">
<meta property="og:title" content="${safeTitle}">
<meta property="og:description" content="${safeDescription}">
<meta property="og:url" content="${escapeHtml(pageUrl)}">
<meta property="og:image" content="${escapeHtml(imageUrl)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${escapeHtml(pageUrl)}">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${safeTitle}">
<meta name="twitter:description" content="${safeDescription}">
<meta name="twitter:image" content="${escapeHtml(imageUrl)}">
</head><body></body></html>`);
}
