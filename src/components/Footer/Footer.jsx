import styles from './Footer.module.css';
import { useLanguage } from '../../context/LanguageContext';


export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className={styles.footer} role="contentinfo" aria-label={t.footerLabel || 'Footer'}>
      <p>
        {t.footerBuilt} <strong>{t.myName}</strong> · {t.footerData}
      </p>
      <p className={styles.footerExtra}>{t.footerProject}</p>
    </footer>
  );
}
