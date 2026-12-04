import { defineConfig } from 'astro/config';
import cliente from './cliente/config';

export default defineConfig({
  site: cliente.url,
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    // Todo el CSS en archivos externos: compatible con una CSP estricta (style-src 'self').
    inlineStylesheets: 'never',
  },
  devToolbar: { enabled: false },
  vite: {
    build: { assetsInlineLimit: 0 }, // nada de data: URIs para fuentes
  },
});
