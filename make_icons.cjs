// Render Lucide SVG icons to crisp PNGs in the presentation's teal colour.
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const dir = __dirname;
const svgDir = path.join(dir, 'icons', 'svg');
const outDir = path.join(dir, 'icons');
const SIZE = 256;

const icons = {
  assessment: 'clipboard-check',
  certification: 'award',
  analysis: 'sliders-horizontal',
  advisor: 'message-circle-more',
  twin: 'copy',
  analytics: 'chart-column',
  shield: 'shield-check',
  selection: 'user-round-check',
};

(async () => {
  for (const [target, name] of Object.entries(icons)) {
    let svg = fs.readFileSync(path.join(svgDir, `${name}.svg`), 'utf8');
    svg = svg.replace(/stroke="currentColor"/, 'stroke="#0B6E79"')
             .replace(/stroke-width="2"/, 'stroke-width="1.5"')
             .replace(/width="24"/, `width="${SIZE}"`)
             .replace(/height="24"/, `height="${SIZE}"`);
    await sharp(Buffer.from(svg)).png().toFile(path.join(outDir, `${target}.png`));
  }
  console.log('icons written');
})();
