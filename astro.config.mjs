// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  // URL produksi Vercel untuk canonical & OpenGraph thumbnail WhatsApp
  site: 'https://undangan-bivaldo-sila.vercel.app',
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: ['.trycloudflare.com'],
    },
    preview: {
      allowedHosts: ['.trycloudflare.com'],
    },
  },
  image: {
    // Sharp mengoptimasi foto studio klien ke WebP responsif saat build
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
});
