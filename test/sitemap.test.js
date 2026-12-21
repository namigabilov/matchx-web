import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createSitemapXml } from "../src/seo/sitemap.js";
import sitemapHandler from "../api/sitemap.xml.js";

test("sitemap contains only canonical, indexable public routes", () => {
  const xml = createSitemapXml();

  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>\n<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.match(xml, /<loc>https:\/\/matchx\.az\/<\/loc>/);
  assert.doesNotMatch(xml, /localhost|tournaments|forgot-pass|\/reset|\/verify|\/legal\/terms|tournament-agreement/);
});

test("sitemap endpoint returns XML with CDN cache headers", () => {
  const headers = {};
  let statusCode;
  let body;
  const response = {
    setHeader(name, value) { headers[name] = value; },
    status(code) { statusCode = code; return this; },
    send(value) { body = value; },
  };

  sitemapHandler({}, response);

  assert.equal(statusCode, 200);
  assert.equal(headers["Content-Type"], "application/xml; charset=utf-8");
  assert.match(headers["Cache-Control"], /s-maxage=3600/);
  assert.match(body, /https:\/\/matchx\.az\//);
});

test("robots.txt advertises the production sitemap", () => {
  const robots = readFileSync(new URL("../public/robots.txt", import.meta.url), "utf8");

  assert.match(robots, /^Sitemap: https:\/\/matchx\.az\/sitemap\.xml$/m);
});
