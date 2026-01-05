import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  server: {
    open: '/chapters/00-tailwind-intro/tailwind-intro.html',
  },
  build: {
    rollupOptions: {
      input: {
        intro: resolve(
          __dirname,
          'chapters/00-tailwind-intro/tailwind-intro.html'
        ),
        layout: resolve(
          __dirname,
          'chapters/01-tailwind-layout/tailwind-layout.html'
        ),
        responsive: resolve(
          __dirname,
          'chapters/02-responsive-tailwind/responsive-tailwind.html'
        ),
        state: resolve(
          __dirname,
          'chapters/03-state-aware-tailwind/state-aware-tailwind.html'
        ),
      },
    },
  },
});
