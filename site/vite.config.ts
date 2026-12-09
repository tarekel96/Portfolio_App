import { writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
// Explicit path with extension: Vite's native config loader cannot resolve a
// directory index or an extensionless import here.
import { caseStudies, portfolioPage, site } from './src/content/index.ts';

const distDir = join(dirname(fileURLToPath(import.meta.url)), 'dist');

/**
 * Generates sitemap.xml from the content model at build time, so adding a case
 * study never means remembering to update the sitemap by hand.
 */
function sitemap(): Plugin {
  return {
    name: 'generate-sitemap',
    apply: 'build',
    async closeBundle() {
      const paths = ['/', portfolioPage.path, ...caseStudies.map((study) => `/work/${study.id}`)];
      const lastmod = new Date().toISOString().slice(0, 10);

      const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...paths.map(
          (path) =>
            `  <url><loc>${site.url}${path}</loc><lastmod>${lastmod}</lastmod></url>`,
        ),
        '</urlset>',
        '',
      ].join('\n');

      await writeFile(join(distDir, 'sitemap.xml'), xml, 'utf8');
    },
  };
}

export default defineConfig({
  plugins: [react(), sitemap()],
  build: {
    // Keep the largest third-party dependencies in their own chunk so content
    // edits don't invalidate the vendor cache.
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('@mui') || id.includes('@emotion')) return 'mui';
          if (/[\\/]react(-dom|-router|-router-dom)?[\\/]/.test(id)) return 'react';
          return undefined;
        },
      },
    },
  },
});
