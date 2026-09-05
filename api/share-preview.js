import { SITE_ORIGIN, isPublicIndexablePath } from "../src/seo/siteRoutes.js";

const DEFAULT_META = {
  title: "MatchX",
  description: "MatchX — komandalar, turnirlər və oyunlar üçün futbol platforması.",
};

const ROUTES = {
  "/": DEFAULT_META,
  "/forgot-pass": {
    title: "Şifrə bərpası | MatchX",
    description: "MatchX hesabınız üçün şifrə bərpa keçidi alın.",
  },
  "/reset": {
    title: "Şifrəni yenilə | MatchX",
    description: "MatchX hesabınızın şifrəsini təhlükəsiz şəkildə yeniləyin.",
  },
  "/verify": {
    title: "E-poçtu təsdiqlə | MatchX",
    description: "MatchX hesabınızın e-poçt ünvanını təsdiqləyin.",
  },
  "/privacy-policy": {
    title: "Məxfilik siyasəti | MatchX",
    description: "MatchX-də şəxsi məlumatların necə toplandığı, istifadə edildiyi və qorunduğu haqqında məlumat.",
  },
  "/legal": {
    title: "Hüquqi məlumat | MatchX",
    description: "MatchX istifadə şərtləri, siyasətlər və turnir qaydaları.",
  },
  "/legal/terms": {
    title: "İstifadə şərtləri | MatchX",
    description: "MatchX platformasından istifadə qaydaları və istifadəçi öhdəlikləri.",
  },
  "/legal/organizer-agreement": {
    title: "Təşkilatçı razılaşması | MatchX",
    description: "MatchX-də turnir yaratmaq və idarə etmək üçün təşkilatçı razılaşması.",
  },
  "/legal/advertising-terms": {
    title: "Reklam şərtləri | MatchX",
    description: "MatchX reklam xidmətlərindən istifadə şərtləri.",
  },
  "/legal/cookie-policy": {
    title: "Cookie siyasəti | MatchX",
    description: "MatchX cookie və oxşar texnologiyalardan istifadə qaydaları.",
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
  if (pathname.startsWith("/tournament-agreement/")) {
    return {
      title: "Turnir sazişi | MatchX",
      description: "MatchX turnir iştirak sazişi və şərtləri.",
    };
  }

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
<meta property="og:site_name" content="MatchX">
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
