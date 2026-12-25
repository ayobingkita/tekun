// Opens every Toolbox link. Run: node tools/check-links.mjs
import toolbox from '../js/data/toolbox.js';

const jobs = toolbox.flatMap(([, list]) => list.map(([title, url]) => ({ title, url })));

async function check(job) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const res = await fetch(job.url, { signal: AbortSignal.timeout(10000), headers: { 'user-agent': 'Mozilla/5.0 link-check' } });
      return { ...job, status: res.status };
    } catch (error) {
      // The server answered with more headers than Node accepts; the page is there.
      if (error.cause?.code === 'UND_ERR_HEADERS_OVERFLOW') return { ...job, status: 200 };
      if (attempt === 2) return { ...job, status: error.message };
    }
  }
}

const results = [];
let next = 0;
await Promise.all(Array.from({ length: 6 }, async () => {
  while (next < jobs.length) {
    const i = next++;
    results[i] = await check(jobs[i]);
  }
}));

// 401, 403 and 429 mean the page exists but turns scripts away.
const dead = results.filter((r) => ![200, 401, 403, 429].includes(r.status));
for (const r of results) if (r.status !== 200) console.log(`${dead.includes(r) ? 'FAIL' : 'NOTE'} ${r.title} ${r.status} ${r.url}`);
console.log(`${results.length - dead.length}/${results.length} reachable`);
process.exitCode = dead.length ? 1 : 0;
