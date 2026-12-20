import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SEED_PATH = path.join(ROOT, 'scripts/roster-seed.txt');
const OUTPUT_DIR = path.join(ROOT, 'src/content/champions');

const VALID_CLASSES = new Set(['Mutant', 'Cosmic', 'Tech', 'Skill', 'Science', 'Mystic']);
const VALID_SUICIDE = new Set(['Friendly', 'Neutral', 'Unfriendly']);

function toSlug(name) {
  return name
    .toLowerCase()
    .replace(/[()]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function splitList(str) {
  if (!str) return [];
  return str.split(',').map((s) => s.trim()).filter(Boolean);
}

if (!fs.existsSync(SEED_PATH)) {
  console.error(`❌ Seed file not found: ${SEED_PATH}`);
  process.exit(1);
}

fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const lines = fs
  .readFileSync(SEED_PATH, 'utf8')
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith('#'));

let created = 0;
let skipped = 0;
let invalid = 0;

for (const [index, line] of lines.entries()) {
  const [rawName, rawClass, rawTags, rawImmunities, rawSuicide] = line
    .split('|')
    .map((part) => part.trim());

  if (!rawName || !VALID_CLASSES.has(rawClass)) {
    console.warn(`⚠️  Line ${index + 1} skipped (invalid name or class): "${line}"`);
    invalid++;
    continue;
  }

  const slug = toSlug(rawName);
  const filePath = path.join(OUTPUT_DIR, `${slug}.json`);

  if (fs.existsSync(filePath)) {
    skipped++;
    continue;
  }

  const suicideRating = VALID_SUICIDE.has(rawSuicide) ? rawSuicide : 'Neutral';

  const template = {
    name: rawName,
    class: rawClass,
    tags: splitList(rawTags),
    immunities: splitList(rawImmunities),
    utility: [],
    suicideRating,
    awakening: {
      needed: 'Nice to Have',
      sigLevel: 'TBD',
      summary: 'TBD',
    },
    rotations: {
      short: 'TBD',
      long: 'TBD',
    },
    defenseTips: 'TBD',
    notableSynergies: [],
  };

  fs.writeFileSync(filePath, JSON.stringify(template, null, 2) + '\n', 'utf8');
  created++;
}

console.log(`✅ Scaffold complete: ${created} created, ${skipped} skipped (already exist), ${invalid} invalid.`);
