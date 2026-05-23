export const HLIcons = {
  chevron: () => (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
      <path d="M2 4 L5 7 L8 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  search: () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M11 11 L14 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  arrowUR: () => (
    <svg className="hl-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M3 9 L9 3 M5 3 H9 V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  arrowR: () => (
    <svg className="hl-arrow" width="14" height="10" viewBox="0 0 14 10" fill="none">
      <path d="M1 5 H12 M8 1 L12 5 L8 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  cart: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M1 2 H3 L4.2 8.5 H11 L12.5 4 H4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="5.5" cy="11.5" r="1" fill="currentColor" />
      <circle cx="10" cy="11.5" r="1" fill="currentColor" />
    </svg>
  ),
  hook: () => (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M14 3 L14 12 Q14 17 9 17 Q4 17 4 13" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="14" cy="3" r="1.5" fill="currentColor" />
    </svg>
  ),
};

// Product silhouettes
export const ProdIcons = [
  () => (
    <svg viewBox="0 0 100 100" fill="none">
      <path d="M10 88 L86 16" stroke="#0E2A33" strokeWidth="3" strokeLinecap="round" />
      <circle cx="20" cy="80" r="6" fill="none" stroke="#0E2A33" strokeWidth="2" />
      <circle cx="35" cy="65" r="4" fill="none" stroke="#0E2A33" strokeWidth="2" />
      <circle cx="50" cy="50" r="3" fill="none" stroke="#0E2A33" strokeWidth="2" />
      <circle cx="65" cy="35" r="2.5" fill="none" stroke="#0E2A33" strokeWidth="2" />
    </svg>
  ),
  () => (
    <svg viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="32" stroke="#0E2A33" strokeWidth="3" />
      <circle cx="50" cy="50" r="20" stroke="#0E2A33" strokeWidth="2" />
      <circle cx="50" cy="50" r="4" fill="#0E2A33" />
      <path d="M50 18 V8 M82 50 H92" stroke="#0E2A33" strokeWidth="3" strokeLinecap="round" />
    </svg>
  ),
  () => (
    <svg viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="22" stroke="#0E2A33" strokeWidth="3" />
      <circle cx="50" cy="50" r="6" fill="#0E2A33" />
      <path d="M50 28 V72 M28 50 H72" stroke="#0E2A33" strokeWidth="1.5" opacity="0.4" />
    </svg>
  ),
  () => (
    <svg viewBox="0 0 100 100" fill="none">
      <path d="M15 50 Q30 30 50 50 Q70 70 85 50 Q70 60 50 50 Q30 40 15 50 Z" stroke="#0E2A33" strokeWidth="2.5" fill="none" />
      <circle cx="78" cy="48" r="2" fill="#0E2A33" />
      <path d="M15 50 L8 44 M15 50 L8 56" stroke="#0E2A33" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  () => (
    <svg viewBox="0 0 100 100" fill="none">
      <rect x="18" y="28" width="64" height="48" rx="4" stroke="#0E2A33" strokeWidth="2.5" />
      <path d="M18 44 H82 M40 28 V76 M60 28 V76" stroke="#0E2A33" strokeWidth="1.5" opacity="0.5" />
    </svg>
  ),
  () => (
    <svg viewBox="0 0 100 100" fill="none">
      <path d="M14 80 L50 20 L86 80 Z" stroke="#0E2A33" strokeWidth="2.5" fill="none" />
      <path d="M50 20 L50 80 M30 80 L50 50 L70 80" stroke="#0E2A33" strokeWidth="2" opacity="0.6" />
    </svg>
  ),
  () => (
    <svg viewBox="0 0 100 100" fill="none">
      <circle cx="30" cy="50" r="14" stroke="#0E2A33" strokeWidth="2" />
      <circle cx="55" cy="40" r="10" stroke="#0E2A33" strokeWidth="2" />
      <circle cx="60" cy="62" r="12" stroke="#0E2A33" strokeWidth="2" />
      <circle cx="78" cy="48" r="8" stroke="#0E2A33" strokeWidth="2" />
    </svg>
  ),
  () => (
    <svg viewBox="0 0 100 100" fill="none">
      <rect x="32" y="34" width="36" height="44" rx="6" stroke="#0E2A33" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="6" fill="#E8623C" />
      <path d="M50 24 V14 M40 22 L36 16 M60 22 L64 16" stroke="#0E2A33" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
];
