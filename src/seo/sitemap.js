import { SITE_ORIGIN, getSitemapEntries } from "./siteRoutes.js";

function escapeXml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&apos;",
  }[character]));
}

export function createSitemapXml(entries, tournamentIds = []) {
  const sitemapEntries = entries || getSitemapEntries(tournamentIds);
  const urls = sitemapEntries
    .map(({ path, lastmod }) => {
      const location = escapeXml(new URL(path, SITE_ORIGIN).href);
      const modified = lastmod ? `\n    <lastmod>${escapeXml(lastmod)}</lastmod>` : "";

      return `  <url>\n    <loc>${location}</loc>${modified}\n  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
