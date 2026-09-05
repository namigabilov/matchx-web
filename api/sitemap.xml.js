import { createSitemapXml } from "../src/seo/sitemap.js";

async function getTournamentIds() {
  const baseUrl = (process.env.VITE_API_BASE_URL || process.env.API_BASE_URL || "").replace(/\/$/, "");
  if (!baseUrl) return [];

  try {
    const response = await fetch(`${baseUrl}/nam/Tournaments/GetAll`);
    if (!response.ok) return [];
    const result = await response.json();
    const tournaments = Array.isArray(result?.data?.data) ? result.data.data : Array.isArray(result?.data) ? result.data : [];
    return tournaments.map((tournament) => tournament?.id).filter(Boolean);
  } catch {
    return [];
  }
}

// CDN caching keeps sitemap requests from becoming a per-crawler origin workload.
export default async function handler(_request, response) {
  const tournamentIds = await getTournamentIds();
  response.setHeader("Content-Type", "application/xml; charset=utf-8");
  response.setHeader("Cache-Control", "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400");
  response.status(200).send(createSitemapXml(undefined, tournamentIds));
}
