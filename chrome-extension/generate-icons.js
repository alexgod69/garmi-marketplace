// Run with: node generate-icons.js
// Generates simple orange-flame SVG icons as PNG placeholders
const fs = require('fs');
const path = require('path');

const sizes = [16, 48, 128];
const svg = (size) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${size * 0.18}" fill="#f97316"/>
  <text x="50%" y="62%" dominant-baseline="middle" text-anchor="middle"
    font-family="Arial,sans-serif" font-weight="900" fill="white"
    font-size="${size * 0.55}">G</text>
</svg>`;

const dir = path.join(__dirname, 'icons');
if (!fs.existsSync(dir)) fs.mkdirSync(dir);

sizes.forEach((s) => {
  fs.writeFileSync(path.join(dir, `icon${s}.svg`), svg(s));
  console.log(`Written icon${s}.svg`);
});
console.log('Note: for real PNGs, convert SVGs with a tool like sharp or Inkscape.');
