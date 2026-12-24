// Every guide under the "Modes" nav item, in menu order. To add one, write its
// file next to this one and list it here; the menu and pages follow.
import type { ModeGuide } from './types';
import { arena } from './arena';
import { incursions } from './incursions';
import { coliseum } from './coliseum';
import { towers } from './towers';
import { sieges } from './sieges';
import { events } from './events';
import { sideQuests } from './side-quests';
import { dailyQuests } from './daily-quests';

export type { ModeGuide, ModeSection } from './types';

export const modeGuides: ModeGuide[] = [arena, incursions, coliseum, towers, sieges, events, sideQuests, dailyQuests];

export const modesMenu = [
  { label: 'All Modes', href: '/modes' },
  ...modeGuides.map((g) => ({ label: g.title, href: `/modes/${g.id}` })),
];
