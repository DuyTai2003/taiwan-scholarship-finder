const paths = {
  bookmark: 'M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4Z',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6',
  down: 'm6 9 6 6 6-6',
  close: 'M6 6l12 12M6 18 18 6',
  reset: 'M3 4v6h6M3 10a9 9 0 1 1 2 8',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  link: 'M5 19 19 5H7m12 0v12',
  degree: 'M2 9l10-5 10 5-10 5ZM6 11v6q6 4 12 0v-6M22 9v7',
  calendar: 'M4 5h16v16H4ZM8 3v4m8-4v4M4 10h16',
  compare: 'M3 7h17l-4-4m5 14H4l4 4',
  money: 'M20 8V5H5a2 2 0 0 0 0 4h16v11H5a2 2 0 0 1-2-2V7m18 6h-5v3h5',
};
export default function Icon({ name, size = 18, filled }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}
