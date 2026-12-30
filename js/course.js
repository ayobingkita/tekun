// The shape of the course: 3 levels, 18 units of 4 sessions. Lesson text is loaded per unit, only when needed.
import { LEVELS } from './placement.js';
import { LANG, t } from './i18n.js';

const UNIT_LIST = [
  [t('How AI works', 'Cara kerja AI'), t('What a language model does, and where it goes wrong', 'Apa yang dilakukan model bahasa, dan di mana ia bisa salah')],
  [t('Prompts that work', 'Prompt yang berhasil'), t('Ask so you get what you meant', 'Minta dengan cara yang membuahkan hasil yang kamu maksud')],
  [t('Context, Projects and memory', 'Context, Projects, dan memory'), t('What the model can see, and what it forgets', 'Apa yang bisa dilihat model, dan apa yang ia lupakan')],
  [t('Everyday work', 'Kerja sehari-hari'), t('Writing, research and data you can trust', 'Menulis, riset, dan data yang bisa dipercaya')],
  [t('Making things', 'Membuat karya'), t('Pages, images, slides and documents', 'Halaman, gambar, slide, dan dokumen')],
  [t('Safe use and choosing tools', 'Pakai dengan aman dan memilih alat'), t('Privacy, honesty, and which AI to use', 'Privasi, kejujuran, dan AI mana yang dipakai')],
  [t('Connectors, skills, automation', 'Connector, skill, otomatisasi'), t('Let AI reach your tools and repeat your routines', 'Biarkan AI menjangkau alatmu dan mengulang rutinitasmu')],
  [t('Agents and delegation', 'Agent dan delegasi'), t('Hand over a whole job, and check it', 'Serahkan satu pekerjaan utuh, lalu periksa')],
  [t('Code basics with an AI tutor', 'Dasar kode bersama tutor AI'), t('Enough Python and Git to build', 'Python dan Git secukupnya untuk membangun')],
  [t('Claude Code', 'Claude Code'), t('An agent that works in your project', 'Agent yang bekerja di dalam proyekmu')],
  [t('The Claude API', 'Claude API'), t('Put a model inside your own program', 'Taruh model di dalam programmu sendiri')],
  [t('Answers from your documents', 'Jawaban dari dokumenmu'), t('Search by meaning, answer with sources', 'Cari berdasarkan makna, jawab dengan sumber')],
  [t('Evals', 'Evals: menguji AI'), t('Measure quality instead of guessing', 'Ukur kualitas, jangan menebak')],
  [t('Production agents and MCP', 'Agent sungguhan dan MCP'), t('Tools and long tasks that hold up', 'Alat dan tugas panjang yang tahan banting')],
  [t('Shipping, cost and monitoring', 'Rilis, biaya, dan pemantauan'), t('Run it for real people', 'Jalankan untuk orang sungguhan')],
  [t('Security and model training', 'Keamanan dan pelatihan model'), t('Attacks, limits and how models learn', 'Serangan, batasan, dan cara model belajar')],
  [t('Career', 'Karier'), t('Roles, portfolio, interviews and clients', 'Peran, portofolio, wawancara, dan klien')],
  [t('Capstone', 'Capstone: proyek akhir'), t('A real product for real people', 'Produk sungguhan untuk orang sungguhan')],
];

export const SESSIONS_PER_UNIT = 4;

export const UNITS = UNIT_LIST.map(([title, line], i) => ({
  n: i + 1,
  title,
  line,
  level: LEVELS[Math.floor(i / 6)],
  sessions: [1, 2, 3, 4].map((k) => i * SESSIONS_PER_UNIT + k),
}));

export const unitOf = (n) => UNITS[Math.floor((n - 1) / SESSIONS_PER_UNIT)];
const cache = {};
let glossary = [];

/** The lessons of one unit, in the current language, and the glossary that goes with them. */
export async function loadUnit(unit) {
  if (cache[unit]) return cache[unit];
  const [lessons, words] = await Promise.all([
    import(`./data/${LANG}/unit${String(unit).padStart(2, '0')}.js`),
    import(`./data/${LANG}/glossary.js`),
  ]);
  glossary = words.default;
  cache[unit] = lessons.default;
  return cache[unit];
}

export const getGlossary = () => glossary;

/** Lesson n, once its unit has been loaded. */
export const getSession = (n) => cache[unitOf(n).n]?.[(n - 1) % SESSIONS_PER_UNIT];
