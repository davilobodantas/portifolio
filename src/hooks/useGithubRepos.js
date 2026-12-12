import { useCallback, useEffect, useState } from 'react'

// Consome a API pública do GitHub: https://docs.github.com/rest/repos/repos#list-repositories-for-a-user
export default function useGithubRepos(user, limit = 6) {
  const [state, setState] = useState({ status: 'loading', repos: [] })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=${limit}`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub API respondeu ${res.status}`)
        return res.json()
      })
      .then((repos) => setState({ status: 'success', repos }))
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ status: 'error', repos: [] })
      })
    return () => controller.abort()
  }, [user, limit, attempt])

  const retry = useCallback(() => {
    setState({ status: 'loading', repos: [] })
    setAttempt((n) => n + 1)
  }, [])

  return { ...state, retry }
}
