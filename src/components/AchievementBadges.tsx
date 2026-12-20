interface BadgeSpec {
  id: string;
  title: string;
  subtitle: string;
  gradStart: string;
  gradEnd: string;
  stroke: string;
  glyph: 'bolt' | 'bot' | 'shield' | 'code';
}

const BADGES: BadgeSpec[] = [
  {
    id: 'builder',
    title: 'Builder',
    subtitle: 'JACK Mobile AI',
    gradStart: '#0284c7',
    gradEnd: '#2563eb',
    stroke: '#7dd3fc',
    glyph: 'bolt',
  },
  {
    id: 'automation',
    title: 'Bot Dev',
    subtitle: 'RepotechBot',
    gradStart: '#7c3aed',
    gradEnd: '#9333ea',
    stroke: '#d8b4fe',
    glyph: 'bot',
  },
  {
    id: 'security',
    title: 'Security',
    subtitle: 'Responsible Testing',
    gradStart: '#059669',
    gradEnd: '#0f766e',
    stroke: '#6ee7b7',
    glyph: 'shield',
  },
];

function BadgeGlyph({ type }: { type: BadgeSpec['glyph'] }) {
  if (type === 'bolt') {
    return (
      <path
        d="M14.5 3.5L6.5 14h5l-1 6.5L18.5 10h-5l1-6.5Z"
        fill="#ffffff"
      />
    );
  }
  if (type === 'bot') {
    return (
      <g fill="none" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="8" width="12" height="9" rx="2.5" />
        <path d="M12 4.5V8" />
        <circle cx="9.7" cy="12.5" r="1" fill="#ffffff" stroke="none" />
        <circle cx="14.3" cy="12.5" r="1" fill="#ffffff" stroke="none" />
      </g>
    );
  }
  if (type === 'shield') {
    return (
      <path
        d="M12 3.5 19 6.5v5.3c0 4.1-2.8 7.5-7 8.7-4.2-1.2-7-4.6-7-8.7V6.5l7-3Z"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    );
  }
  return (
    <path
      d="m9 8-4 4 4 4m6-8 4 4-4 4"
      fill="none"
      stroke="#ffffff"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

export function AchievementBadges() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {BADGES.map((badge) => (
        <div
          key={badge.id}
          title={`${badge.title} — ${badge.subtitle}`}
          className="group flex flex-col items-center gap-1"
        >
          <div className="relative h-14 w-14 transition-transform duration-200 group-hover:-translate-y-0.5">
            <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-xs" aria-hidden="true">
              <defs>
                <linearGradient id={`ach-${badge.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={badge.gradStart} />
                  <stop offset="100%" stopColor={badge.gradEnd} />
                </linearGradient>
              </defs>
              {/* Crisp hexagonal GitHub-style medal */}
              <polygon
                points="32,3 57,17.5 57,46.5 32,61 7,46.5 7,17.5"
                fill={`url(#ach-${badge.id})`}
                stroke={badge.stroke}
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <polygon
                points="32,8 52,19.8 52,44.2 32,56 12,44.2 12,19.8"
                fill="none"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="1"
              />
              <g transform="translate(20, 20)">
                <BadgeGlyph type={badge.glyph} />
              </g>
            </svg>
          </div>
          <span className="text-[10.5px] font-medium text-[#57606a]">{badge.title}</span>
        </div>
      ))}
    </div>
  );
}
