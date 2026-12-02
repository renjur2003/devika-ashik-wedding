import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

const siteHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.VERCEL_URL ||
  'devika-ashik-wedding-letharajan7736-2154.vercel.app';

const siteUrl = siteHost.startsWith('http') ? siteHost : `https://${siteHost}`;

const ogUrlPlugin = () => ({
  name: 'inject-og-site-url',
  transformIndexHtml(html) {
    return html.replace(/__SITE_URL__/g, siteUrl);
  },
});

export default defineConfig({
  plugins: [react(), ogUrlPlugin()],
  css: {
    postcss: {
      plugins: [
        tailwindcss(),
        autoprefixer(),
      ],
    },
  },
});
