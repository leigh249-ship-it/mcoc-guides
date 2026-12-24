// Finds the champions a piece of guide text picks.
// Short names the guides use, mapped to the champion page name.
const ALIASES: Record<string, string> = {
  Aegon: 'Ægon', G2099: 'Guillotine 2099', CGR: 'Cosmic Ghost Rider', Corvus: 'Corvus Glaive',
  'Prof X': 'Professor X', Kitty: 'Kitty Pryde', Kate: 'Kate Bishop', OML: 'Old Man Logan',
  Hood: 'The Hood', Serpent: 'The Serpent', Overseer: 'The Overseer',
  'Mr. Fantastic': 'Mister Fantastic', 'Mr. Negative': 'Mister Negative', 'Mr. Sinister': 'Mister Sinister',
  'Deathless Thanos': 'Thanos (Deathless)', 'Deathless She-Hulk': 'She-Hulk (Deathless)',
  'Deathless King Groot': 'King Groot (Deathless)', 'Deathless Guillotine': 'Guillotine (Deathless)',
  'Deathless Vision': 'Vision (Deathless)',
  'Immortal Abomination': 'Abomination (Immortal)', 'Immortal Hulk': 'Hulk (Immortal)', 'Immortal Iron Fist': 'Iron Fist (Immortal)',
  'Stark Spidey': 'Spider-Man (Stark Enhanced)', 'Stark Spider-Man': 'Spider-Man (Stark Enhanced)',
  'Stealth Spidey': 'Spider-Man (Stealth Suit)', 'Spider-Man Supreme': 'Spider-Man (Supreme)',
  'Spider-Man (Pavitr)': 'Spider-Man (Pavitr Prabhakar)', 'Miles Morales': 'Spider-Man (Miles Morales)',
  'Black Widow (CV)': 'Black Widow (Claire Voyant)', 'Black Widow Claire Voyant': 'Black Widow (Claire Voyant)',
  'Claire Voyant': 'Black Widow (Claire Voyant)', 'Black Widow Deadly Origin': 'Black Widow (Deadly Origin)',
  'Captain America (IW)': 'Captain America (Infinity War)', 'Captain America Infinity War': 'Captain America (Infinity War)',
  'Cap IW': 'Captain America (Infinity War)', 'Iron Man (IW)': 'Iron Man (Infinity War)',
  'Captain Marvel Classic': 'Captain Marvel (Classic)', 'Scarlet Witch Classic': 'Scarlet Witch (Classic)',
  'Vision Aarkus': 'Vision (Aarkus)', "Daredevil Hell's Kitchen": "Daredevil (Hell's Kitchen)",
  'Joaquin Torres': 'Falcon (Joaquín Torres)', 'Kamala Khan': 'Ms. Marvel (Kamala Khan)',
  'White Magneto': 'Magneto (House of X)', 'X-23': 'Wolverine (X-23)',
  'Future Ant-Man': 'Ant-Man (Future)', 'Carina Tivan': 'Carina', 'Magneto (Red)': 'Magneto', 'Captain Marvel (Movie)': 'Captain Marvel',
  'Infamous Iron Man': 'Iron Man (Infamous)', 'Spider-Woman': 'Spider-Woman (Jessica Drew)', 'Sam Wilson': 'Captain America (Sam Wilson)',
};

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Returns a function that lists the champions a piece of guide text picks.
export function championPicker(names: string[]) {
  const target = new Map<string, string>([...names.map((n) => [n, n] as const), ...Object.entries(ALIASES).filter(([, n]) => names.includes(n))]);
  const re = new RegExp(`(?<![\\p{L}\\p{N}])(${[...target.keys()].sort((a, b) => b.length - a.length).map(escape).join('|')})(?![\\p{L}\\p{N}])`, 'gu');
  // "Spider-Man (Stealth Suit — note)" is the champion followed by a note.
  const variants = names.filter((n) => / \(.+\)$/.test(n)).map((n) => n.match(/\((.+)\)$/)![1]);
  const noted = new RegExp(`\\((${[...new Set(variants)].map(escape).join('|')})\\s*(?:—|,| - )\\s*`, 'g');

  return (text: string): string[] => {
    const found: { name: string; at: number }[] = [];
    // Hide champion names (some contain brackets) before reading the sentence's own brackets.
    const masked = text.replace(noted, '($1) (').replace(re, (m, _n, at: number, all: string) => {
      const before = all.slice(0, at);
      const after = all.slice(at + m.length);
      // Named as the opponent, a synergy partner or a pre-fight, not as the pick.
      const other = /(?:\b(?:for|vs\.?|against|with|via)|\bw\/)\s+(?:the\s+)?$/i.test(before)
        || /^(?:['’]s (?:Challeng|synergy)| synergy| pre-?fight| \(pre-?fight| \(Orochi)/i.test(after);
      found.push({ name: other ? '' : target.get(m)!, at: 0 });
      return `§${found.length - 1}§`;
    });
    // Names inside brackets count only for alternatives ("or X") and lists ("X, Y").
    const skip = new Set<number>();
    for (const [group] of masked.matchAll(/\((?:[^()]|\([^()]*\))*\)/g)) {
      const inner = group.slice(1, -1).trim();
      if (/^or /i.test(inner) || (/^§\d+§/.test(inner) && /[,+]/.test(inner))) continue;
      for (const m of inner.matchAll(/§(\d+)§/g)) skip.add(Number(m[1]));
    }
    return [...new Set(found.filter((f, i) => f.name && !skip.has(i)).map((f) => f.name))];
  };
}
