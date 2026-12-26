import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { services } from './src/data/services.js';

function seoFiles(siteUrl) {
  const configuredSiteUrl = siteUrl?.replace(/\/$/, '');
  return {
    name: 'seo-files',
    writeBundle(options) {
      const outputDirectory = options.dir || resolve(process.cwd(), 'dist');
      mkdirSync(outputDirectory, { recursive: true });
      const sitemapPath = resolve(outputDirectory, 'sitemap.xml');
      const robotsPath = resolve(outputDirectory, 'robots.txt');
      if (!configuredSiteUrl) {
        rmSync(sitemapPath, { force: true });
        writeFileSync(robotsPath, 'User-agent: *\nAllow: /\n');
        return;
      }
      const paths = ['/', '/services', ...services.map(({ slug }) => `/services/${slug}`), '/work', '/industries', '/about', '/contact', '/privacy', '/terms'];
      writeFileSync(sitemapPath, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((path) => `  <url><loc>${configuredSiteUrl}${path}</loc></url>`).join('\n')}\n</urlset>\n`);
      writeFileSync(robotsPath, `User-agent: *\nAllow: /\nSitemap: ${configuredSiteUrl}/sitemap.xml\n`);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  return {
    plugins: [react(), seoFiles(env.VITE_SITE_URL)],
  };
});
