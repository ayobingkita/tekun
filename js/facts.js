// Everything that goes out of date lives here. Update this file and the date below.
export const CHECKED = '2026-12-25';

// Prices are US dollars per million tokens on the Anthropic API.
export const MODELS = [
  { key: 'fable', name: 'Claude Fable 5.2', id: 'claude-fable-5-2', input: 8, output: 40, use: 'the hardest reasoning and very long agent work' },
  { key: 'opus', name: 'Claude Opus 5.6', id: 'claude-opus-5-6', input: 4, output: 20, use: 'complex coding and demanding everyday tasks' },
  { key: 'sonnet', name: 'Claude Sonnet 5.6', id: 'claude-sonnet-5-6', input: 2, output: 10, use: 'a balance of speed and skill' },
  { key: 'haiku', name: 'Claude Haiku 5.5', id: 'claude-haiku-5-5', input: 0.1, output: 0.5, use: 'fast, simple, high-volume tasks', note: 'Higher price for prompts over 100K tokens' },
];

export const M = Object.fromEntries(MODELS.map((m) => [m.key, m]));
