import { useEffect, useState } from 'react';
import { GitHubHeader, type ProfileTab } from './components/GitHubHeader';
import { CyberMaskHero } from './components/CyberMaskHero';
import { TypingLine } from './components/TypingLine';
import { GitHubAnalytics } from './components/GitHubAnalytics';
import { ContributionSnake } from './components/ContributionSnake';
import {
  ACHIEVEMENTS,
  DEFAULT_PINNED_REPOS,
  FALLBACK_LANGUAGES,
  LEARNING_ITEMS,
  PROFILE_URL,
  PROFILE_USERNAME,
  PURPOSE_ITEMS,
  README_TECH_DETAILS,
  SAM_LINKS,
  UPDATED_README_MARKDOWN,
  fetchGitHubProfileData,
  type GitHubUserSummary,
  type LanguageSlice,
  type PinnedRepo,
} from './data/profile';

const INITIAL_USER: GitHubUserSummary = {
  name: 'Sam Davis Henry R',
  login: PROFILE_USERNAME,
  bio: 'Learn. Build. Test Responsibly.',
  followers: null,
  following: null,
  publicRepos: DEFAULT_PINNED_REPOS.length,
  totalStars: 0,
  createdAt: null,
  avatarUrl: null,
  location: null,
  blog: null,
  source: 'readme',
};

const HERO_TYPING_LINES = [
  "I'm Sam Davis Henry R",
  'IT Student · Cybersecurity Learner',
  'AI · Automation · Linux · Builder',
  'Learn. Build. Test Responsibly.',
];

const GREETING_TYPING_LINES = [
  'Nice to meet you!',
  'Explore my missions below.',
  'Build quietly. Ship clearly.',
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ProfileTab>('overview');
  const [user, setUser] = useState<GitHubUserSummary>(INITIAL_USER);
  const [repos, setRepos] = useState<PinnedRepo[]>(DEFAULT_PINNED_REPOS);
  const [languages, setLanguages] = useState<LanguageSlice[]>(FALLBACK_LANGUAGES);
  const [activityPoints, setActivityPoints] = useState<number[]>(() => new Array<number>(12).fill(0));
  const [following, setFollowing] = useState(false);
  const [showReadmeSource, setShowReadmeSource] = useState(false);
  const [copied, setCopied] = useState(false);
  const [repoQuery, setRepoQuery] = useState('');

  useEffect(() => {
    let active = true;
    fetchGitHubProfileData()
      .then((data) => {
        if (!active) return;
        setUser(data.user);
        setRepos(data.repos);
        setLanguages(data.languages);
        setActivityPoints(data.activityPoints);
      })
      .catch(() => {
        // Stay gracefully on README-backed data when offline or rate-limited
      });
    return () => {
      active = false;
    };
  }, []);

  const handleCopyReadme = async () => {
    try {
      await navigator.clipboard.writeText(UPDATED_README_MARKDOWN);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setShowReadmeSource(true);
    }
  };

  const displayRepoCount = user.publicRepos ?? repos.length;
  const displayStars = user.totalStars ?? repos.reduce((sum, r) => sum + r.stars, 0);

  const filteredRepos = repos.filter((repo) => {
    const q = repoQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      repo.name.toLowerCase().includes(q) ||
      repo.description.toLowerCase().includes(q) ||
      repo.language.toLowerCase().includes(q)
    );
  });

  const pinnedRepos = repos.slice(0, 6);

  return (
    <div className="min-h-screen bg-white text-[#1f2328]">
      <GitHubHeader
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        repoCount={displayRepoCount}
        starCount={displayStars}
      />

      <main className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[296px_minmax(0,1fr)]">
          {/* LEFT SIDEBAR — 100% faithful to reference video */}
          <aside className="space-y-4">
            {/* Circular Avatar */}
            <div className="flex flex-col items-start lg:items-stretch">
              <div className="mx-auto w-48 overflow-hidden rounded-full border border-[#d0d7de] bg-[#0b0d12] shadow-sm sm:w-56 lg:mx-0 lg:w-full">
                <img
                  src="/assets/avatar-sam.svg"
                  alt="Sam Davis Henry R cyber avatar"
                  className="block aspect-square h-full w-full object-cover"
                />
              </div>

              <div className="mt-4 w-full">
                <h1 className="text-[24px] leading-tight font-bold tracking-tight text-[#1f2328]">
                  {user.name}
                </h1>
                <p className="mt-0.5 text-[20px] leading-snug font-light text-[#656d76]">
                  {user.login}
                </p>
              </div>
            </div>

            {/* Follow button matching GitHub light style */}
            <button
              type="button"
              onClick={() => setFollowing((prev) => !prev)}
              className="w-full cursor-pointer rounded-md border border-[#d0d7de] bg-[#f6f8fa] px-4 py-1.5 text-sm font-medium text-[#1f2328] transition-colors hover:bg-[#f3f4f6]"
            >
              {following ? 'Following' : 'Follow'}
            </button>

            {/* Short tagline quote */}
            <p className="text-[15px] leading-snug text-[#1f2328]">{user.bio}</p>

            {/* Followers / Following row */}
            <div className="flex flex-wrap items-center gap-1.5 text-sm text-[#656d76] tabular-nums">
              <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 fill-[#656d76]" aria-hidden="true">
                <path d="M2 5.5a3.5 3.5 0 1 1 5.898 2.549 5.508 5.508 0 0 1 3.034 4.084.75.75 0 1 1-1.482.235 4 4 0 0 0-7.9 0 .75.75 0 0 1-1.482-.236A5.507 5.507 0 0 1 3.102 8.05 3.493 3.493 0 0 1 2 5.5ZM11 4a3.001 3.001 0 0 1 2.22 5.018 5.01 5.01 0 0 1 2.56 3.012.749.749 0 0 1-.885.954.752.752 0 0 1-.549-.514 3.507 3.507 0 0 0-2.522-2.372.75.75 0 0 1-.574-.73v-.352a.75.75 0 0 1 .416-.672A1.5 1.5 0 0 0 11 5.5.75.75 0 0 1 11 4Zm-5.5-.5a2 2 0 1 0-.001 3.999A2 2 0 0 0 5.5 3.5Z" />
              </svg>
              <a
                href={`${PROFILE_URL}?tab=followers`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#0969da]"
              >
                <strong className="font-semibold text-[#1f2328]">
                  {user.followers !== null ? user.followers : '—'}
                </strong>{' '}
                followers
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={`${PROFILE_URL}?tab=following`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#0969da]"
              >
                <strong className="font-semibold text-[#1f2328]">
                  {user.following !== null ? user.following : '—'}
                </strong>{' '}
                following
              </a>
            </div>

            {/* Sidebar metadata list matching video */}
            <ul className="space-y-2 border-b border-[#d0d7de] pb-5 text-sm text-[#1f2328]">
              <li className="flex items-start gap-2.5">
                <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0 fill-[#656d76]" aria-hidden="true">
                  <path d="M1.75 16A1.75 1.75 0 0 1 0 14.25V1.75C0 .784.784 0 1.75 0h8.5C11.216 0 12 .784 12 1.75v12.5c0 .085-.006.168-.018.25h2.268a.25.25 0 0 0 .25-.25V8.285a.25.25 0 0 0-.111-.208l-1.055-.703a.749.749 0 1 1 .832-1.248l1.055.703c.487.325.779.871.779 1.456v5.965A1.75 1.75 0 0 1 14.25 16h-3.5a.766.766 0 0 1-.197-.026c-.099.017-.2.026-.303.026h-3a.75.75 0 0 1-.75-.75V14h-1v1.25a.75.75 0 0 1-.75.75Z" />
                </svg>
                <span>IT Student · Cybersecurity &amp; AI</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0 fill-[#656d76]" aria-hidden="true">
                  <path d="m12.596 11.596-3.535 3.536a1.5 1.5 0 0 1-2.122 0l-3.535-3.536a6.5 6.5 0 1 1 9.192-9.193 6.5 6.5 0 0 1 0 9.193Zm-1.06-8.132v-.001a5 5 0 1 0-7.072 7.072L8 14.07l3.536-3.534a5 5 0 0 0 0-7.072ZM8 9a2 2 0 1 1-.001-3.999A2 2 0 0 1 8 9Z" />
                </svg>
                <span>{user.location || 'Automation · Linux · Mobile'}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0 fill-[#656d76]" aria-hidden="true">
                  <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Zm7-3.25v2.992l2.028.812a.75.75 0 0 1-.557 1.392l-2.5-1A.751.751 0 0 1 7 8.25v-3.5a.75.75 0 0 1 1.5 0Z" />
                </svg>
                <span>Observe → Understand → Fix</span>
              </li>

              {SAM_LINKS.map((link) => (
                <li key={link.href} className="flex items-start gap-2.5">
                  <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0 fill-[#656d76]" aria-hidden="true">
                    <path d="m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z" />
                  </svg>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="truncate text-[#1f2328] hover:text-[#0969da] hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Achievements section matching video sidebar */}
            <div className="space-y-2.5 border-b border-[#d0d7de] pb-5">
              <h2 className="text-[15px] font-semibold text-[#1f2328]">Achievements</h2>
              <div className="flex flex-wrap items-center gap-2.5">
                {ACHIEVEMENTS.map((item) => (
                  <div
                    key={item.label}
                    title={`${item.label}: ${item.detail}`}
                    className="flex h-14 w-14 flex-col items-center justify-center rounded-full border-2 shadow-xs"
                    style={{ borderColor: item.color, backgroundColor: item.bg }}
                  >
                    <span className="text-lg leading-none" aria-hidden="true">
                      {item.glyph}
                    </span>
                    <span className="mt-0.5 text-[9px] font-bold text-[#1f2328]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Handy Copy README button for Sam to paste into GitHub */}
            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={handleCopyReadme}
                className="w-full cursor-pointer rounded-md border border-[#d0d7de] bg-white px-3 py-1.5 text-xs font-medium text-[#1f2328] transition-colors hover:bg-[#f6f8fa]"
              >
                {copied ? 'Copied README.md!' : 'Copy GitHub README.md'}
              </button>
              <button
                type="button"
                onClick={() => setShowReadmeSource((prev) => !prev)}
                className="w-full cursor-pointer text-left text-xs text-[#656d76] hover:text-[#0969da]"
              >
                {showReadmeSource ? 'Hide README source' : 'Preview README.md source'}
              </button>
            </div>
          </aside>

          {/* RIGHT MAIN COLUMN */}
          <div className="min-w-0 space-y-6">
            {activeTab === 'overview' && (
              <>
                {/* Main README.md Card */}
                <section
                  id="readme-card"
                  className="overflow-hidden rounded-md border border-[#d0d7de] bg-white"
                >
                  {/* Breadcrumb bar */}
                  <div className="flex items-center justify-between px-4 py-2.5 text-xs text-[#656d76]">
                    <div className="font-mono">
                      <span className="font-medium text-[#1f2328]">{PROFILE_USERNAME}</span>
                      <span className="mx-1 text-[#8c959f]">/</span>
                      <span>README.md</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowReadmeSource((prev) => !prev)}
                      className="cursor-pointer rounded px-2 py-0.5 text-xs text-[#656d76] hover:bg-[#f6f8fa] hover:text-[#1f2328]"
                    >
                      {showReadmeSource ? 'Rendered' : 'Raw'}
                    </button>
                  </div>

                  {showReadmeSource ? (
                    <pre className="max-h-[680px] overflow-auto border-t border-[#d0d7de] bg-[#f6f8fa] p-4 font-mono text-xs leading-relaxed text-[#1f2328]">
                      {UPDATED_README_MARKDOWN}
                    </pre>
                  ) : (
                    <div className="space-y-8 px-5 pb-8 sm:px-7">
                      {/* 1. Dramatic Pitch-Black 3D Rotating Neon Cyber Mask Hero */}
                      <CyberMaskHero />

                      {/* 2. Centered Cyan-Teal Typing Subtitle matching video */}
                      <div className="text-center">
                        <TypingLine
                          lines={HERO_TYPING_LINES}
                          className="text-lg font-medium text-[#14b8a6] sm:text-xl"
                        />
                      </div>

                      {/* 3. Intro + Right-Aligned Emblem */}
                      <div className="grid items-center gap-6 md:grid-cols-[1fr_190px]">
                        <div className="space-y-3.5">
                          <h2 className="text-2xl font-semibold tracking-tight text-[#1f2328]">
                            Hello, I&apos;m Sam
                          </h2>
                          <p className="max-w-2xl text-[15px] leading-relaxed text-[#1f2328]">
                            I&apos;m{' '}
                            <a
                              href={PROFILE_URL}
                              target="_blank"
                              rel="noreferrer"
                              className="font-semibold text-[#0969da] hover:underline"
                            >
                              Sam Davis Henry R
                            </a>{' '}
                            — an Information Technology student exploring{' '}
                            <strong>Cybersecurity</strong>, <strong>AI-assisted tools</strong>,{' '}
                            <strong>automation</strong>, Linux, and mobile-first development.
                          </p>
                          <p className="max-w-2xl text-[14px] leading-relaxed text-[#57606a]">
                            <strong className="text-[#1f2328]">Security principle:</strong> Observe
                            → Understand → Test responsibly → Fix → Document. Only test systems you
                            own or have explicit permission to assess.
                          </p>

                          <details className="group pt-1">
                            <summary className="cursor-pointer list-none text-sm font-semibold text-[#1f2328] hover:text-[#0969da]">
                              <span className="inline-flex items-center gap-1.5">
                                <span
                                  className="inline-block text-[11px] transition-transform group-open:rotate-90"
                                  aria-hidden="true"
                                >
                                  ▸
                                </span>
                                More about me
                              </span>
                            </summary>
                            <div className="mt-3 space-y-2.5 rounded-md border border-[#d0d7de] bg-[#f6f8fa] p-4 text-sm text-[#1f2328]">
                              <ul className="list-disc space-y-1.5 pl-5">
                                {README_TECH_DETAILS.map((item) => (
                                  <li key={item.title}>
                                    <strong>{item.title}:</strong> {item.detail}
                                  </li>
                                ))}
                              </ul>
                              <p className="text-xs text-[#656d76]">
                                This reflects technologies connected to my current projects and
                                learning, not professional certifications or mastery claims.
                              </p>
                            </div>
                          </details>
                        </div>

                        <div className="flex justify-center">
                          <img
                            src="/assets/sdh-emblem.svg"
                            alt="SDH cyber shield emblem"
                            className="h-44 w-44 object-contain"
                          />
                        </div>
                      </div>

                      {/* 4. My purpose + Right-Aligned Minimal Cyber Illustration */}
                      <div className="grid items-center gap-6 md:grid-cols-[1fr_190px]">
                        <div className="space-y-3">
                          <h2 className="text-2xl font-semibold tracking-tight text-[#1f2328]">
                            My purpose
                          </h2>
                          <ul className="space-y-2 text-[14px] text-[#1f2328]">
                            {PURPOSE_ITEMS.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0969da]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                          <p className="pt-1 text-xs text-[#656d76]">
                            Sam Davis Henry R — Learn · Build · Secure
                          </p>
                        </div>

                        <div className="flex justify-center">
                          <img
                            src="/assets/cyber-node.svg"
                            alt="Minimal terminal and automation illustration"
                            className="h-36 w-44 object-contain"
                          />
                        </div>
                      </div>

                      {/* 5. Centered Secondary Typing Greeting ("Nice to meet you!") */}
                      <div className="py-1 text-center">
                        <TypingLine
                          lines={GREETING_TYPING_LINES}
                          className="text-base font-medium text-[#14b8a6] sm:text-lg"
                        />
                      </div>

                      <hr className="border-[#d0d7de]" />

                      {/* 6. GitHub Analytics Section (Dark Navy Cards + Activity Area Chart + Snake Grid) */}
                      <section id="analytics" className="space-y-4">
                        <h3 className="flex items-center gap-2 text-lg font-semibold text-[#1f2328]">
                          <svg
                            viewBox="0 0 16 16"
                            className="h-4 w-4 fill-[#0969da]"
                            aria-hidden="true"
                          >
                            <path d="M1.5 1.75V13.5h13.75a.75.75 0 0 1 0 1.5H.75a.75.75 0 0 1-.75-.75V1.75a.75.75 0 0 1 1.5 0Zm14.28 2.53-5.25 5.25a.75.75 0 0 1-1.06 0L7 7.06 4.28 9.78a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042l3.25-3.25a.75.75 0 0 1 1.06 0L10 7.94l4.72-4.72a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042Z" />
                          </svg>
                          GitHub Analytics
                        </h3>

                        <GitHubAnalytics
                          user={user}
                          languages={languages}
                          activityPoints={activityPoints}
                          repoCount={repos.length}
                        />

                        {/* Contribution Snake Grid matching frames 00:09-00:15 */}
                        <div className="pt-2">
                          <ContributionSnake />
                        </div>
                      </section>

                      <hr className="border-[#d0d7de]" />

                      {/* 7. Expandable Connect & Explore Section matching "Donate / Support" placement */}
                      <section className="space-y-3">
                        <h3 className="flex items-center gap-2 text-xl font-semibold text-[#1f2328]">
                          Connect &amp; Explore
                        </h3>
                        <details className="group">
                          <summary className="cursor-pointer list-none text-sm font-medium text-[#1f2328] hover:text-[#0969da]">
                            <span className="inline-flex items-center gap-1.5">
                              <span
                                className="inline-block text-[11px] transition-transform group-open:rotate-90"
                                aria-hidden="true"
                              >
                                ▸
                              </span>
                              Click here
                            </span>
                          </summary>
                          <div className="mt-3 space-y-2 rounded-md border border-[#d0d7de] bg-[#f6f8fa] p-4 text-sm text-[#1f2328]">
                            <p className="text-[#57606a]">
                              Currently exploring: {LEARNING_ITEMS.join(' · ')}.
                            </p>
                            <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                              {SAM_LINKS.map((link) => (
                                <li key={link.href}>
                                  <a
                                    href={link.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="font-medium text-[#0969da] hover:underline"
                                  >
                                    {link.label}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </details>

                        {/* Closing italic quote matching video */}
                        <div className="space-y-3 pt-4 text-center">
                          <p className="text-sm italic text-[#1f2328]">
                            &ldquo;Build quietly. Let the repositories make the noise.&rdquo;
                          </p>
                          <a
                            href={PROFILE_URL}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center rounded-full border border-[#d0d7de] p-2 text-[#1f2328] transition-colors hover:bg-[#f6f8fa]"
                            aria-label="Open Sam Davis Henry R GitHub Profile"
                          >
                            <svg viewBox="0 0 16 16" className="h-5 w-5 fill-[#0969da]" aria-hidden="true">
                              <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
                            </svg>
                          </a>
                        </div>
                      </section>
                    </div>
                  )}
                </section>

                {/* Pinned Repositories 2-Column Grid matching frames 00:14-00:16 */}
                <section id="pinned" className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[16px] font-medium text-[#1f2328]">Pinned</h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('repositories')}
                      className="cursor-pointer text-xs text-[#656d76] hover:text-[#0969da]"
                    >
                      View all repositories
                    </button>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    {pinnedRepos.map((repo) => (
                      <article
                        key={repo.name}
                        className="flex flex-col justify-between rounded-md border border-[#d0d7de] bg-white p-4 transition-colors hover:border-[#8c959f]"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <svg
                              viewBox="0 0 16 16"
                              className="h-4 w-4 shrink-0 fill-[#656d76]"
                              aria-hidden="true"
                            >
                              <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z" />
                            </svg>
                            <a
                              href={repo.href}
                              target="_blank"
                              rel="noreferrer"
                              className="truncate text-sm font-semibold text-[#0969da] hover:underline"
                            >
                              {repo.name}
                            </a>
                          </div>
                          <p className="text-xs leading-relaxed text-[#656d76]">
                            {repo.description}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center gap-4 text-xs text-[#656d76] tabular-nums">
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className="h-3 w-3 rounded-full"
                              style={{ backgroundColor: repo.languageColor }}
                              aria-hidden="true"
                            />
                            {repo.language}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            ☆ {repo.stars}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            ⑂ {repo.forks}
                          </span>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              </>
            )}

            {activeTab === 'repositories' && (
              <section className="space-y-4">
                <div className="flex flex-col gap-3 border-b border-[#d0d7de] pb-4 sm:flex-row sm:items-center sm:justify-between">
                  <input
                    type="search"
                    value={repoQuery}
                    onChange={(e) => setRepoQuery(e.target.value)}
                    placeholder="Find a repository..."
                    className="w-full rounded-md border border-[#d0d7de] bg-white px-3 py-1.5 text-sm text-[#1f2328] placeholder-[#656d76] focus:border-[#0969da] focus:outline-none sm:max-w-sm"
                  />
                  <span className="text-xs text-[#656d76] tabular-nums">
                    Showing {filteredRepos.length} of {repos.length} repositories
                  </span>
                </div>

                <div className="divide-y divide-[#d0d7de]">
                  {filteredRepos.map((repo) => (
                    <article key={repo.name} className="space-y-2 py-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={repo.href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-lg font-semibold text-[#0969da] hover:underline"
                        >
                          {repo.name}
                        </a>
                        <span className="text-xs text-[#656d76]">· Public</span>
                      </div>
                      <p className="max-w-2xl text-sm text-[#656d76]">{repo.description}</p>
                      <div className="flex items-center gap-4 pt-1 text-xs text-[#656d76] tabular-nums">
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className="h-3 w-3 rounded-full"
                            style={{ backgroundColor: repo.languageColor }}
                            aria-hidden="true"
                          />
                          {repo.language}
                        </span>
                        <span>☆ {repo.stars}</span>
                        <span>⑂ {repo.forks}</span>
                      </div>
                    </article>
                  ))}
                  {filteredRepos.length === 0 ? (
                    <p className="py-10 text-center text-sm text-[#656d76]">
                      No repositories match &ldquo;{repoQuery}&rdquo;.
                    </p>
                  ) : null}
                </div>
              </section>
            )}

            {activeTab === 'projects' && (
              <section className="rounded-md border border-[#d0d7de] bg-white p-10 text-center">
                <h2 className="text-lg font-semibold text-[#1f2328]">Featured Missions</h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#656d76]">
                  Explore JACK (Mobile AI), RepotechBot (Python + SQLite), and SDH-GPT directly in
                  the Overview or Repositories tabs.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('overview')}
                  className="mt-4 cursor-pointer rounded-md border border-[#d0d7de] bg-[#f6f8fa] px-4 py-1.5 text-sm font-medium text-[#1f2328] hover:bg-[#f3f4f6]"
                >
                  Back to Overview
                </button>
              </section>
            )}

            {activeTab === 'packages' && (
              <section className="rounded-md border border-[#d0d7de] bg-white p-10 text-center">
                <h2 className="text-lg font-semibold text-[#1f2328]">No public packages yet</h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#656d76]">
                  Published containers and packages for {PROFILE_USERNAME} will appear here on
                  GitHub.
                </p>
              </section>
            )}

            {activeTab === 'stars' && (
              <section className="rounded-md border border-[#d0d7de] bg-white p-10 text-center">
                <h2 className="text-lg font-semibold text-[#1f2328]">Starred repositories</h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#656d76]">
                  Current total stars across public repositories:{' '}
                  <strong className="text-[#1f2328] tabular-nums">{displayStars}</strong>.
                </p>
                <a
                  href={`${PROFILE_URL}?tab=stars`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-block rounded-md border border-[#d0d7de] bg-[#f6f8fa] px-4 py-1.5 text-sm font-medium text-[#1f2328] hover:bg-[#f3f4f6]"
                >
                  View Stars on GitHub
                </a>
              </section>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
