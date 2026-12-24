// Checks the real guide data in src/data (story.json, carina.json, specialGuides), which validate-refs.mjs does not cover:
//  1. every "Use" / "Backup" / counter pick names a champion that has a page here,
//  2. Carina's Challenges only suggest champions allowed by the challenge's own tag or class rule,
//  3. every Special Quest section links to a guide that exists.
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';

const DATA = path.join(process.cwd(), 'src/data');
const out = await build({
  stdin: {
    contents: `export { championPicker } from './championPicker';
export { allStoryQuests } from './story';
export { carinaChallenges } from './carina';
export { SPECIAL_QUESTS } from './specialQuests';
export { dataGuides } from './specialGuides';`,
    resolveDir: DATA, loader: 'ts',
  },
  bundle: true, format: 'esm', platform: 'node', write: false, logLevel: 'error',
});
const { championPicker, allStoryQuests, carinaChallenges, SPECIAL_QUESTS, dataGuides } =
  await import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].contents).toString('base64')}`);

const dir = path.join(process.cwd(), 'src/content/champions');
const champs = new Map(fs.readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => {
  const d = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  return [d.name, d];
}));
const pick = championPicker([...champs.keys()]);
const errors = [];
let picks = 0;

// Picks that describe a kind of champion instead of naming one.
const GENERIC = /^(any\b|none\b|full\b|#|cyclops$|.*pre-?fight)/i;
function checkPick(text, where) {
  if (typeof text !== 'string' || !text.trim()) return;
  for (const part of text.split(/\s+\/\s+/)) {
    const name = part.replace(/^\d-Star /, '').trim();
    picks++;
    if (!GENERIC.test(name) && pick(name).length === 0) errors.push(`${where}: no champion page matches "${name}"`);
  }
}

for (const { quest } of allStoryQuests()) {
  for (const p of quest.pathGuide?.paths ?? []) for (const f of p.fights) {
    checkPick(f.primaryChamp, `Story ${quest.id}, ${f.defender}`);
    checkPick(f.backupChamp, `Story ${quest.id}, ${f.defender}`);
  }
  for (const b of quest.bosses) for (const c of b.recommendedCounters ?? []) checkPick(c.champion, `Story ${quest.id}, boss ${b.name}`);
}

// Tags and classes a challenge allows, read from its "#Tag Champions only" rule. Null when the rule is not about tags.
const letters = (s) => s.toLowerCase().replace(/[^a-z]/g, '').replace(/s$/, '');
const TAG_NAMES = { villainsofthecontest: 'villainofthecontest', dimensionalbeings: 'dimensionalbeing' };
function allows(rule) {
  const tags = [...rule.matchAll(/#([A-Z][\w'’ -]*?)(?=\s+Champions|,|\s+and|$)/g)].map((m) => TAG_NAMES[m[1].toLowerCase().replace(/[^a-z]/g, '')] ?? letters(m[1]));
  if (tags.length) return (c) => c.tags.some((t) => tags.includes(letters(t)));
  if (/Non-Mystic/.test(rule)) return (c) => c.class !== 'Mystic';
  const cls = rule.match(/\b(Mutant|Cosmic|Tech|Skill|Science|Mystic)( Class)? Champions only/)?.[1];
  return cls ? (c) => c.class === cls : null;
}
let ruled = 0;
for (const c of carinaChallenges) {
  const ok = allows(c.rosterRestriction);
  const g = c.pathGuide;
  const fights = (g?.pathFights ?? []).flatMap((f) => [[f.primaryChamp, f.defender], [f.backupChamp, f.defender]]);
  for (const [t, d] of fights) checkPick(t, `Carina's ${c.id}, ${d}`);
  if (!ok) continue;
  ruled++;
  const lists = [[c.standard.teams, 'standard team'], [c.suicides.teams, 'Suicides team'], [c.suicides.alternateTeamGuide, 'alternate Suicides team'], [g?.recommendedTeam, 'recommended team'], ...fights];
  for (const [text, where] of lists) {
    // Text in brackets is a remark ("Purgatory (capture Ægon's soul)"), so only the pick itself counts.
    for (const name of text ? pick(text) : []) {
      if (!ok(champs.get(name))) errors.push(`Carina's ${c.id}, ${where}: ${name} does not meet "${c.rosterRestriction}"`);
    }
  }
}

for (const q of SPECIAL_QUESTS) {
  const guides = dataGuides.filter((g) => g.category === q.id);
  if (guides.length !== 1 || guides[0].href !== q.href) errors.push(`Special Quests: "${q.label}" links to ${q.href}, which is not its guide`);
}

if (!picks || !ruled) errors.push('Nothing was checked: the guide data was not found.');
if (errors.length) {
  console.error(`\n❌ Guide validation failed (${errors.length}):\n`);
  for (const e of new Set(errors)) console.error(`  ${e}`);
  process.exit(1);
}
console.log(`✅ Checked ${picks} champion picks and the entry rules of ${ruled} Carina's Challenges.`);
