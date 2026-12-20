export interface PinnedRepo {
  name: string;
  description: string;
  language: string;
  languageColor: string;
  stars: number;
  forks: number;
  href: string;
  isPublic?: boolean;
}

export interface GitHubUserSummary {
  name: string;
  login: string;
  bio: string;
  followers: number | null;
  following: number | null;
  publicRepos: number | null;
  totalStars: number | null;
  createdAt: string | null;
  avatarUrl: string | null;
  location: string | null;
  blog: string | null;
  source: 'live' | 'readme';
}

export interface LanguageSlice {
  name: string;
  percent: number;
  color: string;
}

export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  Markdown: '#083fa1',
  SVG: '#ff9900',
  SQLite: '#0f80cc',
  Bun: '#fbf0df',
};

export const PROFILE_USERNAME = 'samdavistwo-png';
export const PROFILE_URL = `https://github.com/${PROFILE_USERNAME}`;
export const DISCORD_URL = 'https://discord.gg/RH5Em79G';
export const LINKEDIN_URL =
  'https://www.linkedin.com/in/sam-davis-henry-r-11128b376?utm_source=share_via&utm_content=profile&utm_medium=member_android';

export const SAM_LINKS = [
  { label: 'github.com/samdavistwo-png', href: PROFILE_URL, icon: 'github' as const },
  { label: 'discord.gg/RH5Em79G', href: DISCORD_URL, icon: 'discord' as const },
  {
    label: 'linkedin.com/in/sam-davis-henry-r',
    href: LINKEDIN_URL,
    icon: 'linkedin' as const,
  },
  {
    label: 'creating-a-jarvis-on-mobile-is-possible',
    href: `${PROFILE_URL}/creating-a-jarvis-on-mobile-is-possible`,
    icon: 'link' as const,
  },
  {
    label: 'repotech-telegram-bot',
    href: `${PROFILE_URL}/repotech-telegram-bot`,
    icon: 'link' as const,
  },
  { label: 'SDH-GPT', href: `${PROFILE_URL}/SDH-GPT`, icon: 'link' as const },
];

export const DEFAULT_PINNED_REPOS: PinnedRepo[] = [
  {
    name: 'creating-a-jarvis-on-mobile-is-possible',
    description:
      'A mobile-friendly AI assistant experiment (JACK) with English/Tamil voice interaction, user-taught commands, app/site automation, and human-approved extensions.',
    language: 'TypeScript',
    languageColor: '#3178c6',
    stars: 0,
    forks: 0,
    href: `${PROFILE_URL}/creating-a-jarvis-on-mobile-is-possible`,
    isPublic: true,
  },
  {
    name: 'repotech-telegram-bot',
    description:
      'A Telegram bot project with coin balances, referrals, daily rewards, transfers, an admin interface, and SQLite-backed data.',
    language: 'Python',
    languageColor: '#3572A5',
    stars: 0,
    forks: 0,
    href: `${PROFILE_URL}/repotech-telegram-bot`,
    isPublic: true,
  },
  {
    name: 'SDH-GPT',
    description:
      'An early-stage AI-related project. More documentation will be added as the project develops.',
    language: 'Python',
    languageColor: '#3572A5',
    stars: 0,
    forks: 0,
    href: `${PROFILE_URL}/SDH-GPT`,
    isPublic: true,
  },
  {
    name: 'samdavistwo-png',
    description:
      'GitHub profile README repository with animated cyber terminal SVG banner, hero visual, and contribution snake workflow.',
    language: 'TypeScript',
    languageColor: '#3178c6',
    stars: 0,
    forks: 0,
    href: `${PROFILE_URL}/samdavistwo-png`,
    isPublic: true,
  },
];

export const FALLBACK_LANGUAGES: LanguageSlice[] = [
  { name: 'TypeScript', percent: 38, color: '#3178c6' },
  { name: 'Python', percent: 32, color: '#3572A5' },
  { name: 'React / HTML', percent: 18, color: '#e34c26' },
  { name: 'Shell / Linux', percent: 12, color: '#89e051' },
];

export const README_TECH_DETAILS = [
  {
    title: 'TypeScript, React, Bun',
    detail: 'used by the JACK mobile assistant project.',
  },
  {
    title: 'Python, SQLite, Telegram bot development',
    detail: 'used by RepotechBot.',
  },
  {
    title: 'Linux, Git, GitHub',
    detail: 'part of my ongoing development and security-learning workflow.',
  },
];

export const PURPOSE_ITEMS = [
  'Cybersecurity fundamentals and responsible testing',
  'Linux, networking, and system security learning',
  'AI assistants and practical automation experiments',
  'Clear notes, reproducible findings, and remediation-first thinking',
];

export const LEARNING_ITEMS = [
  'cybersecurity fundamentals',
  'Linux and networking',
  'AI assistants and automation',
  'application behaviour and security',
  'building and documenting practical projects',
];

export const ACHIEVEMENTS = [
  { label: 'Builder', detail: 'JACK Mobile AI', color: '#0ea5e9', bg: '#e0f2fe', glyph: '⚡' },
  { label: 'Bot Dev', detail: 'RepotechBot', color: '#8b5cf6', bg: '#ede9fe', glyph: '🤖' },
  { label: 'Cyber', detail: 'Responsible Testing', color: '#10b981', bg: '#d1fae5', glyph: '🛡' },
];

export const UPDATED_README_MARKDOWN = `<div align="center">

<img src="./assets/sam-cyber-hero.gif" width="100%" alt="Animated neon cyber mask hero for Sam Davis Henry R" />

<br />

[![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&duration=2600&pause=850&color=2EC4B6&center=true&vCenter=true&width=780&lines=I'm+Sam+Davis+Henry+R;IT+Student+%7C+Cybersecurity+Learner;AI+%7C+Automation+%7C+Linux+%7C+Builder;Learn.+Build.+Test+Responsibly.)](https://github.com/samdavistwo-png)

</div>

<table>
  <tr>
    <td width="68%" valign="top">
      <h3>Hello, I'm Sam</h3>
      <p>I'm <b>Sam Davis Henry R</b> — an Information Technology student exploring <b>Cybersecurity</b>, <b>AI-assisted tools</b>, <b>automation</b>, <b>Linux</b>, and mobile-first development.</p>
      <p><b>Security principle:</b> Observe → Understand → Test responsibly → Fix → Document. Only test systems you own or have explicit permission to assess.</p>
      <details>
        <summary><b>More about me</b></summary>
        <br />
        <ul>
          <li><b>TypeScript, React, Bun:</b> used by the JACK mobile assistant project.</li>
          <li><b>Python, SQLite, Telegram bot development:</b> used by RepotechBot.</li>
          <li><b>Linux, Git, GitHub:</b> ongoing development and security-learning workflow.</li>
        </ul>
      </details>
    </td>
    <td width="32%" align="center" valign="middle">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./assets/sdh-emblem-dark.gif" />
        <source media="(prefers-color-scheme: light)" srcset="./assets/sdh-emblem.gif" />
        <img src="./assets/sdh-emblem.gif" width="180" alt="Animated SDH cyber shield emblem" />
      </picture>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td width="68%" valign="top">
      <h3>My purpose</h3>
      <ul>
        <li>Cybersecurity fundamentals and responsible testing</li>
        <li>Linux, networking, and system security learning</li>
        <li>AI assistants and practical automation experiments</li>
        <li>Clear notes, reproducible findings, and remediation-first thinking</li>
      </ul>
      <p><sub>Sam Davis Henry R — Learn · Build · Secure</sub></p>
      <div align="center">
        <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=500&size=18&duration=2200&pause=700&color=2EC4B6&center=true&vCenter=true&width=360&lines=Nice+to+meet+you!;Build+quietly.+Ship+clearly." alt="Greeting typing animation" />
      </div>
    </td>
    <td width="32%" align="center" valign="middle">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./assets/cyber-node-dark.gif" />
        <source media="(prefers-color-scheme: light)" srcset="./assets/cyber-node.gif" />
        <img src="./assets/cyber-node.gif" width="235" alt="Animated hooded cyber developer workstation" />
      </picture>
    </td>
  </tr>
</table>

---

### GitHub Analytics

<div align="center">

<img height="170" src="https://github-readme-stats.vercel.app/api?username=samdavistwo-png&show_icons=true&theme=tokyonight&bg_color=0d1117&title_color=facc15&icon_color=38bdf8&text_color=e2e8f0&border_color=3b82f6" alt="My GitHub Stats" />
<img height="170" src="https://github-readme-stats.vercel.app/api/top-langs/?username=samdavistwo-png&layout=compact&theme=tokyonight&bg_color=0d1117&title_color=facc15&text_color=e2e8f0&border_color=3b82f6" alt="My Programming Languages" />

<br />

<img width="100%" src="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=samdavistwo-png&theme=tokyonight" alt="GitHub Contribution Profile Details" />

<br />

<img src="https://streak-stats.demolab.com/?user=samdavistwo-png&theme=tokyonight&background=0d1117&ring=3b82f6&fire=facc15&currStreakLabel=38bdf8&border=3b82f6" alt="GitHub Contribution Streak" />

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/samdavistwo-png/samdavistwo-png/output/github-contribution-grid-snake-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/samdavistwo-png/samdavistwo-png/output/github-contribution-grid-snake.svg" />
  <img alt="Animated contribution snake" src="https://raw.githubusercontent.com/samdavistwo-png/samdavistwo-png/output/github-contribution-grid-snake.svg" width="100%" />
</picture>

---

### Connect & Explore

<details>
  <summary><b>Click here</b></summary>
  <br />
  <ul>
    <li><a href="https://github.com/samdavistwo-png">GitHub Profile</a></li>
    <li><a href="https://discord.gg/RH5Em79G">Discord Server</a></li>
    <li><a href="https://www.linkedin.com/in/sam-davis-henry-r-11128b376?utm_source=share_via&utm_content=profile&utm_medium=member_android">LinkedIn Profile</a></li>
    <li><a href="https://github.com/samdavistwo-png/creating-a-jarvis-on-mobile-is-possible">MISSION 01 // JACK</a></li>
    <li><a href="https://github.com/samdavistwo-png/repotech-telegram-bot">MISSION 02 // Repotech Telegram Bot</a></li>
    <li><a href="https://github.com/samdavistwo-png/SDH-GPT">MISSION 03 // SDH-GPT</a></li>
  </ul>
</details>

<div align="center">

<a href="https://github.com/samdavistwo-png"><img src="https://img.shields.io/badge/GitHub-samdavistwo--png-181717?style=flat-square&logo=github" alt="GitHub" /></a>
<a href="https://discord.gg/RH5Em79G"><img src="https://img.shields.io/badge/Discord-Join-5865F2?style=flat-square&logo=discord&logoColor=white" alt="Discord" /></a>
<a href="https://www.linkedin.com/in/sam-davis-henry-r-11128b376?utm_source=share_via&utm_content=profile&utm_medium=member_android"><img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>

<br /><br />

*"Build quietly. Let the repositories make the noise."*

</div>
`;

export async function fetchGitHubProfileData(): Promise<{
  user: GitHubUserSummary;
  repos: PinnedRepo[];
  languages: LanguageSlice[];
  activityPoints: number[];
}> {
  const [userRes, reposRes, eventsRes] = await Promise.all([
    fetch(`https://api.github.com/users/${PROFILE_USERNAME}`),
    fetch(`https://api.github.com/users/${PROFILE_USERNAME}/repos?per_page=100&sort=updated`),
    fetch(`https://api.github.com/users/${PROFILE_USERNAME}/events/public?per_page=100`),
  ]);

  if (!userRes.ok) {
    throw new Error('GitHub API unavailable');
  }

  const userJson = (await userRes.json()) as {
    name?: string | null;
    login?: string;
    bio?: string | null;
    followers?: number;
    following?: number;
    public_repos?: number;
    created_at?: string;
    avatar_url?: string;
    location?: string | null;
    blog?: string | null;
  };

  const rawRepos = reposRes.ok
    ? ((await reposRes.json()) as Array<{
        name: string;
        description: string | null;
        language: string | null;
        stargazers_count: number;
        forks_count: number;
        html_url: string;
        private: boolean;
      }>)
    : [];

  const totalStars = rawRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

  // Build language share from real repo primary languages
  const langCount = new Map<string, number>();
  for (const repo of rawRepos) {
    if (repo.language) {
      langCount.set(repo.language, (langCount.get(repo.language) || 0) + 1);
    }
  }
  const totalLangRepos = Array.from(langCount.values()).reduce((a, b) => a + b, 0);
  const languages: LanguageSlice[] =
    totalLangRepos > 0
      ? Array.from(langCount.entries())
          .sort((a, b) => b[1] - a[1])
          .slice(0, 6)
          .map(([name, count]) => ({
            name,
            percent: Math.round((count / totalLangRepos) * 1000) / 10,
            color: LANGUAGE_COLORS[name] || '#64748b',
          }))
      : FALLBACK_LANGUAGES;

  const knownDescriptions = new Map(DEFAULT_PINNED_REPOS.map((r) => [r.name, r.description]));
  const featuredOrder = new Map(DEFAULT_PINNED_REPOS.map((r, i) => [r.name, i]));

  const repos: PinnedRepo[] =
    rawRepos.length > 0
      ? rawRepos
          .map((r) => {
            const rawDesc = r.description?.trim() || '';
            const isGeneric =
              !rawDesc || rawDesc.toLowerCase().includes('project created by portable');
            return {
              name: r.name,
              description: isGeneric
                ? knownDescriptions.get(r.name) ||
                  rawDesc ||
                  'Explore the source code and documentation on GitHub.'
                : rawDesc,
              language: r.language || 'Markdown',
              languageColor: LANGUAGE_COLORS[r.language || 'Markdown'] || '#64748b',
              stars: r.stargazers_count || 0,
              forks: r.forks_count || 0,
              href: r.html_url,
              isPublic: !r.private,
            };
          })
          .sort((a, b) => {
            if (b.stars !== a.stars) return b.stars - a.stars;
            const fa = featuredOrder.get(a.name) ?? 99;
            const fb = featuredOrder.get(b.name) ?? 99;
            return fa - fb;
          })
      : DEFAULT_PINNED_REPOS;

  // Bucket public events into 12 monthly activity points for the area chart
  const activityPoints = new Array<number>(12).fill(0);
  if (eventsRes.ok) {
    const events = (await eventsRes.json()) as Array<{ created_at?: string }>;
    const now = new Date();
    for (const ev of events) {
      if (!ev.created_at) continue;
      const d = new Date(ev.created_at);
      const monthsAgo =
        (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth());
      if (monthsAgo >= 0 && monthsAgo < 12) {
        activityPoints[11 - monthsAgo] += 1;
      }
    }
  }

  return {
    user: {
      name: userJson.name || 'Sam Davis Henry R',
      login: userJson.login || PROFILE_USERNAME,
      bio: userJson.bio || 'Learn. Build. Test Responsibly.',
      followers: typeof userJson.followers === 'number' ? userJson.followers : null,
      following: typeof userJson.following === 'number' ? userJson.following : null,
      publicRepos: typeof userJson.public_repos === 'number' ? userJson.public_repos : rawRepos.length,
      totalStars,
      createdAt: userJson.created_at || null,
      avatarUrl: userJson.avatar_url || null,
      location: userJson.location || null,
      blog: userJson.blog || null,
      source: 'live',
    },
    repos,
    languages,
    activityPoints,
  };
}
