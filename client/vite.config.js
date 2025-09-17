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
      // Ensure robots.txt exists before generating sitemap
      onBeforeBuild: () => {
        const publicPath = path.resolve(__dirname, 'public', 'robots.txt');
        const distPath = path.resolve(__dirname, 'dist', 'robots.txt');

        if (!fs.existsSync(distPath) && fs.existsSync(publicPath)) {
          fs.mkdirSync(path.dirname(distPath), { recursive: true });
          fs.copyFileSync(publicPath, distPath);
        }
      },
    }),
  ],
});
