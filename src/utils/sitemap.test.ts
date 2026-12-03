import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ARTICLES } from '../data/articles';
import { PRODUCTION_SITE_URL } from './router';

const ROOT = path.resolve(process.cwd());

test('sitemap.xml contains valid XML and strictly the published TechSSP pages and articles', () => {
  const sitemapPath = path.join(ROOT, 'public', 'sitemap.xml');
  const xml = fs.readFileSync(sitemapPath, 'utf8');

  assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.match(xml, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);

  const locs = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1]);
  const expectedUrls = [
    `${PRODUCTION_SITE_URL}/`,
    `${PRODUCTION_SITE_URL}/about`,
    `${PRODUCTION_SITE_URL}/resources`,
    ...ARTICLES.map((article) => `${PRODUCTION_SITE_URL}/resources/${article.slug}`),
    `${PRODUCTION_SITE_URL}/contact`,
    `${PRODUCTION_SITE_URL}/privacy`,
    `${PRODUCTION_SITE_URL}/terms`,
  ];

  assert.deepStrictEqual(locs, expectedUrls);
  assert.ok(!locs.some((url) => url.includes('/app') || url.includes('/dashboard')));
});

test('robots.txt points crawlers to https://techssp.com/sitemap.xml', () => {
  const robotsPath = path.join(ROOT, 'public', 'robots.txt');
  const robots = fs.readFileSync(robotsPath, 'utf8');

  assert.match(robots, /^Allow:\s*\/$/m);
  assert.match(robots, /^Disallow:\s*\/app$/m);
  assert.match(robots, /^Disallow:\s*\/dashboard$/m);
  assert.match(robots, /^Sitemap:\s*https:\/\/techssp\.com\/sitemap\.xml$/m);
});

test('vercel.json excludes sitemap.xml and robots.txt from SPA rewrites and sets XML content-type', () => {
  const vercelPath = path.join(ROOT, 'vercel.json');
  const vercelConfig = JSON.parse(fs.readFileSync(vercelPath, 'utf8'));

  assert.equal(vercelConfig.outputDirectory, 'dist');
  assert.equal(vercelConfig.trailingSlash, false);
  assert.ok(Array.isArray(vercelConfig.rewrites) && vercelConfig.rewrites.length > 0);

  const spaRewrite = vercelConfig.rewrites[0];
  assert.equal(spaRewrite.destination, '/index.html');
  assert.ok(spaRewrite.source.includes('sitemap\\.xml'));
  assert.ok(spaRewrite.source.includes('robots\\.txt'));

  const sitemapHeaderRule = vercelConfig.headers.find(
    (rule: { source: string }) => rule.source === '/sitemap.xml'
  );
  assert.ok(sitemapHeaderRule, 'vercel.json must configure headers for /sitemap.xml');
  const contentTypeHeader = sitemapHeaderRule.headers.find(
    (h: { key: string; value: string }) => h.key.toLowerCase() === 'content-type'
  );
  assert.equal(contentTypeHeader?.value, 'application/xml; charset=utf-8');
});
