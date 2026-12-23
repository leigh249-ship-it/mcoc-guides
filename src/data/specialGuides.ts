// Special Quest guides built from data files (not the everest content collection).
import eventGuides from './eventGuides.json';

export const dataGuides = [
  { id: 'realm-of-legends', category: 'realm-of-legends', href: '/special-quests/realm-of-legends', title: 'Realm of Legends', subtitle: 'Beyond Hope', blurb: '11 fights, no Special 3 attacks. Fight-by-fight team picks, Suicides verdicts, Wolverine counters and potion farming.' },
  { id: 'road-to-the-labyrinth', category: 'road-to-the-labyrinth', href: '/special-quests/road-to-the-labyrinth', title: 'Road to the Labyrinth', subtitle: 'RTTL', blurb: '4 chapters, 24 quests. Chapter 4 fight-by-fight team picks and Suicides verdicts, node counters and rewards.' },
  { id: 'labyrinth-of-legends', category: 'labyrinth-of-legends', href: '/special-quests/labyrinth-of-legends', title: 'Labyrinth of Legends', subtitle: 'Beyond All Hope', blurb: 'Easy path fight by fight, all 7 exploration paths, 26 Enigmatic defenders and Suicides verdicts.' },
  { id: 'abyss-of-legends', category: 'abyss-of-legends', href: '/special-quests/abyss-of-legends', title: 'Abyss of Legends', subtitle: 'Despair Given Form', blurb: 'Path 1 fight by fight, all exploration paths, Nameless Collector phases and Suicides verdicts.' },
  ...Object.entries(eventGuides).map(([id, g]) => ({ id, category: id, href: `/special-quests/guide/${id}`, title: g.title, subtitle: g.subtitle, blurb: g.blurb })),
];
