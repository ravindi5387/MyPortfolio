import type { GitHubRepo } from '../types'

const USER = 'ravindi5387'
const CACHE_KEY = 'ravindi-github-repositories-v1'
const CACHE_AGE = 30 * 60 * 1000

function readCache(): GitHubRepo[] | null {
  try {
    const cache = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null') as { time: number; repos: GitHubRepo[] } | null
    return cache && Date.now() - cache.time < CACHE_AGE ? cache.repos : null
  } catch { return null }
}

export async function getRepositories(force = false): Promise<GitHubRepo[]> {
  if (!force) {
    const cached = readCache()
    if (cached) return cached
  }
  const all: GitHubRepo[] = []
  let next: string | null = `https://api.github.com/users/${USER}/repos?per_page=100&sort=updated&type=owner`
  while (next) {
    const response: Response = await fetch(next, {
      headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
    })
    if (!response.ok) {
      if (response.status === 403 || response.status === 429) throw new Error('GitHub API rate limit reached. Please try again later.')
      throw new Error(`GitHub could not load repositories (${response.status}).`)
    }
    const page = await response.json() as GitHubRepo[]
    all.push(...page)
    const link = response.headers.get('Link')
    next = link?.split(',').map((part) => part.trim()).find((part) => part.endsWith('rel="next"'))?.match(/<([^>]+)>/)?.[1] ?? null
  }
  const visible = all.filter((repo) => !repo.private).sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at))
  try { localStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), repos: visible })) } catch { /* cache is optional */ }
  return visible
}

export async function getRepositoryDetails(repo: GitHubRepo) {
  const headers = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' }
  const [languages, readme] = await Promise.all([
    fetch(`https://api.github.com/repos/${repo.full_name}/languages`, { headers }).then((r) => r.ok ? r.json() as Promise<Record<string, number>> : {}),
    fetch(`https://api.github.com/repos/${repo.full_name}/readme`, { headers }).then(async (r) => {
      if (!r.ok) return ''
      const data = await r.json() as { content?: string; encoding?: string }
      return data.encoding === 'base64' && data.content ? atob(data.content.replace(/\n/g, '')) : ''
    }),
  ])
  return { languages: Object.keys(languages), readme }
}
