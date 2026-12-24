// The Special Quests sub menu. Names come from the MCOC wiki's list of permanent
// Special Event content. A guide goes in a section when its `category` field
// equals the section id below. Every section has one guide, so its link goes straight there (`href`);
// the old /special-quests/section/<id> addresses redirect in public/_redirects.
// Edit this list to add, remove or reorder sections.
const OWN_PAGE = ['realm-of-legends', 'road-to-the-labyrinth', 'labyrinth-of-legends', 'abyss-of-legends'];
export const SPECIAL_QUESTS = [
  { id: 'realm-of-legends', label: 'Realm of Legends' },
  { id: 'road-to-the-labyrinth', label: 'Road to the Labyrinth' },
  { id: 'labyrinth-of-legends', label: 'Labyrinth of Legends' },
  { id: 'abyss-of-legends', label: 'Abyss of Legends' },
  { id: 'grandmasters-gauntlet', label: "The Grandmaster's Gauntlet" },
  { id: 'eternity-of-pain', label: 'Eternity of Pain' },
  { id: 'shooting-stars', label: 'Shooting Stars' },
  { id: 'paragon-gauntlet', label: 'Paragon Gauntlet' },
  { id: 'necropolis', label: 'The Necropolis' },
  { id: 'crucible', label: 'The Crucible' },
  { id: 'deathless-mausoleum', label: 'Deathless Mausoleum' },
  { id: 'epoch-of-pain', label: 'The Epoch of Pain' },
  { id: 'valiant-gauntlet', label: 'Valiant Gauntlet' },
  { id: 'wheel-of-fate', label: 'Wheel of Fate' },
  { id: 'revenge-of-legends', label: 'Revenge of Legends' },
].map((q) => ({ ...q, href: OWN_PAGE.includes(q.id) ? `/special-quests/${q.id}` : `/special-quests/guide/${q.id}` }));

export const specialQuestsMenu = [
  { label: 'All Special Quests', href: '/special-quests' },
  ...SPECIAL_QUESTS.map((q) => ({ label: q.label, href: q.href })),
];
