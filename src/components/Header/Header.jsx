import styles from './Header.module.css';
import { useLanguage } from '../../context/LanguageContext';
import { useFavorites } from '../../context/FavoritesContext';
import Icon from '../Icon';

export default function Header({ saved, toggle }) {
  const { currentLang, setLang, t } = useLanguage();
  const { favorites } = useFavorites();
  return (
    <header className={styles.header}>
      <div className={'wrap ' + styles.bar}>
        <a className={styles.brand} href={import.meta.env.BASE_URL}>
          <img src={import.meta.env.BASE_URL + 'favicon.svg'} alt="" width="37" height="37" />
          <span>Taiwan <b>Scholar</b></span>
        </a>
        <button aria-pressed={saved} aria-label={t.saved + ' ' + favorites.length} onClick={toggle}>
          <Icon name="bookmark" filled={saved}/><span>{t.saved}</span> <b>{favorites.length}</b>
        </button>
        <label className={styles.lang}>
          <Icon name="globe"/><span>{currentLang === 'vi' ? 'VI' : currentLang === 'en' ? 'EN' : currentLang === 'zh-TW' ? '繁' : '简'}</span>
          <select id="lang-select" value={currentLang} aria-label={t.langLabel} onChange={e => setLang(e.target.value)}>
            <option value="vi">Tiếng Việt</option><option value="en">English</option>
            <option value="zh-TW">繁體中文</option><option value="zh-CN">简体中文</option>
          </select>
          <Icon name="down" size={15}/>
        </label>
      </div>
    </header>
  );
}
