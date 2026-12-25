import { describe, it, expect } from 'vitest';
import data from '../data/scholarships.json';
import { withRounds } from '../data/rounds';
import { labels } from '../data/interface';
import { defaults, statusOf, readFilters, updateURL, findResults, buildIndex, options } from '../utils/catalog';

const catalog = withRounds(data);
const index = buildIndex(catalog);
const today = Date.parse('2026-12-25T04:00:00Z');
const search = (filters, favorites = [], now = today) => findResults(index, { ...defaults, ...filters }, favorites, now);
const ids = rows => rows.map(row => row.id);
const ntu = catalog.find(s => s.id === 17);

describe('Admissions in Taiwan time', () => {
  it('handles precise start and cutoff instants, including the seven-day boundary', () => {
    expect(statusOf(ntu, Date.parse('2026-12-01T02:59Z'))).toBe('upcoming');
    expect(statusOf(ntu, Date.parse('2026-12-01T03:00Z'))).toBe('open');
    expect(statusOf(ntu, Date.parse('2027-01-21T08:00Z'))).toBe('soon');
    expect(statusOf(ntu, Date.parse('2027-01-28T07:59Z'))).toBe('soon');
    expect(statusOf(ntu, Date.parse('2027-01-28T08:00Z'))).toBe('closed');
  });
  it('keeps date-only entries through the listed day in Taipei', () => {
    const row = { deadline: '2027-02-01' };
    expect(statusOf(row, Date.parse('2027-02-01T15:59:59.999Z'))).toBe('soon');
    expect(statusOf(row, Date.parse('2027-02-01T16:00Z'))).toBe('closed');
  });
  it('keeps historical entries out of open results', () => {
    expect(ids(search({ status: 'open' }))).toEqual([17, 126, 3, 6]);
    expect(ids(search({ status: 'upcoming' }))).toEqual([4]);
    expect(search({ status: 'closed' })).toHaveLength(121);
    expect(search({ status: 'soon' })).toHaveLength(0);
  });
  it('combines deadline, coverage and saved filters', () => {
    const now = Date.parse('2027-01-24T10:00Z');
    expect(ids(search({ status: 'soon', coverage: 'partial', saved: true }, [17, 126], now))).toEqual([17]);
    expect(search({ status: 'open' }, [], now).some(s => s.status === 'soon')).toBe(true);
  });
});

describe('Catalog', () => {
  it('retains saved IDs and adds sources to all reviewed records', () => {
    expect(new Set(ids(catalog)).size).toBe(catalog.length);
    expect(ids(catalog)).toEqual(expect.arrayContaining(ids(data)));
    for (const s of catalog.filter(row => row.reviewed)) {
      expect(s.funding).toMatch(/^https:\/\//);
      expect(s.link).toMatch(/^https:\/\//);
      expect(s.opens < s.deadline).toBe(true);
      for (const lang of Object.keys(labels)) {
        expect(s.method[lang]).toBeTruthy();
        expect(s.value[lang]).toBeTruthy();
      }
    }
  });
  it('finds accents, city tags, Chinese names, mixed tokens and exact codes', () => {
    for (const query of ['ntu', '  NTU ', 'dai bac ntu', '臺灣大學', '台北']) {
      expect(ids(search({ query }))).toContain(17);
    }
    expect(ids(search({ query: 'NTU' }))).toEqual([17]);
    expect(search({ query: 'ntu', level: 'phd' })).toHaveLength(0);
    expect(ids(search({ query: 'Chengchii' }))).toContain(4);
    expect(index.suggest('dai').length).toBeGreaterThan(0);
  });
  it('exposes technology providers and all filter labels', () => {
    expect(search({ type: 'tech' })).toHaveLength(9);
    for (const locale of Object.values(labels)) {
      for (const key of Object.values(options).flat()) expect(locale[key]).toBeTruthy();
    }
  });
  it('retains unrelated URL keys, rejects unknown filters and clears defaults', () => {
    window.history.replaceState(null, '', '/?from=demo');
    const filters = { ...defaults, query: 'Đài Bắc', level: 'bachelor', saved: true };
    updateURL(filters);
    expect(readFilters(window.location.search)).toEqual(filters);
    updateURL(defaults);
    expect(window.location.search).toBe('?from=demo');
    expect(readFilters('?type=abc&status=constructor')).toEqual(defaults);
  });
});
