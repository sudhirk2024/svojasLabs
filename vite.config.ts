import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, URL } from 'node:url';

/**
 * Static hosts that answer 200 for an SPA fallback cannot return a real 404.
 * Instead, emit a `<route>.html` shell for every route in public/sitemap.xml
 * (the single route list) plus a `404.html`, so the host serves each route as a
 * real file at its extensionless URL and answers anything else with a genuine
 * 404 — while the app still boots and renders its own not-found view.
 *
 * Files are named `<route>.html` rather than `<route>/index.html` because a
 * directory index makes the host answer `/courses` with a 308 to `/courses/`,
 * which would disagree with the no-trailing-slash canonical in the sitemap.
 */
function spaRoutePages(): Plugin {
  return {
    name: 'spa-route-pages',
    apply: 'build',
    closeBundle() {
      const dist = fileURLToPath(new URL('./dist', import.meta.url));
      const shell = join(dist, 'index.html');
      copyFileSync(shell, join(dist, '404.html'));

      const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
      const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
        .map((match) => new URL(match[1]).pathname)
        .filter((pathname) => pathname !== '/');

      for (const route of routes) {
        const page = join(dist, `${route.replace(/^\//, '')}.html`);
        mkdirSync(dirname(page), { recursive: true });
        copyFileSync(shell, page);
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const provider = env.VITE_ANALYTICS_PROVIDER;
  const hasId = provider === 'ga4' ? env.VITE_GA_MEASUREMENT_ID : env.VITE_ANALYTICS_SITE_ID;

  if (provider && !hasId) {
    console.warn(
      `[build] VITE_ANALYTICS_PROVIDER=${provider} is set but its ID is missing — analytics will stay disabled in this build.`
    );
  }
  if (!env.VITE_SITE_URL) {
    console.warn(
      '[build] VITE_SITE_URL is not set — canonical URLs, Open Graph and JSON-LD will fall back to https://nodalix-academy-web.pages.dev.'
    );
  }

  return {
    plugins: [react(), spaRoutePages()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    build: {
      target: 'es2020',
      cssCodeSplit: true,
    },
  };
});
