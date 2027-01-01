/**
 * Переименовывает "обр" / " обр" → "-obr" в works/1/
 * и чистит старые WebP для этой папки.
 * Идемпотентен: повторный запуск ничего не меняет.
 *
 * Запуск: node scripts/rename-obr.js
 */
const fs = require('fs');
const path = require('path');

const DIR = 'works/1';
const ASSETS_DIR = 'assets/works/1';

if (!fs.existsSync(DIR)) {
  console.error(`❌ Папка ${DIR} не найдена`);
  process.exit(1);
}

// ---------- Шаг 1: переименование ----------
const files = fs.readdirSync(DIR);
let renamed = 0, skipped = 0, conflicts = 0;

files.forEach(file => {
  if (file.startsWith('.')) return; // .DS_Store, ._*

  const ext = path.extname(file);
  const base = path.basename(file, ext);

  // Заменяем "обр" (с пробелами вокруг или без) на "-obr"
  const newBase = base
    .replace(/\s*обр\s*/g, '-obr')
    .replace(/-+/g, '-')          // схлопнуть "--" в "-"
    .replace(/^-|-$/g, '');       // убрать крайние дефисы

  const newName = newBase + ext;

  if (newName === file) {
    console.log(`  ⏭  skip  ${file}`);
    skipped++;
    return;
  }

  const oldPath = path.join(DIR, file);
  const newPath = path.join(DIR, newName);

  if (fs.existsSync(newPath)) {
    console.log(`  ⚠  conflict  ${file} → ${newName} (already exists)`);
    conflicts++;
    return;
  }

  fs.renameSync(oldPath, newPath);
  console.log(`  ✓  ${file}  →  ${newName}`);
  renamed++;
});

console.log(`\n✅ Rename: ${renamed} renamed, ${skipped} skipped, ${conflicts} conflicts\n`);

// ---------- Шаг 2: чистка старых WebP ----------
if (fs.existsSync(ASSETS_DIR)) {
  let deleted = 0;
  fs.readdirSync(ASSETS_DIR).forEach(f => {
    if (f.endsWith('.webp')) {
      fs.unlinkSync(path.join(ASSETS_DIR, f));
      deleted++;
    }
  });
  console.log(`🗑️  Удалено ${deleted} старых WebP из ${ASSETS_DIR}\n`);
}

console.log('Дальше: node scripts/resize.js — пересоздаст WebP с новыми именами.');