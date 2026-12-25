// Pure quiz rules: option order, questions that come back after a wrong answer, and the warm-up recall.
export function shuffledOrder(length, random = Math.random) {
  const order = Array.from({ length }, (_, i) => i);
  for (let i = length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

const same = (a, b) => a.session === b.session && a.q === b.q;

/** The comeback list after one answer: right removes the question, wrong sends it to the back. */
export function recordAnswer(review, session, q, right) {
  const item = { session, q };
  const rest = review.filter((r) => !same(r, item));
  return right ? rest : [...rest, item];
}

/** Missed questions first; otherwise one older question, so earlier units are not forgotten. */
export function recallFor(review, done, session) {
  const missed = review.filter((r) => r.session !== session).slice(0, 2);
  if (missed.length) return missed;
  const earlier = [...done].filter((n) => n < session).sort((a, b) => a - b);
  if (!earlier.length) return [];
  return [{ session: earlier[(session * 7) % earlier.length], q: session % 3 }];
}
