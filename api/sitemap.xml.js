import { createSitemapXml } from "../src/seo/sitemap.js";

// CDN caching keeps sitemap requests from becoming a per-crawler origin workload.
export default function handler(_request, response) {
  response.setHeader("Content-Type", "application/xml; charset=utf-8");
  response.setHeader("Cache-Control", "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400");
  response.status(200).send(createSitemapXml());
}
