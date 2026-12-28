import { copyFileSync, cpSync, readdirSync, unlinkSync } from 'node:fs';

// GitHub Pages serves main at /. Copy only the generated site, never source files.
const assets = 'site-assets';
const built = new Set(readdirSync(`dist/${assets}`));
cpSync(`dist/${assets}`, assets, { recursive: true });
copyFileSync('dist/index.html', 'index.html');

for (const file of readdirSync(assets)) {
  if (/^index-[\w-]+\.(js|css)$/.test(file) && !built.has(file)) {
    unlinkSync(`${assets}/${file}`);
  }
}
