// Keep each excerpt on a single line, preferring prose to a repeated heading.
function excerpt(body: string, words: string[]) {
  const lines = body.split(/\n+/).map((line) => line.trim());
  const samples: string[] = [];
  for (const word of words) {
    if (samples.some((sample) => sample.toLowerCase().includes(word))) continue;
    const matches = lines.filter((line) => line.toLowerCase().includes(word));
    const line = matches.find((line) => line.length > 12) ?? matches[0];
    if (!line) continue;
    const index = line.toLowerCase().indexOf(word);
    const before = Array.from(line.slice(0, index));
    const after = Array.from(line.slice(index));
    const length = Math.max(64 - Math.min(before.length, 18), Array.from(word).length);
    samples.push(
      (before.length > 18 ? '…' : '') +
        before.slice(-18).join('') +
        after.slice(0, length).join('') +
        (after.length > length ? '…' : ''),
    );
    if (samples.length === 2) break;
  }
  return samples.join(' … ');
}

function highlight(element: Element, pattern: RegExp) {
  const text = element.textContent ?? '';
  const parts = document.createDocumentFragment();
  let start = 0;
  for (const match of text.matchAll(pattern)) {
    const mark = document.createElement('mark');
    mark.textContent = match[0];
    parts.append(text.slice(start, match.index), mark);
    start = match.index + match[0].length;
  }
  if (!start) return;
  // Keep the spoken title intact across the new inline mark boundaries.
  if (element instanceof HTMLAnchorElement) element.setAttribute('aria-label', text);
  element.replaceChildren(parts, text.slice(start));
}

export function filterResults(query: string) {
  const rows = document.querySelectorAll<HTMLElement>('article[data-search]');
  if (!query) return rows.length;
  const terms = [...new Set(query.toLowerCase().split(/\s+/))];
  let pattern: RegExp | undefined;
  let hits = 0;
  for (const row of rows) {
    const body = row.dataset.search!;
    const summary = row.querySelector('p')!;
    const title = row.querySelector('h2 a')!;
    const date = row.querySelector('time')!;
    const topics = [...row.querySelectorAll<HTMLElement>('[data-topic]')];
    const labels = [title, date, ...topics]
      .map((node) => node.textContent)
      .join(' ')
      .toLowerCase();
    const missing = terms.filter((term) => !labels.includes(term));
    const description = summary.textContent!.toLowerCase();
    const index = body.toLowerCase();
    row.hidden = !missing.every((word) => description.includes(word) || index.includes(word));
    if (row.hidden) continue;
    hits++;
    const inBody = missing.filter((word) => !description.includes(word));
    if (inBody.length) {
      const sample = excerpt(body, inBody);
      if (missing.some((word) => description.includes(word))) summary.append(' … ', sample);
      else summary.textContent = sample;
    }
    for (const topic of topics)
      topic.hidden = !terms.some((word) => topic.textContent!.toLowerCase().includes(word));
    if (!pattern) {
      const literals = terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
      pattern = new RegExp(literals.sort((a, b) => b.length - a.length).join('|'), 'giu');
    }
    for (const node of [title, date, summary, ...topics]) highlight(node, pattern);
  }
  return hits;
}
