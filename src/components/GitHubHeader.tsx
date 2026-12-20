import { PROFILE_URL, PROFILE_USERNAME } from '../data/profile';

export type ProfileTab = 'overview' | 'repositories' | 'projects' | 'packages' | 'stars';

interface GitHubHeaderProps {
  activeTab: ProfileTab;
  onSelectTab: (tab: ProfileTab) => void;
  repoCount: number;
  starCount: number;
}

export function GitHubHeader({
  activeTab,
  onSelectTab,
  repoCount,
  starCount,
}: GitHubHeaderProps) {
  const tabs: Array<{ id: ProfileTab; label: string; count?: number }> = [
    { id: 'overview', label: 'Overview' },
    { id: 'repositories', label: 'Repositories', count: repoCount },
    { id: 'projects', label: 'Projects' },
    { id: 'packages', label: 'Packages' },
    { id: 'stars', label: 'Stars', count: starCount },
  ];

  return (
    <header className="w-full border-b border-[#d0d7de] bg-[#f6f8fa]">
      {/* Row 1: Crisp 3-zone bar matching GitHub profile chrome */}
      <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href={PROFILE_URL}
          target="_blank"
          rel="noreferrer"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-sm font-semibold text-[#1f2328] hover:opacity-80"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-7 w-7 fill-[#1f2328]"
            aria-hidden="true"
          >
            <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
          </svg>
          <span>{PROFILE_USERNAME}</span>
        </a>

        <nav className="hidden items-center gap-5 text-sm text-[#656d76] md:flex">
          <a href="#readme-card" className="whitespace-nowrap transition-colors hover:text-[#1f2328]">
            README
          </a>
          <a href="#analytics" className="whitespace-nowrap transition-colors hover:text-[#1f2328]">
            Analytics
          </a>
          <a href="#pinned" className="whitespace-nowrap transition-colors hover:text-[#1f2328]">
            Pinned
          </a>
        </nav>

        <a
          href={PROFILE_URL}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 whitespace-nowrap rounded-md border border-[#d0d7de] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1f2328] transition-colors hover:bg-[#f3f4f6]"
        >
          Open GitHub
        </a>
      </div>

      {/* Row 2: Authentic GitHub profile navigation tabs */}
      <div className="mx-auto max-w-[1280px] overflow-x-auto px-4 sm:px-6">
        <div className="flex items-center gap-1" role="tablist" aria-label="Profile sections">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectTab(tab.id)}
                className={`relative flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap px-3 py-2.5 text-sm transition-colors ${
                  isActive
                    ? 'font-semibold text-[#1f2328]'
                    : 'font-normal text-[#656d76] hover:text-[#1f2328]'
                }`}
              >
                <span>{tab.label}</span>
                {typeof tab.count === 'number' ? (
                  <span className="text-xs text-[#656d76] tabular-nums">({tab.count})</span>
                ) : null}
                {isActive ? (
                  <span
                    className="absolute right-1 bottom-0 left-1 h-[2px] rounded-full bg-[#fd8c73]"
                    aria-hidden="true"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
