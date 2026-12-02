// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  // Ganti dengan URL produksi Vercel Anda setelah deploy (untuk canonical & OpenGraph URL)
  site: 'https://undangan-online.vercel.app',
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
