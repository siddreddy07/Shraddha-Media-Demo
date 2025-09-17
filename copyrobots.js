// copy-robots.js
import fs from 'fs';
import path from 'path';

const publicPath = path.resolve('./client/public/robots.txt');
const distPath = path.resolve('./client/dist/robots.txt');

// Ensure dist folder exists
fs.mkdirSync(path.dirname(distPath), { recursive: true });

// Copy robots.txt
fs.copyFileSync(publicPath, distPath);
console.log('robots.txt copied to dist');
