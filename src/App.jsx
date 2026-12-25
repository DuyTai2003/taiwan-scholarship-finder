import { useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { FavoritesProvider, useFavorites } from './context/FavoritesContext';
import useScholarships from './hooks/useScholarships';
import { defaults, options } from './utils/catalog';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import SearchFilters from './components/SearchFilters/SearchFilters';
import ScholarshipGrid from './components/ScholarshipGrid/ScholarshipGrid';
import Pagination from './components/Pagination/Pagination';
import EmptyState from './components/EmptyState/EmptyState';
import Footer from './components/Footer/Footer';
import Details from './components/Details';
import Icon from './components/Icon';

function ScholarshipApp() {
  const { t } = useLanguage();
  const { favorites, temporary } = useFavorites();
  const { catalog, now, scholarships, totalResults, currentPage, totalPages,
    filters, suggestions, setFilters, setPage, loading, dataError } = useScholarships();
  const [selected, select] = useState([]);
  const [details, show] = useState([]);
  function toggle(id) {
    select(prev => prev.includes(id) ? prev.filter(n => n !== id) : [...prev, id].slice(0, 3));
  }
  const lookup = id => catalog.find(s => s.id === id);
  return (
    <>
      <Header saved={filters.saved} toggle={() => {
        setFilters({ ...defaults, saved: !filters.saved });
        document.getElementById('finder').scrollIntoView();
      }}/>
      <main>
        <Hero/>
        <div className="wrap" id="finder">
          <SearchFilters filters={filters} suggestions={suggestions} onFilterChange={setFilters}/>
          {temporary && <p role="status">{t.storage}</p>}
          <section id="content-start" tabIndex={-1}>
            <div className="toolbar">
              <h2 aria-live="polite">{filters.saved && t.saved + ' · '}{totalResults} {t.result}</h2>
              <select className="mobile-status" aria-label={t.status} value={filters.status}
                onChange={e => setFilters({ status: e.target.value })}>
                <option value="all">{t.status + ' · ' + t.filterAll}</option>
                {options.status.map(status => <option key={status} value={status}>{t[status]}</option>)}
              </select>
              <div className="tabs" role="group" aria-label={t.status}>
                {['all', ...options.status].map(status =>
                  <button key={status} aria-pressed={filters.status === status}
                    onClick={() => setFilters({ status })}>{status === 'all' ? t.filterAll : t[status]}</button>
                )}
              </div>
            </div>
            <p className="note">{t.note}</p>
            {dataError ? <p role="alert">{t.error}</p> : loading ? <p>{t.loading}</p> :
              scholarships.length ? <ScholarshipGrid scholarships={scholarships}
                selected={selected} onToggle={toggle} onDetails={id => show([id])}/> :
                <EmptyState noSaved={filters.saved && !favorites.length} onReset={() => setFilters(defaults)}/>}
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setPage}/>
          </section>
        </div>
      </main>
      <Footer/>
      {!!selected.length && <aside className="compare">
        <div>
          {selected.map(id => <button key={id} onClick={() => toggle(id)}>{lookup(id).org.en} <Icon name="close" size={14}/></button>)}
        </div>
        <button className="action" disabled={selected.length < 2} onClick={() => show(selected)}>
          <Icon name="compare"/> {t.compare} ({selected.length}/3)
        </button>
        <button aria-label={t.clear} title={t.clear} onClick={() => select([])}><Icon name="close"/></button>
      </aside>}
      {!!details.length && <Details items={details.map(lookup)} now={now} onClose={() => show([])}/>}
    </>
  );
}

export default function App() {
  return <LanguageProvider><FavoritesProvider><ScholarshipApp/></FavoritesProvider></LanguageProvider>;
}
