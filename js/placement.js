// Placement rules: sets of six, 5 of 6 passes a level (guessing rarely gets that far).
export const LEVELS = ['beginner', 'intermediate', 'advanced'];
export const LEVEL_NAMES = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
export const SKILLS = ['concepts', 'prompting', 'agents', 'building', 'judgement'];
export const SKILL_NAMES = {
  concepts: 'How AI works',
  prompting: 'Prompting',
  agents: 'Agents and tools',
  building: 'Building',
  judgement: 'Judgement and safety',
};
export const PASS = 5;
export const START = { beginner: 1, intermediate: 25, advanced: 49 };

/** The level to test next given scores so far, or null when the test is over. */
export function nextLevel(results, start) {
  const tested = Object.keys(results);
  if (!tested.length) return start;
  const last = tested.at(-1);
  const step = results[last] >= PASS ? 1 : -1;
  const next = LEVELS[LEVELS.indexOf(last) + step];
  return next && !(next in results) ? next : null;
}

/** Passing a level's set means you start at the level above it. */
export function placeLevel(results) {
  const passed = LEVELS.filter((l) => results[l] >= PASS);
  if (!passed.length) return 'beginner';
  return LEVELS[Math.min(LEVELS.indexOf(passed.at(-1)) + 1, LEVELS.length - 1)];
}

export const pickSet = (pool, level, set) => pool.filter((q) => q.level === level && q.set === set);

export function skillScores(answers) {
  return Object.fromEntries(SKILLS.map((skill) => {
    const mine = answers.filter((a) => a.skill === skill);
    return [skill, [mine.filter((a) => a.right).length, mine.length]];
  }));
}
