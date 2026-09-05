import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { legalDocumentRegistry } from "../data/legalDocuments";
import { SITE_ORIGIN, isPublicIndexablePath } from "../seo/siteRoutes";

const defaultMeta = {
  title: "Futbolun rəqəmsal meydanı",
  description: "MatchX — komandaları, turnirləri, oyunları və futbol icmasını birləşdirən rəqəmsal futbol platforması.",
};

const routeMeta = {
  "/": defaultMeta,
  "/tournaments": {
    title: "Bütün turnirlər",
    description: "MatchX-də keçirilən və elan olunan bütün futbol turnirləri.",
  },
  "/forgot-pass": {
    title: "Şifrə bərpası",
    description: "MatchX hesabınız üçün şifrə bərpa keçidi alın.",
  },
  "/reset": {
    title: "Şifrəni yenilə",
    description: "MatchX hesabınızın şifrəsini təhlükəsiz şəkildə yeniləyin.",
  },
  "/verify": {
    title: "E-poçtu təsdiqlə",
    description: "MatchX hesabınızın e-poçt ünvanını təsdiqləyin.",
  },
  "/legal": {
    title: "Hüquqi məlumat",
    description: "MatchX istifadə şərtləri, siyasətlər və turnir qaydaları.",
  },
};

function getMetadata(pathname) {
  if (pathname.startsWith("/tournament-agreement/")) {
    return {
      title: "Turnir sazişi",
      description: "MatchX turnir iştirak sazişi və şərtləri.",
    };
  }

  const legalDocument = legalDocumentRegistry.find(({ path }) => path === pathname);
  if (legalDocument) {
    return {
      title: legalDocument.title,
      description: legalDocument.description,
    };
  }

  return routeMeta[pathname] || {
    title: "Səhifə tapılmadı",
    description: "Axtardığınız MatchX səhifəsi mövcud deyil.",
  };
}

function setMeta(selector, attribute, value) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    const [name, content] = selector.match(/(?:name|property)="([^"]+)"/) || [];
    element.setAttribute(attribute, content || name);
    document.head.appendChild(element);
  }
  element.content = value;
}

export default function PageMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description } = getMetadata(pathname);
    const fullTitle = title === "MatchX" ? title : `${title} | MatchX`;
    const canonicalUrl = new URL(pathname, SITE_ORIGIN).href;
    const imageUrl = new URL("/logo.png", window.location.origin).href;

    document.title = fullTitle;
    setMeta('meta[name="description"]', "name", description);
    setMeta('meta[property="og:title"]', "property", fullTitle);
    setMeta('meta[property="og:description"]', "property", description);
    setMeta('meta[property="og:url"]', "property", canonicalUrl);
    setMeta('meta[property="og:image"]', "property", imageUrl);
    setMeta('meta[name="twitter:title"]', "name", fullTitle);
    setMeta('meta[name="twitter:description"]', "name", description);
    setMeta('meta[name="twitter:image"]', "name", imageUrl);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    setMeta(
      'meta[name="robots"]',
      "name",
      isPublicIndexablePath(pathname) ? "index, follow" : "noindex, nofollow",
    );
  }, [pathname]);

  return null;
}
