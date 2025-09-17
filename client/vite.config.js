import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import ViteSitemap from 'vite-plugin-sitemap'
import fs from 'fs'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'create-robots-txt',
      buildStart() {
        // Ensure dist directory exists
        if (!fs.existsSync('dist')) {
          fs.mkdirSync('dist', { recursive: true });
        }
        // Create robots.txt
        fs.writeFileSync('dist/robots.txt', 
          'User-agent: *\nAllow: /\nSitemap: https://shraddhamedia.com/sitemap.xml'
        );
      }
    },
    ViteSitemap({
      hostname: 'https://shraddhamedia.com',
      generateRobotsTxt: false // We're creating it manually now
    })
  ]
})
