// Two languages, written side by side: t('English', 'Indonesia').
// The language is settled once, when the app loads; switching it reloads the page.
export const LANGS = ['en', 'id'];

function detect() {
  if (typeof location === 'undefined') return 'en'; // tests
  const asked = new URLSearchParams(location.search).get('lang');
  if (LANGS.includes(asked)) return asked;
  try {
    const saved = JSON.parse(localStorage.getItem('tekun:v1'));
    if (LANGS.includes(saved?.lang)) return saved.lang;
    if (saved?.setup) return 'en'; // started before there was a choice
  } catch { /* storage blocked or unreadable: go by the device */ }
  return navigator.language?.toLowerCase().startsWith('id') ? 'id' : 'en';
}

export const LANG = detect();
export const t = (en, id) => (LANG === 'id' ? id : en);
export const LOCALE = t('en-GB', 'id-ID');
export const num = (n) => n.toLocaleString(LOCALE);
/** plural(2, 'day', 'hari'): Indonesian nouns do not change with the number. */
export const plural = (n, en, id) => `${n} ${t(n === 1 ? en : `${en}s`, id)}`;
