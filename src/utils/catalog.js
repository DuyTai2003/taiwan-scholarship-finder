import { levenshteinDistance } from './fuzzySearch';
import { Trie } from './trie';

export const defaults = { query: '', level: 'all', type: 'all', coverage: 'all', status: 'all', saved: false };
export const options = {
  level: ['associate', 'bachelor', 'master', 'phd'],
  type: ['uni', 'tech', 'org'],
  coverage: ['full', 'partial', 'tuition', 'stipend', 'variable'],
  status: ['open', 'soon', 'upcoming', 'closed'],
};

export function readFilters(search) {
  const params = new URLSearchParams(search);
  const filters = { ...defaults, query: params.get('query') || '', saved: params.get('saved') === '1' };
  for (const [key, values] of Object.entries(options)) {
    if (values.includes(params.get(key))) filters[key] = params.get(key);
  }
  return filters;
}

export function updateURL(filters) {
  const url = new URL(window.location.href);
  for (const [key, value] of Object.entries(filters)) {
    if (value === defaults[key]) url.searchParams.delete(key);
    else url.searchParams.set(key, value === true ? '1' : value);
  }
  window.history.replaceState(window.history.state, '', url);
}

const instant = (day, time) => Date.parse(day + 'T' + time + '+08:00');

export function statusOf(item, now = Date.now()) {
  const end = instant(item.deadline, item.cutoff || '23:59:59.999');
  if (!Number.isFinite(end) || (item.cutoff ? now >= end : now > end)) return 'closed';
  if (item.opens && now < instant(item.opens, item.startTime || '00:00')) return 'upcoming';
  return end - now <= 7 * 86400000 ? 'soon' : 'open';
}

export const accepting = status => status === 'open' || status === 'soon';

export function formatDate(day, locale) {
  return new Date(day + 'T00:00:00+08:00').toLocaleDateString(locale, {
    timeZone: 'Asia/Taipei', day: '2-digit', month: '2-digit', year: 'numeric',
  });
}

const norm = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/đ/g, 'd').trim().replace(/\s+/g, ' ');

export function buildIndex(data) {
  const trie = new Trie();
  const labels = new Map();
  const records = data.map(item => {
    const fields = [...Object.values(item.org), ...Object.values(item.name),
      ...(item.keywords || []), ...Object.values(item.tags || {}).flat()].filter(Boolean);
    const terms = fields.map(norm);
    fields.forEach((field, i) => {
      if (!labels.has(terms[i])) labels.set(terms[i], field);
      trie.insert(terms[i]);
    });
    return { item, terms, words: [...new Set(terms.flatMap(term => term.split(' ')))] };
  });
  return {
    records,
    suggest: query => norm(query).length < 2 ? [] :
      trie.suggest(norm(query), 5).map(key => labels.get(key)),
  };
}

function matches(record, tokens, fuzzy) {
  return tokens.every(token => record.terms.some(term => term.includes(token)) ||
    (fuzzy && token.length >= 5 && record.words.some(word =>
      Math.abs(word.length - token.length) <= 1 && levenshteinDistance(token, word) <= 1)));
}

export function findResults(index, filters, favorites, now) {
  const { level, type, coverage, status, saved, query } = filters;
  const available = index.records.filter(({ item }) =>
    (!saved || favorites.includes(item.id)) &&
    (level === 'all' || item.level.includes(level)) &&
    (type === 'all' || item.type === type) &&
    (coverage === 'all' || item.coverage === coverage));
  const q = norm(query);
  const codes = q ? index.records.filter(r => norm(r.item.org.en) === q) : [];
  const tokens = q.split(' ');
  let found = q ? available.filter(r => matches(r, tokens, false)) : available;
  if (codes.length) found = available.filter(r => codes.includes(r));
  else if (q && !found.length) found = available.filter(r => matches(r, tokens, true));
  const rank = { soon: 0, open: 0, upcoming: 1, closed: 2 };
  return found.map(({ item, terms }) => ({ ...item, status: statusOf(item, now), exact: !!q && terms.includes(q) }))
    .filter(s => status === 'all' || s.status === status || (status === 'open' && accepting(s.status)))
    .sort((a, b) => b.exact - a.exact || rank[a.status] - rank[b.status] ||
      (a.status === 'closed' ? b.deadline.localeCompare(a.deadline) :
        a.status === 'upcoming' ? a.opens.localeCompare(b.opens) : a.deadline.localeCompare(b.deadline)));
}
