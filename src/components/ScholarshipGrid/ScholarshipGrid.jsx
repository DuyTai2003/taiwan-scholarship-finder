import styles from './ScholarshipGrid.module.css';
import ScholarshipCard from './ScholarshipCard';

export default function ScholarshipGrid({ scholarships, ...actions }) {
  return <div className={styles.grid}>
    {scholarships.map(s => <ScholarshipCard key={s.id} scholarship={s} {...actions} />)}
  </div>;
}
