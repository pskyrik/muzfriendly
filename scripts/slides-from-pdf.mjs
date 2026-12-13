// Převede PDF prezentace workshopů na obrázky snímků pro prohlížeč prezentací.
// Použití: npm run slides
// Vstup: content/downloads/*.json s kind "presentation" a format "pdf".
// Výstup: public/slides/<id>/NN.webp a src/lib/slides.json (rozměry a text snímků pro alt).
// Po změně PDF prezentace příkaz spusťte znovu a výsledek commitněte.
import fs from 'node:fs';
import path from 'node:path';
import { createCanvas } from '@napi-rs/canvas';
import sharp from 'sharp';
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const WIDTH = 1600; // šířka snímku v px
const QUALITY = 78;

const decks = fs.readdirSync(path.join(ROOT, 'content/downloads'))
  .filter((f) => f.endsWith('.json'))
  .map((f) => ({ id: f.replace(/\.json$/, ''), ...JSON.parse(fs.readFileSync(path.join(ROOT, 'content/downloads', f), 'utf8')) }))
  .filter((d) => d.kind === 'presentation' && d.format === 'pdf');

const clean = (s) => s.replace(/\s+/g, ' ').replace(/\s([,.;:!?])/g, '$1').trim();
const manifest = {};

for (const d of decks) {
  const src = path.join(ROOT, 'public/downloads', d.file);
  const outDir = path.join(ROOT, 'public/slides', d.id);
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });
  const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(src)), disableFontFace: true, useSystemFonts: false, verbosity: 0, standardFontDataUrl: path.join(ROOT, "node_modules/pdfjs-dist/standard_fonts/").replaceAll("\\", "/") }).promise;
  const slides = [];
  let width = 0; let height = 0;
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n);
    const base = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({ scale: WIDTH / base.width });
    const canvas = createCanvas(Math.round(viewport.width), Math.round(viewport.height));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, canvas, viewport }).promise;
    const name = `${String(n).padStart(2, '0')}.webp`;
    await sharp(canvas.toBuffer('image/png')).webp({ quality: QUALITY }).toFile(path.join(outDir, name));
    const text = clean((await page.getTextContent()).items.map((i) => ('str' in i ? i.str + (i.hasEOL ? ' ' : '') : '')).join(''));
    slides.push({ src: `/slides/${d.id}/${name}`, text });
    width = canvas.width; height = canvas.height;
  }
  manifest[d.id] = { pdf: d.file, width, height, slides };
  const kb = Math.round(fs.readdirSync(outDir).reduce((s, f) => s + fs.statSync(path.join(outDir, f)).size, 0) / 1024);
  console.log(`${d.id}: ${slides.length} snímků, ${width}×${height}, ${kb} kB`);
}

fs.writeFileSync(path.join(ROOT, 'src/lib/slides.json'), JSON.stringify(manifest, null, 2) + '\n');
