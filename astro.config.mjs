import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://shifthuman.org',
  output: 'static',
  build: {
    format: 'directory',
  },
});
