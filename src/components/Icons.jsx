// Small inline stroke icons (24x24, currentColor) — no icon library needed.
const paths = {
  dumbbell: (
    <>
      <path d="M6.5 6.5v11M3.5 9v6M17.5 6.5v11M20.5 9v6M6.5 12h11" />
    </>
  ),
  flame: (
    <path d="M12 3c1 3-2 4.5-2 7a2.5 2.5 0 0 0 5 0c0-1-.5-1.8-1-2.5 2 1.2 3.5 3.2 3.5 5.5a5.5 5.5 0 0 1-11 0C6.5 8.5 10.5 6.5 12 3z" />
  ),
  bolt: <path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2z" />,
  posture: (
    <>
      <circle cx="13" cy="4" r="2" />
      <path d="M13 7v5l-3 3v6M13 12l3 2 1 4M10 15l-2 2" />
    </>
  ),
  waves: (
    <>
      <path d="M2 8c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-2 5-.8" />
      <path d="M2 14c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-2 5-.8" />
      <path d="M2 20c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-2 5-.8" />
    </>
  ),
  heart: (
    <>
      <path d="M12 20.5C6 16.5 3 13.3 3 9.8A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 9 3.8c0 3.5-3 6.7-9 10.7z" />
      <path d="M6 12h3l1.5-2.5L13 14l1.5-2H18" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="m8.5 14-2 7 5.5-3 5.5 3-2-7" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 21c1.5-3.5 4.2-5 7.5-5s6 1.5 7.5 5" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5z" />
    </>
  ),
  trending: (
    <>
      <path d="m3 17 6-6 4 4 8-8" />
      <path d="M15 7h6v6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 5.5v5c0 4.8 3 8.4 7 10.5 4-2.1 7-5.7 7-10.5v-5L12 3z" />
      <path d="m9 11.5 2 2 4-4" />
    </>
  ),
  message: (
    <path d="M21 12a9 9 0 0 1-13.2 8L3 21l1.1-4.6A9 9 0 1 1 21 12z" />
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </>
  ),
  check: <path d="m4.5 12.5 5 5 10-11" />,
  arrow: <path d="M7 17 17 7M9 7h8v8" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  pin: (
    <>
      <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  chevL: <path d="m14.5 5-7 7 7 7" />,
  chevR: <path d="m9.5 5 7 7-7 7" />,
};

export default function Icon({ name, size = 20, className }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name] || paths.arrow}
    </svg>
  );
}
