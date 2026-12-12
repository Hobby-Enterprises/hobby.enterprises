import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';

// Fills <!-- SAUCES --> in boring.html from src/data/sauces.json at build time, so the plain
// version lists the sauces without needing JavaScript.
function boringSauceList(): Plugin {
  const esc = (v: string) =>
    v.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
  return {
    name: 'boring-sauce-list',
    transformIndexHtml(html) {
      if (!html.includes('<!-- SAUCES -->')) return html;
      const file = resolve(import.meta.dirname, 'src/data/sauces.json');
      const sauces: Array<{
        name: string;
        heat: string | null;
        description: string;
        sizes: string[];
      }> = JSON.parse(readFileSync(file, 'utf8'));
      const items = sauces
        .map(
          (s) =>
            `<li><strong>${esc(s.name)}</strong>: ${esc(s.description)}` +
            ` Heat: ${esc(s.heat ?? '[OWNER TO PROVIDE]')}. Sizes: ${esc(s.sizes.join(', '))}.</li>`,
        )
        .join('\n      ');
      return html.replace('<!-- SAUCES -->', `<ul>\n      ${items}\n    </ul>`);
    },
  };
}

export default defineConfig({
  // Relative asset paths, so dist/ works from any host and any subfolder.
  base: './',
  plugins: [boringSauceList()],
  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true },
  build: {
    // Not "assets": the site is published at the root of hobby.enterprises next to that site's
    // own assets/ folder, so ours gets a name of its own.
    assetsDir: 'sauce-assets',
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        boring: resolve(import.meta.dirname, 'boring.html'),
        shop: resolve(import.meta.dirname, 'shop.html'),
      },
    },
  },
});
