// Original vector artwork for every product in the store.
// No photography, no third-party marks — just stylised SVG shapes.

const BIKES = {
  supersport: { accent: '#ff1f2d', fairing: true, tall: false, wheelbase: 318, tail: 148 },
  hypersport: { accent: '#ff3a2f', fairing: true, tall: false, wheelbase: 322, tail: 144 },
  naked: { accent: '#ff5a1f', fairing: false, tall: false, wheelbase: 312, tail: 152 },
  tourer: { accent: '#ff2d6f', fairing: true, tall: true, wheelbase: 316, tail: 138 },
  adventure: { accent: '#ffa11f', fairing: false, tall: true, wheelbase: 314, tail: 136 },
  street: { accent: '#ff1f2d', fairing: true, tall: false, wheelbase: 306, tail: 156 },
};

function Wheel({ cx, accent }) {
  return (
    <g>
      <circle cx={cx} cy="200" r="54" fill="#08080c" stroke="#2b2b36" strokeWidth="2" />
      <circle cx={cx} cy="200" r="46" fill="none" stroke="#191920" strokeWidth="16" />
      <circle cx={cx} cy="200" r="31" fill="none" stroke={accent} strokeWidth="2.5" opacity="0.55" />
      <circle cx={cx} cy="200" r="31" fill="none" stroke="#3a3a46" strokeWidth="1" opacity="0.6" />
      <g stroke="#3a3a46" strokeWidth="1.5" opacity="0.9">
        <path d={`M${cx - 30} 200 L${cx + 30} 200`} />
        <path d={`M${cx} 170 L${cx} 230`} />
        <path d={`M${cx - 21} 179 L${cx + 21} 221`} />
        <path d={`M${cx + 21} 179 L${cx - 21} 221`} />
      </g>
      <circle cx={cx} cy="200" r="7" fill="#4a4a58" />
    </g>
  );
}

function Bike({ variant, hero = false }) {
  const v = BIKES[variant] || BIKES.supersport;
  const front = v.wheelbase;
  const rear = 106;
  const lift = v.tall ? -10 : 0;
  const bodyY = 166 + lift;

  return (
    <svg viewBox="0 0 420 280" className={hero ? 'art art--hero' : 'art'} role="img" aria-label="Motorcycle illustration">
      <defs>
        <linearGradient id={`body-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={v.accent} />
          <stop offset="60%" stopColor={v.accent} stopOpacity="0.85" />
          <stop offset="100%" stopColor="#7d0a12" />
        </linearGradient>
        <radialGradient id={`glow-${variant}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={v.accent} stopOpacity="0.34" />
          <stop offset="100%" stopColor={v.accent} stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="214" cy="238" rx="170" ry="34" fill={`url(#glow-${variant})`} />

      {hero && (
        <g stroke={v.accent} strokeWidth="2" opacity="0.35" strokeLinecap="round">
          <path d="M28 140 L96 140" />
          <path d="M10 164 L74 164" />
          <path d="M34 188 L88 188" />
        </g>
      )}

      {/* swingarm + fork */}
      <path d={`M${rear} 200 L 208 ${bodyY + 30}`} stroke="#2c2c37" strokeWidth="11" strokeLinecap="round" />
      <path d={`M${front} 200 L ${front - 26} ${bodyY - 34}`} stroke="#3d3d4b" strokeWidth="9" strokeLinecap="round" />

      {/* engine block */}
      <path
        d={`M 190 ${bodyY + 6} L 262 ${bodyY + 2} L 270 ${bodyY + 36} L 196 ${bodyY + 40} Z`}
        fill="#191920"
        stroke="#2e2e39"
        strokeWidth="2"
      />

      {/* exhaust */}
      <path d={`M 176 ${bodyY + 22} L 214 ${bodyY + 26} L 214 ${bodyY + 38} L 178 ${bodyY + 34} Z`} fill="#2a2a34" />
      <path d={`M 208 ${bodyY + 24} L 218 ${bodyY + 24}`} stroke="#4a4a58" strokeWidth="2" />

      {/* tail */}
      <path
        d={`M 154 ${bodyY + 4} L ${v.tail} ${bodyY - 24} L 176 ${bodyY - 12} L 184 ${bodyY + 6} Z`}
        fill={`url(#body-${variant})`}
      />

      {/* seat */}
      <path d={`M 158 ${bodyY + 4} L 200 ${bodyY - 2} L 216 ${bodyY + 12} L 170 ${bodyY + 18} Z`} fill="#0e0e14" stroke="#22222b" />

      {/* tank + fairing */}
      {v.fairing ? (
        <path
          d={`M 198 ${bodyY} L 220 ${bodyY - 30} L 270 ${bodyY - 36} L ${front - 14} ${bodyY - 26}
              L ${front + 4} ${bodyY - 6} L ${front - 22} ${bodyY + 12} L 250 ${bodyY + 16} L 208 ${bodyY + 14} Z`}
          fill={`url(#body-${variant})`}
        />
      ) : (
        <>
          <path
            d={`M 198 ${bodyY} L 222 ${bodyY - 28} L 262 ${bodyY - 32} L 268 ${bodyY - 6} L 232 ${bodyY + 14} L 206 ${bodyY + 12} Z`}
            fill={`url(#body-${variant})`}
          />
          <path
            d={`M ${front - 26} ${bodyY - 30} L ${front - 4} ${bodyY - 34} L ${front + 2} ${bodyY - 10} L ${front - 18} ${bodyY - 6} Z`}
            fill="#16161d"
            stroke={v.accent}
            strokeWidth="2"
          />
          <path d={`M ${front - 40} ${bodyY - 40} L ${front + 6} ${bodyY - 42}`} stroke="#4a4a58" strokeWidth="3" strokeLinecap="round" />
        </>
      )}

      {/* windscreen */}
      {v.fairing && (
        <path
          d={`M ${front - 22} ${bodyY - 30} L ${front - 8} ${bodyY - 52} L ${front + 4} ${bodyY - 22} Z`}
          fill="#ffffff"
          opacity="0.16"
          stroke="#ffffff"
          strokeOpacity="0.25"
        />
      )}

      {/* accent highlight along the tank */}
      <path
        d={`M 216 ${bodyY - 22} L 268 ${bodyY - 28}`}
        stroke="#ffffff"
        strokeOpacity="0.35"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <Wheel cx={rear} accent={v.accent} />
      <Wheel cx={front} accent={v.accent} />
    </svg>
  );
}

function ExhaustArt({ accent }) {
  return (
    <svg viewBox="0 0 420 280" className="art" role="img" aria-label="Titanium exhaust illustration">
      <defs>
        <linearGradient id="ti" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6c6c7d" />
          <stop offset="35%" stopColor="#2b2b35" />
          <stop offset="100%" stopColor="#14141a" />
        </linearGradient>
      </defs>
      <ellipse cx="214" cy="238" rx="160" ry="30" fill={accent} opacity="0.14" />
      <path d="M96 208 C 120 150, 190 128, 250 126" stroke="#3a3a46" strokeWidth="16" fill="none" strokeLinecap="round" />
      <path d="M96 208 C 120 150, 190 128, 250 126" stroke="#55555f" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.6" />
      <g transform="rotate(-6 300 140)">
        <rect x="236" y="104" width="128" height="66" rx="30" fill="url(#ti)" stroke="#4d4d5a" strokeWidth="2" />
        <rect x="340" y="104" width="24" height="66" rx="12" fill="#0c0c11" stroke="#4d4d5a" strokeWidth="2" />
        <rect x="250" y="118" width="70" height="6" rx="3" fill="#ffffff" opacity="0.18" />
        <circle cx="296" cy="137" r="12" fill="none" stroke={accent} strokeWidth="3" opacity="0.8" />
      </g>
      <path d="M120 190 L 176 176" stroke="#3a3a46" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

function WindshieldArt({ accent }) {
  return (
    <svg viewBox="0 0 420 280" className="art" role="img" aria-label="Racing windshield illustration">
      <defs>
        <linearGradient id="screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8fd8ff" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#2a6b8f" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#0b1a24" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <ellipse cx="214" cy="238" rx="150" ry="28" fill={accent} opacity="0.14" />
      <path
        d="M120 218 C 108 130, 180 62, 296 58 C 330 100, 318 176, 300 218 Z"
        fill="url(#screen)"
        stroke="#9fdcff"
        strokeOpacity="0.5"
        strokeWidth="2"
      />
      <path d="M150 196 C 148 140, 196 92, 272 82" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M132 218 L 292 218" stroke="#4a4a58" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

function BrakesArt({ accent }) {
  return (
    <svg viewBox="0 0 420 280" className="art" role="img" aria-label="Performance brake illustration">
      <ellipse cx="214" cy="238" rx="150" ry="28" fill={accent} opacity="0.14" />
      <circle cx="214" cy="140" r="104" fill="none" stroke="#3d3d4b" strokeWidth="20" />
      <circle cx="214" cy="140" r="86" fill="#15151c" stroke="#4d4d5a" strokeWidth="3" />
      <circle cx="214" cy="140" r="30" fill="#22222b" stroke="#4d4d5a" strokeWidth="3" />
      <g fill="#0a0a0e" opacity="0.9">
        {Array.from({ length: 14 }).map((_, i) => {
          const a = (i / 14) * Math.PI * 2;
          return <circle key={i} cx={214 + Math.cos(a) * 62} cy={140 + Math.sin(a) * 62} r="5" />;
        })}
      </g>
      <g transform="rotate(-18 310 108)">
        <rect x="286" y="74" width="66" height="76" rx="12" fill={accent} opacity="0.9" />
        <rect x="298" y="88" width="42" height="16" rx="6" fill="#0a0a0e" opacity="0.5" />
        <text x="319" y="132" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0a0a0e" fontFamily="Rajdhani, sans-serif">
          4P
        </text>
      </g>
    </svg>
  );
}

const ACCESSORY_ACCENT = '#ff1f2d';

export default function ProductArt({ image = 'supersport', hero = false }) {
  if (BIKES[image]) return <Bike variant={image} hero={hero} />;
  if (image === 'exhaust') return <ExhaustArt accent={ACCESSORY_ACCENT} />;
  if (image === 'windshield') return <WindshieldArt accent={ACCESSORY_ACCENT} />;
  if (image === 'brakes') return <BrakesArt accent={ACCESSORY_ACCENT} />;
  return <Bike variant="supersport" hero={hero} />;
}
