import { useEffect, useState } from 'react'
import { profile } from './data/profile'

export type Repo = {
  name: string
  description: string | null
  language: string | null
  stargazers_count: number
  pushed_at: string
  html_url: string
  homepage: string | null
  fork: boolean
}

const KEY = 'gh-repos-v1'
const TTL = 60 * 60 * 1000 // GitHub allows 60 anonymous requests an hour per visitor
let pending: Promise<Repo[]> | null = null

function readCache(): { at: number; repos: Repo[] } | null {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? 'null')
  } catch {
    return null
  }
}

async function load(): Promise<Repo[]> {
  const cached = readCache()
  if (cached && Date.now() - cached.at < TTL) return cached.repos
  try {
    const all: Repo[] = []
    for (let page = 1; page <= 5; page++) {
      const res = await fetch(`https://api.github.com/users/${profile.github}/repos?per_page=100&sort=pushed&page=${page}`)
      if (!res.ok) throw new Error(`GitHub ${res.status}`)
      const batch: Repo[] = await res.json()
      all.push(...batch)
      if (batch.length < 100) break
    }
    try {
      localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), repos: all }))
    } catch {
      /* storage can be unavailable */
    }
    return all
  } catch (error) {
    if (cached) return cached.repos
    throw error
  }
}

export function useRepos() {
  const [repos, setRepos] = useState<Repo[] | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let live = true
    pending ??= load()
    pending.then(
      (r) => live && setRepos(r),
      () => {
        pending = null
        if (live) setFailed(true)
      },
    )
    return () => {
      live = false
    }
  }, [])
  return { repos, failed }
}
