// Line icons (24 x 24). Stroke and size come from the surrounding CSS.
const PATHS = {
  brief: <><path d="M9 3.5h6v3H9z" /><path d="M8 5H6.5A1.5 1.5 0 0 0 5 6.5v13A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-13A1.5 1.5 0 0 0 17.5 5H16" /><path d="M9 12h6M9 16h4" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M20.5 20.5l-4.9-4.9" /></>,
  checklist: <path d="M4 7l2 2 3.5-3.5M4 16l2 2 3.5-3.5M13.5 8h6.5M13.5 17h6.5" />,
  send: <><path d="M21 3L10.5 13.5" /><path d="M21 3l-6.5 18-4-7.5L3 9.5z" /></>,
  calendar: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></>,
  hire: <><circle cx="10" cy="8" r="3.5" /><path d="M3.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16 11.5l2 2 3.5-3.5" /></>,
  target: <><circle cx="11" cy="11" r="6.5" /><path d="M20.5 20.5l-4.9-4.9" /><circle cx="11" cy="11" r="2" /></>,
  clipboard: <><path d="M9 3.5h6v3H9z" /><path d="M8 5H6.5A1.5 1.5 0 0 0 5 6.5v13A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-13A1.5 1.5 0 0 0 17.5 5H16" /><path d="M8.5 13.5l2.2 2.2 4.8-4.8" /></>,
  schedule: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4M8.5 14.5h3M8.5 17h6" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  pin: <><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  building: <><rect x="4" y="3" width="16" height="18" rx="1.5" /><path d="M9 21v-4h6v4M8 7h2M14 7h2M8 11h2M14 11h2" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>
};

export default function Icon({ name }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true">{PATHS[name]}</svg>;
}
