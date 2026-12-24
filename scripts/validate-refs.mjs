import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CHAMPIONS_DIR = path.join(ROOT, 'src/content/champions');
const NODES_PATH = path.join(ROOT, 'src/data/nodes.json');

const CONTENT_DIRS = [
  { name: 'story', type: 'multi-path', dir: path.join(ROOT, 'src/content/story') },
  { name: 'everest', type: 'multi-path', dir: path.join(ROOT, 'src/content/everest') },
  { name: 'epilogue', type: 'multi-path', dir: path.join(ROOT, 'src/content/epilogue') },
];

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

const errors = [];

const championFiles = getJsonFiles(CHAMPIONS_DIR);
const validChamps = new Set(
  championFiles.map((filePath) =>
    path
      .relative(CHAMPIONS_DIR, filePath)
      .replace(/\.json$/, '')
      .replace(/\\/g, '/')
  )
);

const validNodes = new Set(
  Object.keys(JSON.parse(fs.readFileSync(NODES_PATH, 'utf8')))
);

function checkChamp(id, file, location) {
  if (!validChamps.has(id)) {
    errors.push(`[CHAMP] ${file} -> ${location}: unknown championId "${id}"`);
  }
}

function checkNode(id, file, location) {
  if (!validNodes.has(id)) {
    errors.push(`[NODE]  ${file} -> ${location}: unknown nodeId "${id}"`);
  }
}

function validateTeams(teams, file, prefix) {
  if (!teams) return;
  for (const mode of ['standard', 'suicides']) {
    (teams[mode] ?? []).forEach((slot, i) => {
      checkChamp(slot.champId, file, `${prefix}.teams.${mode}[${i}].champId`);
    });
  }
}

function validateFights(fights, file, prefix) {
  (fights ?? []).forEach((fight, i) => {
    const loc = `${prefix}.fights[${i}]`;
    checkChamp(fight.defenderId, file, `${loc}.defenderId`);
    (fight.nodeIds ?? []).forEach((nid, j) => checkNode(nid, file, `${loc}.nodeIds[${j}]`));
    (fight.standardCounters ?? []).forEach((cid, j) => checkChamp(cid, file, `${loc}.standardCounters[${j}]`));
    (fight.suicideCounters ?? []).forEach((cid, j) => checkChamp(cid, file, `${loc}.suicideCounters[${j}]`));
  });
}

function validateMultiPathGuide(data, relPath) {
  (data.globalNodeIds ?? []).forEach((nid, i) =>
    checkNode(nid, relPath, `globalNodeIds[${i}]`)
  );
  (data.paths ?? []).forEach((p, i) => {
    const prefix = `paths[${i}] (${p.id ?? 'unnamed'})`;
    (p.pathNodeIds ?? []).forEach((nid, j) =>
      checkNode(nid, relPath, `${prefix}.pathNodeIds[${j}]`)
    );
    validateTeams(p.teams, relPath, prefix);
    validateFights(p.fights, relPath, prefix);
  });
  (data.bosses ?? []).forEach((boss, i) => {
    const prefix = `bosses[${i}]`;
    checkChamp(boss.defenderId, relPath, `${prefix}.defenderId`);
    (boss.nodeIds ?? []).forEach((nid, j) =>
      checkNode(nid, relPath, `${prefix}.nodeIds[${j}]`)
    );
    (boss.standardCounters ?? []).forEach((cid, j) =>
      checkChamp(cid, relPath, `${prefix}.standardCounters[${j}]`)
    );
    (boss.suicideCounters ?? []).forEach((cid, j) =>
      checkChamp(cid, relPath, `${prefix}.suicideCounters[${j}]`)
    );
  });
}

for (const filePath of championFiles) {
  const relPath = path.relative(ROOT, filePath);
  let data;
  try {
    data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (err) {
    errors.push(`[JSON]  ${relPath}: invalid JSON (${err.message})`);
    continue;
  }
  (data.notableSynergies ?? []).forEach((syn, i) => {
    checkChamp(syn.partnerId, relPath, `notableSynergies[${i}].partnerId`);
  });
}

let guidesChecked = 0;

for (const { type, dir } of CONTENT_DIRS) {
  for (const filePath of getJsonFiles(dir)) {
    const relPath = path.relative(ROOT, filePath);
    let data;
    try {
      data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (err) {
      errors.push(`[JSON]  ${relPath}: invalid JSON (${err.message})`);
      continue;
    }
    guidesChecked++;
    if (type === 'single-path') {
      validateTeams(data.teams, relPath, 'root');
      validateFights(data.fights, relPath, 'root');
    } else {
      validateMultiPathGuide(data, relPath);
    }
  }
}

if (errors.length > 0) {
  console.error(`\n❌ Reference validation failed (${errors.length} error${errors.length === 1 ? '' : 's'}):\n`);
  for (const err of errors) console.error(`  ${err}`);
  console.error('');
  process.exit(1);
}

// The site's guides live in src/data and are checked by validate-guides.mjs; this only counts files in src/content.
console.log(`✅ Validated ${guidesChecked} content guide file(s) and ${validChamps.size} champion file(s) against ${validNodes.size} nodes.`);
