// The Special Quests sub menu. Names come from the MCOC wiki's list of permanent
// Special Event content. A guide goes in a section when its `category` field
// equals the section id below (page: /special-quests/section/<id>); guides without a matching category show under "Other".
// Edit this list to add, remove or reorder sections.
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
];

export const specialQuestsMenu = [
  { label: 'All Special Quests', href: '/special-quests' },
  ...SPECIAL_QUESTS.map((q) => ({ label: q.label, href: `/special-quests/section/${q.id}` })),
];
