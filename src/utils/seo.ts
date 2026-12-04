import { ARTICLES, calculateArticleWordCount } from '../data/articles';

export const PRODUCTION_SITE_URL = 'https://techssp.com';

export const STATIC_PUBLIC_ROUTES: readonly string[] = [
  '/',
  '/about',
  '/resources',
  ...ARTICLES.map((article) => `/resources/${article.slug}`),
  '/contact',
  '/privacy',
  '/terms',
];

export interface RouteSeoMeta {
  title: string;
  description: string;
  type: 'website' | 'article';
  canonicalUrl?: string;
  isPrivate?: boolean;
  structuredData?: Record<string, unknown>;
}

export function normalizeSiteUrl(rawUrl?: string): string {
  const trimmed = (rawUrl || '').trim().replace(/\/+$/, '');
  return /^https?:\/\//i.test(trimmed) ? trimmed : '';
}

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export function getHomeStructuredData(origin: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: 'TechSSP',
        url: origin,
        description: 'Personal growth platform and mindful daily routine organizer.',
        inLanguage: 'en',
      },
      {
        '@type': 'WebApplication',
        name: 'TechSSP',
        url: origin,
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
    ],
  };
}

export function getRouteMeta(
  pathname: string,
  origin: string = PRODUCTION_SITE_URL
): RouteSeoMeta {
  const cleanPath = normalizePathname(pathname);
  const resolvedOrigin = normalizeSiteUrl(origin) || PRODUCTION_SITE_URL;

  if (cleanPath === '/app' || cleanPath === '/dashboard') {
    return {
      title: 'TechSSP – Personal Routine & Habit Dashboard',
      description:
        'Your private daily routine checklist, bad habit tracker, and schedule organizer.',
      type: 'website',
      isPrivate: true,
    };
  }

  if (cleanPath === '/') {
    return {
      title: 'TechSSP – Personal Growth & Daily Routine Platform',
      description:
        'Build calm daily routines, track a bad-habit streak separately, and stay consistent on your device with zero ads or signups.',
      type: 'website',
      canonicalUrl: `${resolvedOrigin}/`,
      structuredData: getHomeStructuredData(resolvedOrigin),
    };
  }

  if (cleanPath === '/about') {
    return {
      title: 'About TechSSP – Calm Routine & Growth Platform',
      description:
        'Discover the mission behind TechSSP: helping students, freelancers, and everyday people build steady habits privately.',
      type: 'website',
      canonicalUrl: `${resolvedOrigin}/about`,
    };
  }

  if (cleanPath === '/resources') {
    const pageUrl = `${resolvedOrigin}/resources`;
    return {
      title: 'Personal Growth & Daily Routine Resources – TechSSP',
      description:
        'Read practical guides on building daily routines, developing self-discipline without motivation, breaking bad habits, and calm planning.',
      type: 'website',
      canonicalUrl: pageUrl,
      structuredData: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Personal Growth & Daily Routine Resources – TechSSP',
        description:
          'Read practical guides on building daily routines, developing self-discipline without motivation, breaking bad habits, and calm planning.',
        url: pageUrl,
        hasPart: ARTICLES.map((article) => ({
          '@type': 'Article',
          headline: article.title,
          description: article.excerpt,
          url: `${resolvedOrigin}/resources/${article.slug}`,
        })),
      },
    };
  }

  if (cleanPath.startsWith('/resources/')) {
    const slug = cleanPath.replace('/resources/', '');
    const article = ARTICLES.find((a) => a.slug === slug);
    if (article) {
      const pageUrl = `${resolvedOrigin}/resources/${article.slug}`;
      const metaDesc = article.metaDescription || article.excerpt;
      return {
        title: `${article.title} | TechSSP`,
        description: metaDesc,
        type: 'article',
        canonicalUrl: pageUrl,
        structuredData: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: metaDesc,
          datePublished: '2026-11-01',
          dateModified: '2026-11-17',
          articleSection: article.category,
          wordCount: calculateArticleWordCount(article),
          inLanguage: 'en-US',
          author: {
            '@type': 'Organization',
            name: 'TechSSP',
            url: resolvedOrigin,
          },
          publisher: {
            '@type': 'Organization',
            name: 'TechSSP',
            url: resolvedOrigin,
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': pageUrl,
          },
        },
      };
    }

    return {
      title: 'Article Not Found | TechSSP',
      description: 'The requested personal growth guide was not found on TechSSP.',
      type: 'website',
      isPrivate: true,
    };
  }

  if (cleanPath === '/contact') {
    return {
      title: 'Contact Us – Support & Feedback | TechSSP',
      description:
        'Contact TechSSP directly with routine feedback, personal growth article ideas, or privacy inquiries at hateemtahir4@gmail.com.',
      type: 'website',
      canonicalUrl: `${resolvedOrigin}/contact`,
    };
  }

  if (cleanPath === '/privacy') {
    return {
      title: 'Privacy Policy – Local Storage & Privacy | TechSSP',
      description:
        'Review TechSSP Privacy Policy: 9 localStorage keys, direct email contact handling, advertising cookie opt-out disclosures, and data erasure.',
      type: 'website',
      canonicalUrl: `${resolvedOrigin}/privacy`,
    };
  }

  if (cleanPath === '/terms') {
    return {
      title: 'Terms of Service – Usage Guidelines | TechSSP',
      description:
        'Read the TechSSP Terms of Service covering personal productivity usage, wellness disclaimers, and local browser data ownership.',
      type: 'website',
      canonicalUrl: `${resolvedOrigin}/terms`,
    };
  }

  return {
    title: 'TechSSP – Personal Growth & Daily Routine Platform',
    description:
      'Build calm daily routines, track a bad-habit streak separately, and stay consistent on your device with zero ads or signups.',
    type: 'website',
    canonicalUrl: `${resolvedOrigin}/`,
    structuredData: getHomeStructuredData(resolvedOrigin),
  };
}

function escapeHtmlText(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlAttr(str: string): string {
  return escapeHtmlText(str).replace(/"/g, '&quot;');
}

function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function replaceOrInsertMeta(
  html: string,
  attr: 'name' | 'property',
  key: string,
  content: string
): string {
  const escaped = escapeHtmlAttr(content);
  const tag = `<meta ${attr}="${key}" content="${escaped}" />`;
  const regex = new RegExp(`<meta\\s+${attr}="${key}"[^>]*>`, 'i');
  if (regex.test(html)) {
    return html.replace(regex, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function removeMeta(html: string, attr: 'name' | 'property', key: string): string {
  const regex = new RegExp(`\\s*<meta\\s+${attr}="${key}"[^>]*>`, 'gi');
  return html.replace(regex, '');
}

/**
 * Injects route-specific SEO head metadata and prerendered #root HTML
 * into the Vite-built index.html shell.
 */
export function applySeoToHtmlTemplate(
  templateHtml: string,
  routePath: string,
  renderedRootHtml: string,
  origin: string = PRODUCTION_SITE_URL
): string {
  const meta = getRouteMeta(routePath, origin);
  let html = templateHtml;

  // Title
  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlText(meta.title)}</title>`
  );

  // Standard, OpenGraph, and Twitter tags
  html = replaceOrInsertMeta(html, 'name', 'description', meta.description);
  html = replaceOrInsertMeta(html, 'property', 'og:title', meta.title);
  html = replaceOrInsertMeta(html, 'property', 'og:description', meta.description);
  html = replaceOrInsertMeta(html, 'property', 'og:type', meta.type);
  html = replaceOrInsertMeta(html, 'property', 'og:site_name', 'TechSSP');
  html = replaceOrInsertMeta(html, 'name', 'twitter:card', 'summary_large_image');
  html = replaceOrInsertMeta(html, 'name', 'twitter:title', meta.title);
  html = replaceOrInsertMeta(html, 'name', 'twitter:description', meta.description);
  html = replaceOrInsertMeta(
    html,
    'name',
    'robots',
    meta.isPrivate ? 'noindex, nofollow, noarchive' : 'index, follow'
  );

  // Canonical & og:url
  const canonicalRegex = /<link\s+rel="canonical"[^>]*>/i;
  if (meta.canonicalUrl && !meta.isPrivate) {
    const canonicalTag = `<link rel="canonical" href="${escapeHtmlAttr(meta.canonicalUrl)}" />`;
    if (canonicalRegex.test(html)) {
      html = html.replace(canonicalRegex, canonicalTag);
    } else {
      html = html.replace('</head>', `    ${canonicalTag}\n  </head>`);
    }
    html = replaceOrInsertMeta(html, 'property', 'og:url', meta.canonicalUrl);
  } else {
    html = html.replace(/\s*<link\s+rel="canonical"[^>]*>/gi, '');
    html = removeMeta(html, 'property', 'og:url');
  }

  // JSON-LD Structured Data (replace existing script or remove if route has none)
  const ldJsonRegex = /\s*<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi;
  html = html.replace(ldJsonRegex, '');
  if (meta.structuredData && !meta.isPrivate) {
    const ldTag = `<script id="seo-structured-data" type="application/ld+json">${serializeJsonLd(
      meta.structuredData
    )}</script>`;
    html = html.replace('</head>', `    ${ldTag}\n  </head>`);
  }

  // Prerendered body HTML inside #root
  html = html.replace(
    /<div\s+id="root"\s*>[\s\S]*?<\/div>/i,
    `<div id="root">${renderedRootHtml}</div>`
  );

  return html;
}

/**
 * Generates the empty client-rendered SPA shell for private dashboard (/app, /dashboard)
 * and fallback routes, ensuring no public homepage HTML or SEO schema leaks into /app.
 */
export function createAppShellHtml(
  templateHtml: string,
  origin: string = PRODUCTION_SITE_URL
): string {
  return applySeoToHtmlTemplate(templateHtml, '/app', '', origin);
}
