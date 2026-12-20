import { useState } from 'react';
import type { GitHubUserSummary, LanguageSlice } from '../data/profile';

interface GitHubAnalyticsProps {
  user: GitHubUserSummary;
  languages: LanguageSlice[];
  activityPoints: number[];
  repoCount: number;
}

function formatJoined(createdAt: string | null): string {
  if (!createdAt) return 'Active builder';
  const date = new Date(createdAt);
  if (Number.isNaN(date.getTime())) return 'Active builder';
  const years = Math.max(
    0,
    Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24 * 365))
  );
  if (years === 0) {
    return `Joined ${date.toLocaleString('en-US', { month: 'short', year: 'numeric' })}`;
  }
  return `Joined GitHub ${years} ${years === 1 ? 'year' : 'years'} ago`;
}

function getMonthLabels(): string[] {
  const labels: string[] = [];
  const now = new Date();
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    labels.push(d.toLocaleString('en-US', { month: 'short' }));
  }
  return labels;
}

export function GitHubAnalytics({
  user,
  languages,
  activityPoints,
  repoCount,
}: GitHubAnalyticsProps) {
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);

  const months = getMonthLabels();
  const hasRealActivity = activityPoints.some((v) => v > 0);
  const points = activityPoints;
  const maxVal = Math.max(...points, 4);

  const chartW = 540;
  const chartH = 138;
  const padX = 18;
  const padTop = 20;
  const padBottom = 24;
  const innerW = chartW - padX * 2;
  const innerH = chartH - padTop - padBottom;

  const coords = points.map((val, idx) => {
    const x = padX + (idx / Math.max(points.length - 1, 1)) * innerW;
    const y = padTop + innerH - (val / maxVal) * innerH;
    return { x, y, val, label: months[idx] };
  });

  const linePath = coords
    .map((pt, i) => {
      if (i === 0) return `M ${pt.x} ${pt.y}`;
      const prev = coords[i - 1];
      const cx = (prev.x + pt.x) / 2;
      return `C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
    })
    .join(' ');

  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${padTop + innerH} L ${coords[0].x} ${padTop + innerH} Z`;

  const displayRepos = user.publicRepos ?? repoCount;
  const displayStars = user.totalStars ?? 0;
  const displayFollowers = user.followers;
  const displayFollowing = user.following;
  const totalEvents = activityPoints.reduce((a, b) => a + b, 0);

  const statRows = [
    {
      label: 'Public Repos',
      value: String(displayRepos),
      icon: (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-[#38bdf8]" aria-hidden="true">
          <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z" />
        </svg>
      ),
    },
    {
      label: 'Total Stars',
      value: String(displayStars),
      icon: (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-[#facc15]" aria-hidden="true">
          <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" />
        </svg>
      ),
    },
    {
      label: 'Followers',
      value: displayFollowers !== null ? String(displayFollowers) : '—',
      icon: (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-[#a855f7]" aria-hidden="true">
          <path d="M2 5.5a3.5 3.5 0 1 1 5.898 2.549 5.508 5.508 0 0 1 3.034 4.084.75.75 0 1 1-1.482.235 4 4 0 0 0-7.9 0 .75.75 0 0 1-1.482-.236A5.507 5.507 0 0 1 3.102 8.05 3.493 3.493 0 0 1 2 5.5Z" />
        </svg>
      ),
    },
    {
      label: 'Following',
      value: displayFollowing !== null ? String(displayFollowing) : '—',
      icon: (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-[#34d399]" aria-hidden="true">
          <path d="M8 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 1.5c-2.67 0-6 1.34-6 3v1h12v-1c0-1.66-3.33-3-6-3Z" />
        </svg>
      ),
    },
    {
      label: 'Source',
      value: user.source === 'live' ? 'GitHub API' : 'README',
      accent: true,
      icon: (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-[#38bdf8]" aria-hidden="true">
          <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z" />
        </svg>
      ),
    },
  ];

  const activePoint = hoveredMonth !== null ? coords[hoveredMonth] : null;

  return (
    <div className="space-y-3.5">
      {/* Row 1: Two side-by-side flagship dark navy cards */}
      <div className="grid items-stretch gap-3.5 md:grid-cols-2">
        {/* Card 1: My GitHub Stats */}
        <div className="relative overflow-hidden rounded-lg border border-[#3b82f6]/65 bg-gradient-to-br from-[#0b1326] via-[#0d1117] to-[#080d18] px-5 py-4 text-slate-100 shadow-[0_10px_28px_-14px_rgba(37,99,235,0.5)]">
          {/* Specular top edge */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#38bdf8]/60 to-transparent" />

          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0 flex-1 space-y-2.5">
              <h4 className="font-sans text-[15px] font-bold tracking-tight text-[#facc15]">
                My GitHub Stats
              </h4>
              <dl className="space-y-1.5 font-mono text-xs tabular-nums">
                {statRows.map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-3">
                    <dt className="flex items-center gap-2 text-slate-300">
                      {row.icon}
                      <span>{row.label}:</span>
                    </dt>
                    <dd
                      className={`font-semibold ${
                        row.accent ? 'text-[#38bdf8]' : 'text-white'
                      }`}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Dual-gradient glowing radial ring */}
            <div className="relative flex h-[86px] w-[86px] shrink-0 items-center justify-center">
              <svg viewBox="0 0 86 86" className="h-full w-full -rotate-90" aria-hidden="true">
                <defs>
                  <linearGradient id="ringStatsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="55%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#facc15" />
                  </linearGradient>
                </defs>
                <circle
                  cx="43"
                  cy="43"
                  r="35"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="5.5"
                />
                <circle
                  cx="43"
                  cy="43"
                  r="35"
                  fill="none"
                  stroke="url(#ringStatsGrad)"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeDasharray="172 220"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-mono text-[15px] font-bold tracking-wider text-white">
                  SDH
                </span>
                <span className="font-mono text-[9px] font-medium tracking-widest text-[#38bdf8]">
                  {user.source === 'live' ? 'LIVE' : 'DEV'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: My Programming Languages */}
        <div className="relative flex flex-col justify-center overflow-hidden rounded-lg border border-[#3b82f6]/65 bg-gradient-to-br from-[#0b1326] via-[#0d1117] to-[#080d18] px-5 py-4 text-slate-100 shadow-[0_10px_28px_-14px_rgba(37,99,235,0.5)]">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#facc15]/55 to-transparent" />

          <h4 className="mb-3.5 text-center font-sans text-[15px] font-bold tracking-tight text-[#facc15]">
            My Programming Languages
          </h4>

          {/* Multi-segment glossy bar */}
          <div className="mb-4 flex h-2.5 w-full gap-[2px] overflow-hidden rounded-full bg-slate-800/90 p-[1px]">
            {languages.map((lang) => (
              <div
                key={lang.name}
                className="h-full rounded-full transition-opacity hover:opacity-85"
                style={{ width: `${Math.max(lang.percent, 4)}%`, backgroundColor: lang.color }}
                title={`${lang.name}: ${lang.percent}%`}
              />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 font-mono text-[11.5px] tabular-nums">
            {languages.map((lang) => (
              <div key={lang.name} className="flex items-center gap-2 truncate">
                <span
                  className="inline-block h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-white/20"
                  style={{ backgroundColor: lang.color }}
                  aria-hidden="true"
                />
                <span className="truncate text-slate-200">{lang.name}</span>
                <span className="ml-auto font-medium text-slate-400">{lang.percent}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Full-width Activity Area Chart with interactive hover tooltip */}
      <div className="relative overflow-hidden rounded-lg border border-[#3b82f6]/55 bg-gradient-to-br from-[#0b1220] via-[#0d1117] to-[#080d18] px-5 py-4 text-slate-100 shadow-[0_12px_30px_-16px_rgba(37,99,235,0.48)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#38bdf8]/55 to-transparent" />

        <div className="grid items-center gap-5 md:grid-cols-[235px_1fr]">
          <div className="space-y-2.5">
            <h4 className="font-sans text-[17px] font-bold tracking-tight text-[#38bdf8]">
              {user.login} <span className="font-medium text-sky-200">(Sam)</span>
            </h4>
            <ul className="space-y-1.5 font-mono text-xs text-slate-300 tabular-nums">
              <li>
                <span className="font-semibold text-white">{displayRepos}</span> Public Repos
              </li>
              <li>
                <span className="font-semibold text-white">
                  {hasRealActivity ? totalEvents : '—'}
                </span>{' '}
                Recent Public Events
              </li>
              <li>{formatJoined(user.createdAt)}</li>
              <li className="text-slate-400">IT Student · Cyber &amp; AI</li>
            </ul>
          </div>

          <div className="relative w-full">
            <div className="mb-1 flex items-center justify-between font-mono text-[10.5px] text-slate-400 tabular-nums">
              <span>
                {activePoint
                  ? `${activePoint.label}: ${activePoint.val} public ${activePoint.val === 1 ? 'event' : 'events'}`
                  : hasRealActivity
                  ? 'Public events in the last 12 months'
                  : 'GitHub activity timeline (awaiting public events)'}
              </span>
              <span>peak: {hasRealActivity ? maxVal : 0}</span>
            </div>
            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              className="block h-[138px] w-full"
              role="img"
              aria-label="GitHub activity area chart over the last 12 months"
              onMouseLeave={() => setHoveredMonth(null)}
            >
              <defs>
                <linearGradient id="ghAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity="0.92" />
                  <stop offset="65%" stopColor="#1d4ed8" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#0f172a" stopOpacity="0.06" />
                </linearGradient>
              </defs>

              {[0.25, 0.5, 0.75, 1].map((f) => {
                const y = padTop + innerH * f;
                return (
                  <line
                    key={f}
                    x1={padX}
                    x2={chartW - padX}
                    y1={y}
                    y2={y}
                    stroke="#1e293b"
                    strokeWidth="1"
                    strokeDasharray={f < 1 ? '3 4' : undefined}
                  />
                );
              })}

              <path d={areaPath} fill="url(#ghAreaGrad)" />
              <path
                d={linePath}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.4"
                strokeLinejoin="round"
                strokeLinecap="round"
              />

              {/* Hover guide line */}
              {activePoint ? (
                <line
                  x1={activePoint.x}
                  x2={activePoint.x}
                  y1={padTop}
                  y2={padTop + innerH}
                  stroke="#facc15"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
              ) : null}

              {coords.map((pt, idx) => (
                <g key={idx}>
                  {pt.val > 0 || hoveredMonth === idx ? (
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={hoveredMonth === idx ? 4.5 : 3}
                      fill={hoveredMonth === idx ? '#ffffff' : '#facc15'}
                      stroke={hoveredMonth === idx ? '#38bdf8' : 'none'}
                      strokeWidth={hoveredMonth === idx ? 2 : 0}
                    />
                  ) : null}
                  {idx % 2 === 0 || idx === coords.length - 1 ? (
                    <text
                      x={pt.x}
                      y={chartH - 6}
                      textAnchor="middle"
                      fill={hoveredMonth === idx ? '#facc15' : '#94a3b8'}
                      fontSize="9.5"
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    >
                      {pt.label}
                    </text>
                  ) : null}
                  {/* Generous invisible hit column for smooth hover */}
                  <rect
                    x={pt.x - innerW / 24}
                    y={padTop}
                    width={innerW / 12}
                    height={innerH + 14}
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredMonth(idx)}
                  />
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
