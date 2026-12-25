import { useState, useMemo, useEffect } from 'react';
import data from '../data/scholarships.json';
import { withRounds } from '../data/rounds';
import { buildIndex, findResults, readFilters, updateURL, statusOf } from '../utils/catalog';
import { safeFetchJSON } from '../utils/safeFetchJSON';
import { useFavorites } from '../context/FavoritesContext';

const valid = rows => Array.isArray(rows) && rows.length > 0;
const perPage = 15;
export const isExpired = deadline => statusOf({ deadline }) === 'closed';

export default function useScholarships() {
  const { favorites } = useFavorites();
  const [rows, setRows] = useState(valid(data) ? data : []);
  const [dataError, setError] = useState(false);
  const [filters, change] = useState(() => readFilters(window.location.search));
  const [page, setPage] = useState(1);
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    if (valid(data)) return;
    const controller = new AbortController();
    safeFetchJSON(import.meta.env.BASE_URL + 'scholarships.json', { signal: controller.signal }, [])
      .then(json => valid(json) ? setRows(json) : setError(true))
      .catch(() => setError(true));
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const refresh = () => setNow(Date.now());
    const timer = setInterval(refresh, 15000);
    window.addEventListener('focus', refresh);
    return () => {
      clearInterval(timer);
      window.removeEventListener('focus', refresh);
    };
  }, []);
  useEffect(() => { updateURL(filters); }, [filters]);

  const catalog = useMemo(() => rows.length ? withRounds(rows) : [], [rows]);
  const index = useMemo(() => buildIndex(catalog), [catalog]);
  const results = useMemo(() => findResults(index, filters, favorites, now), [index, filters, favorites, now]);
  const totalPages = Math.ceil(results.length / perPage);
  const currentPage = Math.max(1, Math.min(page, totalPages));
  return {
    catalog, now, currentPage, totalPages, setPage, filters, dataError,
    loading: !rows.length && !dataError,
    totalResults: results.length,
    scholarships: results.slice((currentPage - 1) * perPage, currentPage * perPage),
    suggestions: index.suggest(filters.query),
    setFilters(patch) {
      change(prev => ({ ...prev, ...patch }));
      setPage(1);
    },
  };
}
