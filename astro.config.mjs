import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// PENDENTE (content/pendencias.json → "dominio"): trocar pelo domínio real antes de publicar.
// Na prévia do GitHub Pages o workflow passa PAGES_SITE e PAGES_BASE;
// sem essas variáveis o build usa o domínio definitivo.
const site = process.env.PAGES_SITE ?? 'https://www.descalcell.com.br';
const base = process.env.PAGES_BASE ?? '/';

export default defineConfig({
  site,
  base,
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
