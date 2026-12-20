import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const teamSlotSchema = z.object({
  champId: z.string(),
  role: z.string().default('Core'),
  isFlex: z.boolean().default(false),
  notes: z.string().optional(),
});

const fightSchema = z.object({
  defenderId: z.string(),
  nodeIds: z.array(z.string()).default([]),
  notes: z.string().optional(),
  standardCounters: z.array(z.string()).default([]),
  suicideCounters: z.array(z.string()).default([]),
});

const pathSchema = z.object({
  id: z.string(),
  name: z.string(),
  pathNodeIds: z.array(z.string()).default([]),
  teams: z.object({
    standard: z.array(teamSlotSchema).default([]),
    suicides: z.array(teamSlotSchema).default([]),
  }),
  fights: z.array(fightSchema).default([]),
});

const bossPhaseSchema = z.object({
  phase: z.string(),
  goal: z.string(),
  watchOut: z.string(),
});

const bossSchema = z.object({
  title: z.string().optional(),
  defenderId: z.string(),
  nodeIds: z.array(z.string()).default([]),
  overview: z.string(),
  standardCounters: z.array(z.string()).default([]),
  suicideCounters: z.array(z.string()).default([]),
  phases: z.array(bossPhaseSchema).default([]),
});

const carina = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/carina' }),
  schema: z.object({
    volume: z.string(),
    quest: z.string(),
    title: z.string(),
    restrictions: z.string(),
    overview: z.string().optional(),
    teams: z.object({
      standard: z.array(teamSlotSchema).default([]),
      suicides: z.array(teamSlotSchema).default([]),
    }),
    fights: z.array(fightSchema).default([]),
    tips: z.array(z.string()).default([]),
  }),
});

const story = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/story' }),
  schema: z.object({
    act: z.number(),
    chapter: z.number(),
    quest: z.number(),
    title: z.string(),
    overview: z.string().optional(),
    energyPerPath: z.number().optional(),
    globalNodeIds: z.array(z.string()).default([]),
    choiceNodeTip: z.string().optional(),
    paths: z.array(pathSchema),
    bosses: z.array(bossSchema),
    tips: z.array(z.string()).default([]),
  }),
});

const champions = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/champions' }),
  schema: z.object({
    name: z.string(),
    class: z.enum(['Mutant', 'Cosmic', 'Tech', 'Skill', 'Science', 'Mystic']),
    tags: z.array(z.string()).default([]),
    immunities: z.array(z.string()).default([]),
    utility: z.array(z.string()).default([]),
    suicideRating: z.enum(['Friendly', 'Neutral', 'Unfriendly']).optional(),
    suicideNotes: z.string().optional(),
    awakening: z.object({
      needed: z.enum(['Not Needed', 'Nice to Have', 'Required']).optional(),
      sigLevel: z.string().optional(),
      summary: z.string(),
    }),
    bestRelic: z.string().optional(),
    rotations: z.object({
      short: z.string(),
      long: z.string(),
      suicides: z.string().optional(),
    }),
    defenseTips: z.string(),
    notableSynergies: z
      .array(
        z.object({
          partnerId: z.string(),
          effect: z.string(),
        })
      )
      .default([]),
  }),
});

const everest = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/everest' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    overview: z.string(),
    restrictions: z.string().optional(),
    category: z.string().optional(),
    reviveEstimate: z.string(),
    keyMasteries: z.array(z.string()).default([]),
    globalNodeIds: z.array(z.string()).default([]),
    paths: z.array(pathSchema),
    bosses: z.array(bossSchema).default([]),
    tips: z.array(z.string()).default([]),
  }),
});

const epilogue = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/epilogue' }),
  schema: z.object({
    part: z.number(),
    quest: z.number().optional(),
    title: z.string(),
    overview: z.string(),
    energyPerPath: z.number().optional(),
    globalNodeIds: z.array(z.string()).default([]),
    choiceNodeTip: z.string().optional(),
    paths: z.array(pathSchema),
    bosses: z.array(bossSchema),
    tips: z.array(z.string()).default([]),
  }),
});

export const collections = { carina, story, champions, everest, epilogue };
