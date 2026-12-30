// Everything that goes out of date lives here. Update this file and the date below.
import { t } from './i18n.js';

export const CHECKED = '2026-12-25';

// Prices are US dollars per million tokens on the Anthropic API.
export const MODELS = [
  { key: 'fable', name: 'Claude Fable 5.2', id: 'claude-fable-5-2', input: 8, output: 40, use: t('the hardest reasoning and very long agent work', 'penalaran tersulit dan kerja agent yang sangat panjang') },
  { key: 'opus', name: 'Claude Opus 5.6', id: 'claude-opus-5-6', input: 4, output: 20, use: t('complex coding and demanding everyday tasks', 'coding rumit dan tugas harian yang berat') },
  { key: 'sonnet', name: 'Claude Sonnet 5.6', id: 'claude-sonnet-5-6', input: 2, output: 10, use: t('a balance of speed and skill', 'seimbang antara cepat dan pintar') },
  { key: 'haiku', name: 'Claude Haiku 5.5', id: 'claude-haiku-5-5', input: 0.1, output: 0.5, use: t('fast, simple, high-volume tasks', 'tugas cepat, sederhana, dan banyak'), note: t('Higher price for prompts over 100K tokens', 'Lebih mahal untuk prompt di atas 100 ribu token') },
];

export const M = Object.fromEntries(MODELS.map((m) => [m.key, m]));
