import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'path';
import { ARTICLES, calculateArticleWordCount } from '../data/articles';
import {
  STATIC_PUBLIC_ROUTES,
  PRODUCTION_SITE_URL,
  getRouteMeta,
  applySeoToHtmlTemplate,
  createAppShellHtml,
} from './seo';
import { renderRoute } from '../entry-server';

const SAMPLE_TEMPLATE = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');

test('STATIC_PUBLIC_ROUTES includes all 11 public routes and excludes private /app routes', () => {
  assert.equal(STATIC_PUBLIC_ROUTES.length, 11);
  assert.ok(STATIC_PUBLIC_ROUTES.includes('/'));
  assert.ok(STATIC_PUBLIC_ROUTES.includes('/about'));
  assert.ok(STATIC_PUBLIC_ROUTES.includes('/resources'));
  assert.ok(STATIC_PUBLIC_ROUTES.includes('/contact'));
  assert.ok(STATIC_PUBLIC_ROUTES.includes('/privacy'));
  assert.ok(STATIC_PUBLIC_ROUTES.includes('/terms'));

  for (const article of ARTICLES) {
    assert.ok(STATIC_PUBLIC_ROUTES.includes(`/resources/${article.slug}`));
  }

  assert.ok(!STATIC_PUBLIC_ROUTES.includes('/app'));
  assert.ok(!STATIC_PUBLIC_ROUTES.includes('/dashboard'));
});

test('SSG rendering produces real page content and accurate self-referencing SEO metadata for all 11 public routes', () => {
  for (const routePath of STATIC_PUBLIC_ROUTES) {
    const renderedBody = renderRoute(routePath);
    assert.ok(renderedBody.length > 200, `Expected non-empty SSR markup for ${routePath}`);

    const html = applySeoToHtmlTemplate(
      SAMPLE_TEMPLATE,
      routePath,
      renderedBody,
      PRODUCTION_SITE_URL
    );
    const meta = getRouteMeta(routePath, PRODUCTION_SITE_URL);

    // Must inject rendered content into #root and NOT leave empty #root
    assert.ok(!html.includes('<div id="root"></div>'), `#root must be populated for ${routePath}`);
    assert.ok(html.includes(renderedBody), `Expected rendered HTML inside #root for ${routePath}`);

    // Canonical must point to the route itself
    assert.ok(
      html.includes(`<link rel="canonical" href="${meta.canonicalUrl}" />`),
      `Canonical mismatch for ${routePath}`
    );
    assert.ok(
      html.includes(`<meta property="og:url" content="${meta.canonicalUrl}" />`),
      `og:url mismatch for ${routePath}`
    );
    assert.ok(html.includes('<meta name="robots" content="index, follow" />'));

    if (routePath.startsWith('/resources/')) {
      const slug = routePath.replace('/resources/', '');
      const article = ARTICLES.find((a) => a.slug === slug)!;
      assert.ok(html.includes(article.title), `Missing article title in HTML for ${slug}`);
      assert.ok(
        html.includes(article.sections[0].body.slice(0, 40)),
        `Missing article body text in HTML for ${slug}`
      );
      assert.ok(html.includes('<meta property="og:type" content="article" />'));

      const ldMatch = html.match(
        /<script id="seo-structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/
      );
      assert.ok(ldMatch, `Missing Article JSON-LD for ${slug}`);
      const ld = JSON.parse(ldMatch[1]);
      assert.equal(ld['@type'], 'Article');
      assert.equal(ld.headline, article.title);
      assert.equal(ld.wordCount, calculateArticleWordCount(article));
      assert.equal(ld.mainEntityOfPage['@id'], `${PRODUCTION_SITE_URL}/resources/${slug}`);
    }
  }
});

test('createAppShellHtml generates an empty non-indexable shell for /app', () => {
  const shell = createAppShellHtml(SAMPLE_TEMPLATE, PRODUCTION_SITE_URL);
  assert.ok(shell.includes('<div id="root"></div>'));
  assert.ok(shell.includes('<meta name="robots" content="noindex, nofollow, noarchive" />'));
  assert.ok(!shell.includes('<link rel="canonical"'));
  assert.ok(!shell.includes('application/ld+json'));
});

test('SSG 404 rendering produces branded 404 content with homepage link and noindex metadata', () => {
  for (const path404 of ['/404', '/golden-corral-kids-prices-and-menu/', '/home/', '/hello-world/', '/product/mau-web-noi-that-3/17/']) {
    const renderedBody = renderRoute(path404);
    const html = applySeoToHtmlTemplate(
      SAMPLE_TEMPLATE,
      path404,
      renderedBody,
      PRODUCTION_SITE_URL
    );

    assert.ok(html.includes('Page not found'));
    assert.ok(html.includes('href="/"'));
    assert.ok(html.includes('<title>Page Not Found (404) | TechSSP</title>'));
    assert.ok(html.includes('<meta name="robots" content="noindex, nofollow, noarchive" />'));
    assert.ok(!html.includes('<link rel="canonical"'));
    assert.ok(!html.includes('application/ld+json'));
  }
});
