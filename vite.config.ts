import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import {getSecurityHeaders} from './src/utils/securityHeaders';
import {
  STATIC_PUBLIC_ROUTES,
  PRODUCTION_SITE_URL,
  normalizePathname,
  normalizeSiteUrl,
  applySeoToHtmlTemplate,
  createAppShellHtml,
} from './src/utils/seo';

function seoDomainPlugin(): Plugin {
  const rawSiteUrl = (process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
  const siteUrl = /^https?:\/\//i.test(rawSiteUrl) ? rawSiteUrl : PRODUCTION_SITE_URL;

  const applyDomainToRobots = (content: string) => {
    const base = content.replace(/^Sitemap:.*$/gm, '').trimEnd();
    return `${base}\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
  };

  const applyDomainToSitemap = (content: string) => {
    return content.replace(/<loc>(https?:\/\/[^/]+)?(\/[^<]*)<\/loc>/g, (_m, _orig, routePath) => `<loc>${siteUrl}${routePath}</loc>`);
  };

  return {
    name: 'seo-public-domain',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const reqPath = (req.url || '').split('?')[0];
        if (reqPath === '/robots.txt') {
          const p = path.resolve(__dirname, 'public/robots.txt');
          if (fs.existsSync(p)) {
            res.setHeader('Content-Type', 'text/plain; charset=utf-8');
            res.end(applyDomainToRobots(fs.readFileSync(p, 'utf8')));
            return;
          }
        }
        if (reqPath === '/sitemap.xml') {
          const p = path.resolve(__dirname, 'public/sitemap.xml');
          if (fs.existsSync(p)) {
            res.setHeader('Content-Type', 'application/xml; charset=utf-8');
            res.end(applyDomainToSitemap(fs.readFileSync(p, 'utf8')));
            return;
          }
        }
        next();
      });
    },
    closeBundle() {
      if (!siteUrl) return;
      const distDir = path.resolve(__dirname, 'dist');
      const robotsPath = path.join(distDir, 'robots.txt');
      const sitemapPath = path.join(distDir, 'sitemap.xml');
      if (fs.existsSync(robotsPath)) {
        fs.writeFileSync(robotsPath, applyDomainToRobots(fs.readFileSync(robotsPath, 'utf8')));
      }
      if (fs.existsSync(sitemapPath)) {
        fs.writeFileSync(sitemapPath, applyDomainToSitemap(fs.readFileSync(sitemapPath, 'utf8')));
      }
    },
  };
}

function ssgRoutingPlugin(): Plugin {
  const rawSiteUrl = normalizeSiteUrl(process.env.VITE_SITE_URL);
  const siteUrl = rawSiteUrl || PRODUCTION_SITE_URL;
  const staticRouteSet = new Set(STATIC_PUBLIC_ROUTES);

  return {
    name: 'ssg-static-routes',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.method !== 'GET') return next();
        const rawUrl = req.url || '/';
        const reqPath = rawUrl.split('?')[0];
        if (
          reqPath.startsWith('/@') ||
          reqPath.startsWith('/src/') ||
          reqPath.startsWith('/node_modules/') ||
          reqPath.includes('.')
        ) {
          return next();
        }

        const cleanPath = normalizePathname(reqPath);
        const isPublicStaticRoute = staticRouteSet.has(cleanPath);
        const isPrivateAppRoute = cleanPath === '/app' || cleanPath === '/dashboard';

        try {
          const indexPath = path.resolve(__dirname, 'index.html');
          const rawTemplate = fs.readFileSync(indexPath, 'utf8');
          const template = await server.transformIndexHtml(rawUrl, rawTemplate);

          let html: string;
          let statusCode = 200;

          if (isPublicStaticRoute) {
            const { renderRoute } = (await server.ssrLoadModule('/src/entry-server.tsx')) as {
              renderRoute: (urlPath: string) => string;
            };
            const appHtml = renderRoute(cleanPath);
            html = applySeoToHtmlTemplate(template, cleanPath, appHtml, siteUrl);
          } else if (isPrivateAppRoute) {
            html = createAppShellHtml(template, siteUrl);
          } else {
            const { renderRoute } = (await server.ssrLoadModule('/src/entry-server.tsx')) as {
              renderRoute: (urlPath: string) => string;
            };
            const appHtml = renderRoute(cleanPath);
            html = applySeoToHtmlTemplate(template, cleanPath, appHtml, siteUrl);
            statusCode = 404;
          }

          res.statusCode = statusCode;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(html);
        } catch (err) {
          server.ssrFixStacktrace(err as Error);
          next(err);
        }
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.method !== 'GET') return next();
        const reqPath = (req.url || '/').split('?')[0];
        if (reqPath.includes('.') || reqPath.startsWith('/assets/')) {
          return next();
        }

        const distDir = path.resolve(__dirname, 'dist');
        const cleanPath = normalizePathname(reqPath);

        if (staticRouteSet.has(cleanPath)) {
          const targetFile =
            cleanPath === '/'
              ? path.join(distDir, 'index.html')
              : path.join(distDir, `${cleanPath.replace(/^\/+/, '')}.html`);
          if (fs.existsSync(targetFile)) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end(fs.readFileSync(targetFile, 'utf8'));
            return;
          }
        }

        if (cleanPath === '/app' || cleanPath === '/dashboard' || cleanPath === '/app-shell') {
          const appShellPath = path.join(distDir, 'app-shell.html');
          if (fs.existsSync(appShellPath)) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end(fs.readFileSync(appShellPath, 'utf8'));
            return;
          }
        }

        const notFoundPath = path.join(distDir, '404.html');
        if (fs.existsSync(notFoundPath)) {
          res.statusCode = 404;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(fs.readFileSync(notFoundPath, 'utf8'));
          return;
        }

        next();
      });
    },
  };
}

function securityHeadersPlugin(): Plugin {
  const devHeaders = getSecurityHeaders({isDev: true, enforceHttps: false});
  const previewHeaders = getSecurityHeaders({isDev: false, enforceHttps: false});

  return {
    name: 'security-headers',
    configureServer(server) {
      server.middlewares.use((_req, res, next) => {
        for (const [name, value] of Object.entries(devHeaders)) {
          res.setHeader(name, value);
        }
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((_req, res, next) => {
        for (const [name, value] of Object.entries(previewHeaders)) {
          res.setHeader(name, value);
        }
        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), seoDomainPlugin(), ssgRoutingPlugin(), securityHeadersPlugin()],
    build: {
      sourcemap: false,
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
