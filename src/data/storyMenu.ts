// The Story sub menu. Edit STORY_ACTS to add or remove an Act; the nav dropdown,
// the Story page and the per-Act pages all read from here.
// The Epilogue is treated as Act 10 (its guides live in the "epilogue" collection).
export const STORY_ACTS = [
  { act: 10, label: 'Act 10', note: 'The Epilogue' },
  { act: 9, label: 'Act 9', note: '' },
  { act: 8, label: 'Act 8', note: '' },
  { act: 7, label: 'Act 7', note: '' },
  { act: 6, label: 'Act 6', note: '' },
  { act: 5, label: 'Act 5', note: '' },
  { act: 4, label: 'Act 4', note: '' },
  { act: 3, label: 'Act 3', note: '' },
  { act: 2, label: 'Act 2', note: '' },
  { act: 1, label: 'Act 1', note: '' },
];

export const storyMenu = [
  { label: 'All Story Quests', href: '/story' },
  ...STORY_ACTS.map((a) => ({
    label: a.note ? `${a.label} · ${a.note}` : a.label,
    href: `/story/act/${a.act}`,
  })),
];
