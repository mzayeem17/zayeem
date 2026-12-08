import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mzayeem17.github.io',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  server: { host: '127.0.0.1', port: 4173 },
});
