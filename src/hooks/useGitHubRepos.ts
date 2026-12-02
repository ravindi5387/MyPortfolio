import { useCallback, useEffect, useState } from 'react'
import { getRepositories } from '../services/githubService'
import type { GitHubRepo } from '../types'

export function useGitHubRepos() {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const load = useCallback(async (force = false) => {
    setLoading(true); setError('')
    try { setRepos(await getRepositories(force)) }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'Unable to load GitHub repositories.') }
    finally { setLoading(false) }
  }, [])
  useEffect(() => { void load() }, [load])
  return { repos, loading, error, retry: () => load(true) }
}
