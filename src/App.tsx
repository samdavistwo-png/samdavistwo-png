import { useEffect, useState } from 'react';
import { GitHubHeader, type ProfileTab } from './components/GitHubHeader';
import { CyberMaskHero } from './components/CyberMaskHero';
import { TypingLine } from './components/TypingLine';
import { GitHubAnalytics } from './components/GitHubAnalytics';
import { ContributionSnake } from './components/ContributionSnake';
import { AchievementBadges } from './components/AchievementBadges';
import {
  DEFAULT_PINNED_REPOS,
  DISCORD_URL,
  FALLBACK_LANGUAGES,
  LEARNING_ITEMS,
  LINKEDIN_URL,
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
                  {link.icon === 'discord' ? (
                    <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 fill-[#5865F2]" aria-hidden="true">
                      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
                    </svg>
                  ) : link.icon === 'linkedin' ? (
                    <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 fill-[#0A66C2]" aria-hidden="true">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
                    </svg>
                  ) : link.icon === 'github' ? (
                    <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0 fill-[#1f2328]" aria-hidden="true">
                      <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0 fill-[#656d76]" aria-hidden="true">
                      <path d="m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z" />
                    </svg>
                  )}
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

            {/* Achievements section with metallic hexagonal badges */}
            <div className="space-y-2.5 border-b border-[#d0d7de] pb-5">
              <h2 className="text-[15px] font-semibold text-[#1f2328]">Achievements</h2>
              <AchievementBadges />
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
                  <div className="flex items-center justify-between border-b border-[#eaeef2] bg-[#f6f8fa]/60 px-4 py-2 text-xs text-[#656d76]">
                    <div className="flex items-center gap-2 font-mono">
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-[#656d76]" aria-hidden="true">
                        <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                      </svg>
                      <span>
                        <span className="font-semibold text-[#1f2328]">{PROFILE_USERNAME}</span>
                        <span className="mx-1 text-[#8c959f]">/</span>
                        <span>README.md</span>
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowReadmeSource((prev) => !prev)}
                      className="cursor-pointer rounded border border-transparent px-2 py-0.5 text-xs font-medium text-[#57606a] transition-colors hover:border-[#d0d7de] hover:bg-white hover:text-[#1f2328]"
                    >
                      {showReadmeSource ? 'Rendered' : 'Raw'}
                    </button>
                  </div>

                  {showReadmeSource ? (
                    <pre className="max-h-[680px] overflow-auto border-t border-[#d0d7de] bg-[#f6f8fa] p-4 font-mono text-xs leading-relaxed text-[#1f2328]">
                      {UPDATED_README_MARKDOWN}
                    </pre>
                  ) : (
                    <div className="space-y-8 px-5 pt-5 pb-8 sm:px-7 sm:pt-6">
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
                            src="/assets/sdh-emblem.gif"
                            alt="Animated SDH cyber shield emblem"
                            className="h-44 w-44 object-contain"
                          />
                        </div>
                      </div>

                      {/* 4. My purpose + Right-Aligned Animated Hacker Workstation GIF */}
                      <div className="grid items-center gap-6 md:grid-cols-[1fr_240px]">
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
                            src="/assets/cyber-node.gif"
                            alt="Animated hooded cyber developer workstation"
                            className="h-auto w-60 max-w-full rounded-xl object-contain"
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

                        {/* Closing italic quote + social icons row */}
                        <div className="space-y-3 pt-4 text-center">
                          <p className="text-sm italic text-[#1f2328]">
                            &ldquo;Build quietly. Let the repositories make the noise.&rdquo;
                          </p>
                          <div className="flex items-center justify-center gap-3">
                            <a
                              href={PROFILE_URL}
                              target="_blank"
                              rel="noreferrer"
                              title="GitHub"
                              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d0d7de] text-[#1f2328] transition-colors hover:border-[#0969da] hover:bg-[#f6f8fa]"
                              aria-label="Open Sam Davis Henry R GitHub Profile"
                            >
                              <svg viewBox="0 0 16 16" className="h-4 w-4 fill-[#0969da]" aria-hidden="true">
                                <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
                              </svg>
                            </a>
                            <a
                              href={DISCORD_URL}
                              target="_blank"
                              rel="noreferrer"
                              title="Discord"
                              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d0d7de] text-[#5865F2] transition-colors hover:border-[#5865F2] hover:bg-[#f6f8fa]"
                              aria-label="Join Sam Davis Henry R on Discord"
                            >
                              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#5865F2]" aria-hidden="true">
                                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
                              </svg>
                            </a>
                            <a
                              href={LINKEDIN_URL}
                              target="_blank"
                              rel="noreferrer"
                              title="LinkedIn"
                              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d0d7de] text-[#0A66C2] transition-colors hover:border-[#0A66C2] hover:bg-[#f6f8fa]"
                              aria-label="Connect with Sam Davis Henry R on LinkedIn"
                            >
                              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#0A66C2]" aria-hidden="true">
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
                              </svg>
                            </a>
                          </div>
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
                            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-[#656d76]" aria-hidden="true">
                              <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.564.41l-3.097.45 2.24 2.184a.75.75 0 0 1 .216.664l-.528 3.084 2.769-1.456a.75.75 0 0 1 .698 0l2.77 1.456-.53-3.084a.75.75 0 0 1 .216-.664l2.24-2.183-3.096-.45a.75.75 0 0 1-.564-.41L8 2.694Z" />
                            </svg>
                            {repo.stars}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-[#656d76]" aria-hidden="true">
                              <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z" />
                            </svg>
                            {repo.forks}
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
                        <span className="inline-flex items-center gap-1">
                          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-[#656d76]" aria-hidden="true">
                            <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.564.41l-3.097.45 2.24 2.184a.75.75 0 0 1 .216.664l-.528 3.084 2.769-1.456a.75.75 0 0 1 .698 0l2.77 1.456-.53-3.084a.75.75 0 0 1 .216-.664l2.24-2.183-3.096-.45a.75.75 0 0 1-.564-.41L8 2.694Z" />
                          </svg>
                          {repo.stars}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-[#656d76]" aria-hidden="true">
                            <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z" />
                          </svg>
                          {repo.forks}
                        </span>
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
