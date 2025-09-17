import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import ViteSitemap from 'vite-plugin-sitemap';
import fs from 'fs';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    ViteSitemap({
      hostname: 'https://shraddhamedia.com',
      onBeforeBuild: () => {
    // Only log; do NOT copy — let Vite handle public folder
    console.log('Sitemap build starting...');
      },
    }),
  ],
});

