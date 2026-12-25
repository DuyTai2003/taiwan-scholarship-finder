import { createContext, useContext, useState, useEffect } from 'react';

import { labels } from '../data/interface';

const LanguageContext = createContext();

function detectLanguage() {
  try {
    const saved = localStorage.getItem('prefLang');
    if (Object.hasOwn(labels, saved)) return saved;
  } catch { /* Browser storage disabled */ }
  const lang = navigator.language || navigator.userLanguage || '';
  if (lang.includes('vi')) return 'vi';
  if (lang.includes('zh-CN')) return 'zh-CN';
  if (lang.includes('zh-TW') || lang.includes('zh')) return 'zh-TW';
  return 'en';
}

export function LanguageProvider({ children }) {
  const [currentLang, setCurrentLang] = useState(detectLanguage);

  useEffect(() => {
    document.documentElement.lang = currentLang;
    document.title = labels[currentLang].logoText + ' | Taiwan Scholarship Finder';
  }, [currentLang]);

  const setLang = (lang) => {
    setCurrentLang(lang);
    try { localStorage.setItem('prefLang', lang); } catch { /* Session only */ }
  };

  return (
    <LanguageContext.Provider value={{ currentLang, setLang, t: labels[currentLang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
