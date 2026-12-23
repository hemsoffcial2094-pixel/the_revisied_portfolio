import { curatedRepos, profile, type RepoCard } from '../data/content'

type ApiRepo = {
  name: string
  html_url: string
  description: string | null
  language: string | null
  fork: boolean
  archived: boolean
}

const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Java: '#b07219',
  C: '#555555',
  Shell: '#89e051',
}

export type ReposResult = {
  /** `api` = fetched live just now, `curated` = the verified list kept in content.ts */
  source: 'api' | 'curated'
  repos: RepoCard[]
  message?: string
}

/**
 * Fetches the real public repositories of the profile. There is no token here, so the
 * unauthenticated GitHub rate limit can be hit — in that case we fall back to the
 * hand-verified list and say so in the UI rather than inventing statistics.
 */
export async function fetchRepos(signal: AbortSignal): Promise<ReposResult> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${profile.github.username}/repos?sort=updated&per_page=8`,
      { signal, headers: { Accept: 'application/vnd.github+json' } },
    )

    if (!response.ok) {
      throw new Error(`GitHub API responded ${response.status}`)
    }

    const data = (await response.json()) as ApiRepo[]
    const repos: RepoCard[] = data
      .filter((repo) => !repo.fork && !repo.archived)
      .slice(0, 6)
      .map((repo) => ({
        name: repo.name,
        language: repo.language ?? 'Code',
        languageColor: LANGUAGE_COLORS[repo.language ?? ''] ?? '#8b8b8b',
        description: repo.description ?? 'No description provided.',
        href: repo.html_url,
      }))

    if (!repos.length) throw new Error('No public repositories returned')

    return { source: 'api', repos }
  } catch (error) {
    if ((error as Error).name === 'AbortError') throw error
    return {
      source: 'curated',
      repos: curatedRepos,
      message: (error as Error).message,
    }
  }
}
