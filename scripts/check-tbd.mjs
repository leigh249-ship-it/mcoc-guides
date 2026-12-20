import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CHAMPIONS_DIR = path.join(ROOT, 'src/content/champions');

function getJsonFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...getJsonFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.json')) {
      results.push(fullPath);
    }
  }
  return results;
}

function findTbdFields(obj, prefix = '') {
  const hits = [];
  if (typeof obj === 'string') {
    if (obj.trim().toUpperCase() === 'TBD') hits.push(prefix || '(root)');
    return hits;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, i) => hits.push(...findTbdFields(item, `${prefix}[${i}]`)));
    return hits;
  }
  if (obj && typeof obj === 'object') {
    for (const [key, value] of Object.entries(obj)) {
      const nextPrefix = prefix ? `${prefix}.${key}` : key;
      hits.push(...findTbdFields(value, nextPrefix));
    }
  }
  return hits;
}

const files = getJsonFiles(CHAMPIONS_DIR).sort();

if (files.length === 0) {
  console.log('No champion JSON files found in src/content/champions/.');
  process.exit(0);
}

const incomplete = [];

for (const filePath of files) {
  const relPath = path.relative(CHAMPIONS_DIR, filePath).replace(/\\/g, '/');
  let data;
  try {
    data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (err) {
    console.error(`❌ Invalid JSON in ${relPath}: ${err.message}`);
    continue;
  }
  const tbdFields = findTbdFields(data);
  if (tbdFields.length > 0) {
    incomplete.push({ file: relPath, name: data.name ?? relPath, fields: tbdFields });
  }
}

const total = files.length;
const completed = total - incomplete.length;
const pct = Math.round((completed / total) * 100);

console.log(`\nChampion Progress: ${completed}/${total} complete (${pct}%)\n`);

if (incomplete.length === 0) {
  console.log('✅ All champion files are filled in—no TBD placeholders left!');
} else {
  console.log(`⚠️  ${incomplete.length} file(s) still have TBD placeholders:\n`);
  for (const item of incomplete) {
    console.log(`  • ${item.file} (${item.name})`);
    console.log(`    Missing: ${item.fields.join(', ')}`);
  }
  console.log('');
  process.exitCode = 1;
}
