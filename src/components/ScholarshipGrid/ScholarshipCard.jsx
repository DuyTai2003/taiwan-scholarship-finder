import { useLanguage } from '../../context/LanguageContext';
import { useFavorites } from '../../context/FavoritesContext';
import { translated } from '../../data/interface';
import { formatDate } from '../../utils/catalog';
import Icon from '../Icon';
import styles from './ScholarshipCard.module.css';

export function Badge({ status }) {
  const { t } = useLanguage();
  return <span className={styles.badge + ' ' + styles[status]}>{t[status]}</span>;
}

export function dateLabel(item, lang, opening = false) {
  const time = opening ? item.startTime : item.cutoff;
  return formatDate(opening ? item.opens : item.deadline, lang) + (time ? ' · ' + time : '');
}

export default function ScholarshipCard({ scholarship: s, selected, onToggle, onDetails }) {
  const { currentLang: lang, t } = useLanguage();
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(s.id);
  const checked = selected.includes(s.id);
  const name = translated(s.name, lang);
  const opening = s.status === 'upcoming';
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <Badge status={s.status}/>
        <button className={styles.bookmark} aria-pressed={saved} title={saved ? t.favRemove : t.favAdd}
          aria-label={(saved ? t.favRemove : t.favAdd) + ' ' + name} onClick={() => toggleFavorite(s.id)}>
          <Icon name="bookmark" size={21} filled={saved} />
        </button>
      </div>
      <div className={styles.title}>
        <span className={styles.code} data-tone={s.id % 4}>{s.org.en}</span>
        <h3><button onClick={() => onDetails(s.id)}>{name}</button></h3>
      </div>
      <p><Icon name="degree"/>{s.level.map(l => t[l]).join(' · ')}</p>
      <p><Icon name="money"/>{translated(s.value, lang)}</p>
      <p className={styles.date}><Icon name="calendar"/>
        {opening ? t.opens : s.reviewed ? t.deadline : t.previous} {dateLabel(s, lang, opening)}
      </p>
      <div className={styles.actions}>
        <label title={t.limit}>
          <input type="checkbox" checked={checked} disabled={!checked && selected.length >= 3}
            aria-label={t.compare + ' ' + name} onChange={() => onToggle(s.id)} />
          {t.compare}
        </label>
        <button onClick={() => onDetails(s.id)}>{t.details} <Icon name="arrow" size={16}/></button>
      </div>
    </article>
  );
}
