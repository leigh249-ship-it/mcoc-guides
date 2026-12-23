// Turns a champion's synergyBonuses text into groups and entries for display.
// Two formats are in use: "Outgoing: A — ... | B — ... || Incoming: ..." and
// "A (...); B (...). Incoming: ...". Separators inside brackets are left alone.
export type SynergyEntry = { name?: string; text: string };
export type SynergyGroup = { label?: 'Outgoing' | 'Incoming'; entries: SynergyEntry[] };

// Positions in `s` where `sep` starts outside any bracket.
function topLevel(s: string, sep: string): number[] {
  const at: number[] = [];
  let depth = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(' || s[i] === '[') depth++;
    else if (s[i] === ')' || s[i] === ']') depth = Math.max(0, depth - 1);
    else if (depth === 0 && s.startsWith(sep, i)) at.push(i);
  }
  return at;
}

function split(s: string, sep: string): string[] {
  const parts: string[] = [];
  let from = 0;
  for (const i of topLevel(s, sep)) {
    parts.push(s.slice(from, i));
    from = i + sep.length;
  }
  parts.push(s.slice(from));
  return parts.map((p) => p.trim()).filter(Boolean);
}

// `champions` stops a plain list of names such as "Spider-Man (Symbiote)" being read as a titled synergy.
function entry(item: string, champions: Set<string>): SynergyEntry {
  // "Name (partners) — effects"
  const dash = topLevel(item, ' — ')[0];
  if (dash !== undefined) return { name: item.slice(0, dash), text: item.slice(dash + 3) };
  // "Name (details)" or "Name (details)."
  const body = item.replace(/\.$/, '');
  if (body.endsWith(')') && !champions.has(body)) {
    let depth = 0;
    for (let i = body.length - 1; i >= 0; i--) {
      if (body[i] === ')') depth++;
      else if (body[i] === '(' && --depth === 0) {
        const name = body.slice(0, i).trim();
        return name && !topLevel(name, ',').length ? { name, text: body.slice(i + 1, -1) } : { text: item };
      }
    }
  }
  return { text: item };
}

export function parseSynergies(raw: string, champions: Set<string> = new Set()): SynergyGroup[] {
  const cut = topLevel(raw, 'Incoming:')[0];
  const parts: [SynergyGroup['label'], string][] =
    cut === undefined
      ? [[raw.startsWith('Outgoing:') ? 'Outgoing' : undefined, raw]]
      : [['Outgoing', raw.slice(0, cut)], ['Incoming', raw.slice(cut + 'Incoming:'.length)]];
  return parts
    .map(([label, s]) => {
      const text = s.replace(/\s*\|\|\s*$/, '').replace(/^\s*Outgoing:/, '').trim();
      const sep = topLevel(text, ' | ').length ? ' | ' : ';';
      let items = split(text, sep);
      // One very long "Champion (Synergy), Champion (Synergy), ..." run gets a line each.
      if (items.length === 1 && text.length > 600) items = split(text.replace(/\.$/, ''), ', ');
      return { label: text ? label : undefined, entries: items.map((item) => entry(item, champions)) };
    })
    .filter((g) => g.entries.length > 0);
}
