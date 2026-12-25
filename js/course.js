// The shape of the course: 3 levels, 18 units of 4 sessions. Lesson text is loaded per level, only when needed.
import { LEVELS } from './placement.js';

const UNIT_LIST = [
  ['How AI works', 'What a language model does, and where it goes wrong'],
  ['Prompts that work', 'Ask so you get what you meant'],
  ['Context, Projects and memory', 'What the model can see, and what it forgets'],
  ['Everyday work', 'Writing, research and data you can trust'],
  ['Making things', 'Pages, images, slides and documents'],
  ['Safe use and choosing tools', 'Privacy, honesty, and which AI to use'],
  ['Connectors, skills, automation', 'Let AI reach your tools and repeat your routines'],
  ['Agents and delegation', 'Hand over a whole job, and check it'],
  ['Code basics with an AI tutor', 'Enough Python and Git to build'],
  ['Claude Code', 'An agent that works in your project'],
  ['The Claude API', 'Put a model inside your own program'],
  ['Answers from your documents', 'Search by meaning, answer with sources'],
  ['Evals', 'Measure quality instead of guessing'],
  ['Production agents and MCP', 'Tools and long tasks that hold up'],
  ['Shipping, cost and monitoring', 'Run it for real people'],
  ['Security and model training', 'Attacks, limits and how models learn'],
  ['Career', 'Roles, portfolio, interviews and clients'],
  ['Capstone', 'A real product for real people'],
];

export const SESSIONS_PER_UNIT = 4;
export const PER_LEVEL = 24;

export const UNITS = UNIT_LIST.map(([title, line], i) => ({
  n: i + 1,
  title,
  line,
  level: LEVELS[Math.floor(i / 6)],
  sessions: [1, 2, 3, 4].map((k) => i * SESSIONS_PER_UNIT + k),
}));

export const unitOf = (n) => UNITS[Math.floor((n - 1) / SESSIONS_PER_UNIT)];
export const levelOf = (n) => LEVELS[Math.floor((n - 1) / PER_LEVEL)];

const cache = {};
const FILES = {
  beginner: () => import('./data/level1.js'),
  intermediate: () => import('./data/level2.js'),
  advanced: () => import('./data/level3.js'),
};

export async function loadLevel(level) {
  cache[level] ??= (await FILES[level]()).default;
  return cache[level];
}

/** Lesson n, once its level has been loaded. */
export const getSession = (n) => cache[levelOf(n)]?.[(n - 1) % PER_LEVEL];
