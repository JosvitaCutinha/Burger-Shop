export default function Logo({ size = 48, dark = false }) {
  const textColor   = dark ? '#1a1a1a' : '#ffffff';
  const bannerColor = dark ? '#1a1a1a' : '#f5a623';
  const accentColor = '#f5a623';

  return (
    <svg
      width={size * 2.8}
      height={size}
      viewBox="0 0 220 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="BurgerStack logo"
    >
      {/* ── Exploded burger layers (center) ── */}
      {/* Pickle skewer */}
      <line x1="109" y1="2" x2="109" y2="18" stroke="#4a7c3f" strokeWidth="1.8" strokeLinecap="round"/>
      <ellipse cx="109" cy="2" rx="5" ry="2.5" fill="#6abf5e" stroke="#4a7c3f" strokeWidth="0.8"/>

      {/* Top bun */}
      <ellipse cx="109" cy="16" rx="16" ry="6" fill="#e8a84a" stroke="#c47f20" strokeWidth="1"/>
      <ellipse cx="109" cy="13" rx="14" ry="5" fill="#f0b85a"/>
      {/* Sesame seeds */}
      <ellipse cx="104" cy="12" rx="1.5" ry="0.8" fill="#fff" opacity="0.7"/>
      <ellipse cx="110" cy="11" rx="1.5" ry="0.8" fill="#fff" opacity="0.7"/>
      <ellipse cx="116" cy="12.5" rx="1.5" ry="0.8" fill="#fff" opacity="0.7"/>

      {/* Bacon */}
      <ellipse cx="109" cy="24" rx="15" ry="3" fill="#c0392b" stroke="#922b21" strokeWidth="0.8"/>
      <path d="M94 24 Q101 21 109 24 Q117 27 124 24" stroke="#e74c3c" strokeWidth="1" fill="none"/>

      {/* Patty top */}
      <ellipse cx="109" cy="32" rx="15" ry="3.5" fill="#5d3a1a" stroke="#3d2008" strokeWidth="0.8"/>

      {/* Cheese */}
      <ellipse cx="109" cy="39" rx="16" ry="3" fill="#f5c842" stroke="#d4a017" strokeWidth="0.8"/>
      <path d="M93 39 Q91 42 93 44" stroke="#d4a017" strokeWidth="0.8" fill="none"/>
      <path d="M125 39 Q127 42 125 44" stroke="#d4a017" strokeWidth="0.8" fill="none"/>

      {/* Patty bottom */}
      <ellipse cx="109" cy="46" rx="15" ry="3.5" fill="#5d3a1a" stroke="#3d2008" strokeWidth="0.8"/>

      {/* Bottom bun */}
      <ellipse cx="109" cy="54" rx="16" ry="4" fill="#e8a84a" stroke="#c47f20" strokeWidth="1"/>
      <ellipse cx="109" cy="57" rx="14" ry="2.5" fill="#d4922a"/>

      {/* ── BURGER text (left) ── */}
      <text
        x="6" y="42"
        fontFamily="'Arial Black', 'Impact', sans-serif"
        fontWeight="900" fontSize="18"
        fill={textColor} letterSpacing="0.5"
      >BURGER</text>

      {/* ── STACKS text (right) ── */}
      <text
        x="128" y="42"
        fontFamily="'Arial Black', 'Impact', sans-serif"
        fontWeight="900" fontSize="18"
        fill={textColor} letterSpacing="0.5"
      >STACKS</text>

      {/* ── Banner ribbon ── */}
      <polygon points="18,62 22,58 22,68 18,68" fill={bannerColor}/>
      <polygon points="202,62 198,58 198,68 202,68" fill={bannerColor}/>
      <rect x="22" y="58" width="176" height="10" fill={bannerColor} rx="1"/>
      <text
        x="110" y="66"
        fontFamily="'Arial', sans-serif"
        fontWeight="700" fontSize="6.5"
        fill={dark ? accentColor : '#1a1a1a'}
        textAnchor="middle" letterSpacing="2"
      >GOURMET BURGERS</text>
    </svg>
  );
}
