import { useEffect, useRef } from 'react';
import { translated } from '../data/interface';
import { formatDate, statusOf } from '../utils/catalog';
import { useLanguage } from '../context/LanguageContext';
import { Badge, dateLabel } from './ScholarshipGrid/ScholarshipCard';
import Icon from './Icon';

function Source({ url, children }) {
  return <a href={url} target="_blank" rel="noopener noreferrer">{children}<Icon name="link" size={15}/></a>;
}

export default function Details({ items, now, onClose }) {
  const { currentLang: lang, t } = useLanguage();
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  const rows = [
    [t.status, s => <Badge status={statusOf(s, now)}/>],
    [t.level, s => s.level.map(l => t[l]).join(' · ')],
    [t.benefit, s => translated(s.value, lang)],
    [t.opens, s => s.opens ? dateLabel(s, lang, true) : '—'],
    [items.every(s => s.reviewed) ? t.deadline : t.deadline + ' / ' + t.previous, s => dateLabel(s, lang)],
    [t.method, s => s.method ? translated(s.method, lang) : t.old],
    [t.details, s => <>
      <Source url={s.link}>{s.funding ? t.source : t.website}</Source>
      {s.funding && <Source url={s.funding}>{t.funding}</Source>}
      {s.reviewed && <small>{t.verified} {formatDate(s.reviewed, lang)}</small>}
    </>],
  ];
  return <dialog aria-labelledby="dialog-title" ref={ref} onCancel={onClose}
    className={items.length === 1 ? 'single' : ''}>
    <div className="dialog-heading">
      <h2 id="dialog-title">{items.length === 1 ? t.details : t.compare}</h2>
      <button aria-label={t.close} onClick={onClose}><Icon name="close" size={23}/></button>
    </div>
    {items.length > 1 && <small className="swipe">{t.swipe}</small>}
    <div className="table-wrap" tabIndex={0}>
      <table>
        <thead><tr><td/>{items.map(s => <th scope="col" key={s.id}>{s.org.en}<br/>{translated(s.name, lang)}</th>)}</tr></thead>
        <tbody>{rows.map(([label, render]) =>
          <tr key={label}><th scope="row">{label}</th>
            {items.map(s => <td key={s.id}>{render(s)}</td>)}
          </tr>)}</tbody>
      </table>
    </div>
    <p className="note">{t.note}</p>
  </dialog>;
}
