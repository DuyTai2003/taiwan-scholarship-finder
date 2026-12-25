import { useLanguage } from '../../context/LanguageContext';
import { options, defaults } from '../../utils/catalog';
import Icon from '../Icon';
import styles from './SearchFilters.module.css';

export default function SearchFilters({ filters, suggestions, onFilterChange }) {
  const { t } = useLanguage();
  return (
    <div role="search" className={styles.search}>
      <label className={styles.field}>
        <Icon name="search" size={22}/>
        <input type="search" aria-label={t.search} placeholder={t.search} value={filters.query}
          list="suggestions" onChange={e => onFilterChange({ query: e.target.value })}/>
        <datalist id="suggestions">{suggestions.map(s => <option key={s} value={s}/>)}</datalist>
      </label>
      {['level', 'coverage', 'type'].map(key =>
        <label key={key} className={styles.dropdown}>
          <select aria-label={t[key]} value={filters[key]} onChange={e => onFilterChange({ [key]: e.target.value })}>
            <option value="all">{t[key]}</option>
            {options[key].map(value => <option key={value} value={value}>{t[value]}</option>)}
          </select>
          <Icon name="down" size={16}/>
        </label>
      )}
      <button aria-label={t.emptyReset} title={t.emptyReset} onClick={() => onFilterChange(defaults)}>
        <Icon name="reset"/>
      </button>
    </div>
  );
}
