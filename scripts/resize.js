/**
 * Ресайз архива работ → assets/works/
 * Идемпотентен: пропускает уже обработанные файлы (по существованию output).
 *
 * Запуск: node scripts/resize.js
 * Зависит: npm install sharp
 */
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// ---------- Конфиг ----------
const INPUT_DIR = 'works';
const OUTPUT_DIR = 'assets/works';
const SIZES = [
  { suffix: 'sm', max: 400,  quality: 80 },  // для сетки галереи
  { suffix: 'md', max: 800,  quality: 82 },  // для лайтбокса и главной
  { suffix: 'lg', max: 1440, quality: 82 },  // для hero/серий/retina
];
const ALLOWED_EXT = ['.jpg', '.jpeg', '.png', '.webp'];

// ---------- Обработка одного файла ----------
async function processFile(filePath, relPath) {
  const ext = path.extname(filePath).toLowerCase();
  if (!ALLOWED_EXT.includes(ext)) return;

  const baseName = path.basename(filePath, ext);
  const dir = path.dirname(relPath);
  const outDir = dir === '.'
    ? OUTPUT_DIR
    : path.join(OUTPUT_DIR, dir);

  fs.mkdirSync(outDir, { recursive: true });

  for (const { suffix, max, quality } of SIZES) {
    const outPath = path.join(outDir, `${baseName}-${suffix}.webp`);

    if (fs.existsSync(outPath)) {
      console.log(`  ⏭  skip  ${outPath}`);
      continue;
    }

    try {
      await sharp(filePath)
        .rotate() // поворот по EXIF (важно для фото с iPhone)
        .resize({
          width: max,
          height: max,
          fit: 'inside',          // впиши в квадрат max×max, сохранив пропорции
          withoutEnlargement: true // не увеличивай, если оригинал меньше
        })
        .webp({ quality })
        .toFile(outPath);

      const kb = Math.round(fs.statSync(outPath).size / 1024);
      console.log(`  ✓ ${outPath}  (${kb} KB)`);
    } catch (e) {
      console.error(`  ✗ ${outPath}: ${e.message}`);
    }
  }
}

// ---------- Рекурсивный обход ----------
async function walk(dir, baseDir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue; // .DS_Store, ._*
    const fullPath = path.join(dir, entry.name);
    const relPath = path.relative(baseDir, fullPath);

    if (entry.isDirectory()) {
      await walk(fullPath, baseDir);
    } else if (entry.isFile()) {
      await processFile(fullPath, relPath);
    }
  }
}

// ---------- Main ----------
(async () => {
  console.log('🚀 Resize start');
  console.log(`   input:  ${INPUT_DIR}`);
  console.log(`   output: ${OUTPUT_DIR}`);
  console.log(`   sizes:  ${SIZES.map(s => s.suffix + '=' + s.max).join(', ')}\n`);

  if (!fs.existsSync(INPUT_DIR)) {
    console.error(`❌ Папка ${INPUT_DIR} не найдена`);
    process.exit(1);
  }

  await walk(INPUT_DIR, INPUT_DIR);
  console.log('\n✅ Готово.');
})();