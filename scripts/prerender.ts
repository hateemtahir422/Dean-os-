import fs from 'fs';
import path from 'path';
import { renderRoute } from '../src/entry-server';
import {
  STATIC_PUBLIC_ROUTES,
  PRODUCTION_SITE_URL,
  normalizeSiteUrl,
  applySeoToHtmlTemplate,
  createAppShellHtml,
} from '../src/utils/seo';

function resolveOutputPath(distDir: string, routePath: string): string {
  if (routePath === '/') {
    return path.join(distDir, 'index.html');
  }
  const cleanRelative = routePath.replace(/^\/+/, '');
  return path.join(distDir, `${cleanRelative}.html`);
}

function main() {
  const distDir = path.resolve(process.cwd(), 'dist');
  const indexHtmlPath = path.join(distDir, 'index.html');

  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`Expected built Vite index.html at ${indexHtmlPath}`);
  }

  const baseTemplateHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  const configuredOrigin = normalizeSiteUrl(process.env.VITE_SITE_URL) || PRODUCTION_SITE_URL;

  // 1. Preserve an empty client-rendered SPA shell for /app, /dashboard, and fallback routes
  const appShellPath = path.join(distDir, 'app-shell.html');
  const appShellHtml = createAppShellHtml(baseTemplateHtml, configuredOrigin);
  fs.writeFileSync(appShellPath, appShellHtml, 'utf8');

  // 2. Prerender all static public routes cleanly
  for (const routePath of STATIC_PUBLIC_ROUTES) {
    const renderedAppHtml = renderRoute(routePath);
    const fullPageHtml = applySeoToHtmlTemplate(
      baseTemplateHtml,
      routePath,
      renderedAppHtml,
      configuredOrigin
    );

    const outFile = resolveOutputPath(distDir, routePath);
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, fullPageHtml, 'utf8');
    console.log(`[prerender] Wrote ${path.relative(distDir, outFile)} (${routePath})`);
  }

  console.log(
    `[prerender] Prerendered ${STATIC_PUBLIC_ROUTES.length} public routes + app-shell.html`
  );
}

main();
