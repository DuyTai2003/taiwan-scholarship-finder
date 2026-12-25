import styles from './EmptyState.module.css';
import { useLanguage } from '../../context/LanguageContext';


export default function EmptyState({ onReset, noSaved }) {
  const { t } = useLanguage();

  return (
    <div className={styles.empty} role="status" aria-live="polite">
      <div className={styles.emptyIcon} aria-hidden="true">🔭</div>
      <h3>{noSaved ? t.noSaved : t.emptyTitle}</h3>
      <p>{noSaved ? t.saveHint : t.emptyDesc}</p>
      {onReset && (
        <button className={styles.resetBtn} onClick={onReset} aria-label={t.emptyReset}>
          {t.emptyReset || 'Clear filters'}
        </button>
      )}
    </div>
  );
}
