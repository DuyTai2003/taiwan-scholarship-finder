import styles from './Hero.module.css';
import { useLanguage } from '../../context/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();
  return <section className={styles.hero}>
    <div className="wrap">
      <h1>{t.title} <em>{t.place}</em></h1>
      <p>{t.intro}</p>
    </div>
  </section>;
}
