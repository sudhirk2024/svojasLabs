import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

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
      '[build] VITE_SITE_URL is not set — canonical URLs, Open Graph and JSON-LD will use the placeholder domain.'
    );
  }

  return {
    plugins: [react()],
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
