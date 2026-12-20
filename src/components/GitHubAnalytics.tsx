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
  if (years === 0) return `Joined ${date.toLocaleString('en-US', { month: 'short', year: 'numeric' })}`;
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
  const months = getMonthLabels();
  const hasRealActivity = activityPoints.some((v) => v > 0);
  // Display real public event buckets when available, otherwise gentle flat baseline with clear caption
  const points = hasRealActivity ? activityPoints : activityPoints;
  const maxVal = Math.max(...points, 4);

  // Build smooth SVG area chart geometry
  const chartW = 540;
  const chartH = 128;
  const padX = 16;
  const padTop = 18;
  const padBottom = 22;
  const innerW = chartW - padX * 2;
  const innerH = chartH - padTop - padBottom;

  const coords = points.map((val, idx) => {
    const x = padX + (idx / Math.max(points.length - 1, 1)) * innerW;
    const y = padTop + innerH - (val / maxVal) * innerH;
    return { x, y, val };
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

  return (
    <div className="space-y-3">
      {/* Row 1: Two side-by-side navy/blue cards with golden headers matching reference video */}
      <div className="grid gap-3 md:grid-cols-2">
        {/* Card 1: My GitHub Stats */}
        <div className="flex items-center justify-between gap-4 rounded-md border-2 border-[#3b82f6]/80 bg-gradient-to-br from-[#0b1220] via-[#0d1117] to-[#0a0f1c] px-5 py-4 text-slate-100 shadow-sm">
          <div className="min-w-0 space-y-2">
            <h4 className="font-sans text-[15px] font-bold tracking-tight text-[#facc15]">
              My GitHub Stats
            </h4>
            <dl className="space-y-1 font-mono text-xs tabular-nums">
              <div className="flex items-center justify-between gap-6">
                <dt className="text-slate-300">Public Repos:</dt>
                <dd className="font-semibold text-white">{displayRepos}</dd>
              </div>
              <div className="flex items-center justify-between gap-6">
                <dt className="text-slate-300">Total Stars:</dt>
                <dd className="font-semibold text-white">{displayStars}</dd>
              </div>
              <div className="flex items-center justify-between gap-6">
                <dt className="text-slate-300">Followers:</dt>
                <dd className="font-semibold text-white">
                  {displayFollowers !== null ? displayFollowers : '—'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-6">
                <dt className="text-slate-300">Following:</dt>
                <dd className="font-semibold text-white">
                  {displayFollowing !== null ? displayFollowing : '—'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-6">
                <dt className="text-slate-300">Data Source:</dt>
                <dd className="font-semibold text-[#38bdf8]">
                  {user.source === 'live' ? 'GitHub API' : 'README'}
                </dd>
              </div>
            </dl>
          </div>

          {/* Circular glowing rank/mode ring matching video */}
          <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
            <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90" aria-hidden="true">
              <circle
                cx="40"
                cy="40"
                r="32"
                fill="none"
                stroke="#1e293b"
                strokeWidth="5"
              />
              <circle
                cx="40"
                cy="40"
                r="32"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="152 201"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-mono text-sm font-bold text-white">SDH</span>
              <span className="font-mono text-[9px] text-[#38bdf8]">
                {user.source === 'live' ? 'LIVE' : 'DEV'}
              </span>
            </div>
          </div>
        </div>

        {/* Card 2: My Programming Languages */}
        <div className="flex flex-col justify-center rounded-md border-2 border-[#3b82f6]/80 bg-gradient-to-br from-[#0b1220] via-[#0d1117] to-[#0a0f1c] px-5 py-4 text-slate-100 shadow-sm">
          <h4 className="mb-3 text-center font-sans text-[15px] font-bold tracking-tight text-[#facc15]">
            My Programming Languages
          </h4>

          {/* Multi-segment color bar */}
          <div className="mb-3.5 flex h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
            {languages.map((lang) => (
              <div
                key={lang.name}
                style={{ width: `${Math.max(lang.percent, 4)}%`, backgroundColor: lang.color }}
                title={`${lang.name}: ${lang.percent}%`}
              />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-2 font-mono text-[11px] tabular-nums">
            {languages.map((lang) => (
              <div key={lang.name} className="flex items-center gap-1.5 truncate">
                <span
                  className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: lang.color }}
                  aria-hidden="true"
                />
                <span className="truncate text-slate-200">{lang.name}</span>
                <span className="ml-auto text-slate-400">{lang.percent}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Full-width Activity Area Chart card matching reference video */}
      <div className="overflow-hidden rounded-md border border-[#1e3a8a]/80 bg-[#0d1117] px-5 py-4 text-slate-100 shadow-sm">
        <div className="grid items-center gap-5 md:grid-cols-[240px_1fr]">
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

          <div className="w-full">
            <div className="mb-1 flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span>{hasRealActivity ? 'Public events in the last 12 months' : 'GitHub activity timeline (awaiting public events)'}</span>
              <span className="tabular-nums">peak: {hasRealActivity ? maxVal : 0}</span>
            </div>
            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              className="block h-[132px] w-full"
              role="img"
              aria-label="GitHub activity area chart over the last 12 months"
            >
              <defs>
                <linearGradient id="ghAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity="0.88" />
                  <stop offset="70%" stopColor="#1d4ed8" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#0f172a" stopOpacity="0.1" />
                </linearGradient>
              </defs>

              {/* Subtle grid lines */}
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
                  />
                );
              })}

              <path d={areaPath} fill="url(#ghAreaGrad)" />
              <path
                d={linePath}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.2"
                strokeLinejoin="round"
                strokeLinecap="round"
              />

              {coords.map((pt, idx) => (
                <g key={idx}>
                  {pt.val > 0 ? (
                    <circle cx={pt.x} cy={pt.y} r="3" fill="#facc15" />
                  ) : null}
                  {idx % 2 === 0 || idx === coords.length - 1 ? (
                    <text
                      x={pt.x}
                      y={chartH - 5}
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="9"
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    >
                      {months[idx]}
                    </text>
                  ) : null}
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
