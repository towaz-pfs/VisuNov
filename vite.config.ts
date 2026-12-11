import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, Plugin} from 'vite';

function resolveSiteUrl(): string {
  const viteAppUrl = (process.env.VITE_APP_URL || '').trim();
  if (viteAppUrl) {
    return viteAppUrl.replace(/\/+$/, '');
  }
  const ghRepo = (process.env.GITHUB_REPOSITORY || '').trim();
  if (ghRepo && ghRepo.includes('/')) {
    const [owner, repo] = ghRepo.split('/');
    const ownerLower = owner.toLowerCase();
    if (repo.toLowerCase() === `${ownerLower}.github.io`) {
      return `https://${ownerLower}.github.io`;
    }
    return `https://${ownerLower}.github.io/${repo}`;
  }
  const appUrl = (process.env.APP_URL || '').trim();
  if (appUrl) {
    return appUrl.replace(/\/+$/, '');
  }
  return '';
}

function ogpFullUrlPlugin(): Plugin {
  return {
    name: 'visunov-ogp-full-url',
    transformIndexHtml(html) {
      const siteUrl = resolveSiteUrl();
      if (!siteUrl) return html;

      const ogImageUrl = `${siteUrl}/ogp.jpg`;
      const pageUrl = `${siteUrl}/`;

      let updated = html
        .replace(/content="\.\/ogp\.jpg"/g, `content="${ogImageUrl}"`)
        .replace(/"image":\s*"\.\/ogp\.jpg"/g, `"url": "${pageUrl}",\n        "image": "${ogImageUrl}"`);

      if (!updated.includes('property="og:url"')) {
        updated = updated.replace(
          '<meta property="og:type" content="website" />',
          `<link rel="canonical" href="${pageUrl}" />\n    <meta property="og:type" content="website" />\n    <meta property="og:url" content="${pageUrl}" />`
        );
      }

      return updated;
    },
  };
}

export default defineConfig(() => {
  return {
    base: './',
    plugins: [react(), tailwindcss(), ogpFullUrlPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
