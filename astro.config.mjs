import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://weather-dashboard.vercel.app',
  vite: {
    ssr: {
      noExternal: []
    }
  }
});
