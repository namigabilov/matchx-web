import { legalDocumentRegistry } from "../data/legalDocuments.js";

// Sitemap and canonical URLs must never point search engines at previews or localhost.
export const SITE_ORIGIN = "https://matchx.az";

const staticPublicPaths = ["/", "/privacy-policy", "/legal"];

// Legal documents are content records as well as routes. Planned records without
// an exposed `path` are deliberately not published.
const legalDocumentPaths = legalDocumentRegistry
  .map(({ path }) => path)
  .filter((path) => typeof path === "string" && path.startsWith("/"));

export const publicIndexablePaths = [...new Set([
  ...staticPublicPaths,
  ...legalDocumentPaths,
])];

export function isPublicIndexablePath(pathname) {
  return publicIndexablePaths.includes(pathname);
}

export function getSitemapEntries() {
  return [...new Set(publicIndexablePaths)].map((path) => ({ path }));
}
