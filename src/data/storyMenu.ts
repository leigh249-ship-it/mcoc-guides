// The Story sub menu. Edit STORY_ACTS to add or remove an Act; the nav dropdown
// and the sections on /story both read from here.
export const STORY_ACTS = [9, 8, 7, 6];

export const storyMenu = [
  { label: 'All Story Quests', href: '/story' },
  ...STORY_ACTS.map((act) => ({ label: `Act ${act}`, href: `/story#act-${act}` })),
  { label: 'The Epilogue', href: '/story#epilogue' },
];
