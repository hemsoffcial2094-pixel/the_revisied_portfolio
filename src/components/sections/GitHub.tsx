import { useEffect, useState } from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import { Scene } from '../Scene'
import { Reveal } from '../Reveal'
import type { StageMode } from '../../hooks/useCinematic'
import { profile, type RepoCard } from '../../data/content'
import { fetchRepos } from '../../lib/github'

type State = {
  status: 'loading' | 'ready'
  source: 'api' | 'curated'
  repos: RepoCard[]
  message?: string
}

export function GitHub({ mode }: { mode: StageMode }) {
  const [state, setState] = useState<State>({ status: 'loading', source: 'api', repos: [] })

  useEffect(() => {
    const controller = new AbortController()
    fetchRepos(controller.signal)
      .then((result) => {
        setState({ status: 'ready', source: result.source, repos: result.repos, message: result.message })
      })
      .catch(() => {
        /* aborted on unmount — nothing to report */
      })
    return () => controller.abort()
  }, [])

  return (
    <Scene
      id="github"
      index={6}
      mode={mode}
      title="Public work, fetched live."
      intro="Repositories come from my GitHub profile in real time. When the API rate-limits me, the verified list below is shown instead — no invented contribution graphs."
    >
      <div className="grid gap-6 lg:grid-cols-[300px_1fr] lg:gap-8">
        <Reveal>
          <aside className="panel h-full p-6">
            <img
              src={profile.github.avatar}
              alt={`GitHub avatar of ${profile.name}`}
              width={64}
              height={64}
              loading="lazy"
              className="h-16 w-16 rounded-full border border-white/15 object-cover"
            />
            <h3 className="mt-4 font-display text-[1.4rem] leading-tight text-bone">{profile.name}</h3>
            <p className="font-mono text-[0.68rem] tracking-[0.08em] text-crimson-bright/90">
              @{profile.github.username}
            </p>
            <p className="mt-3 text-[0.84rem] leading-relaxed text-ash">{profile.github.bio}</p>

            <div className="mt-5 flex flex-col gap-2">
              <a
                href={profile.github.profile}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-small"
              >
                <Github size={13} aria-hidden />
                View profile
              </a>
              <a
                href={profile.github.repositories}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-small"
              >
                All repositories
              </a>
            </div>

            <p className="mt-5 border-t border-white/8 pt-4 font-mono text-[0.58rem] leading-relaxed tracking-[0.06em] text-ash-dim">
              {state.status === 'loading'
                ? 'Fetching repositories…'
                : state.source === 'api'
                  ? 'Source: GitHub REST API, live.'
                  : 'Source: verified static list (GitHub API unavailable).'}
            </p>
          </aside>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2">
          {state.status === 'loading'
            ? Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="panel animate-pulse p-5"
                  aria-hidden
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  <span className="block h-3 w-24 rounded bg-white/10" />
                  <span className="mt-3 block h-2.5 w-full rounded bg-white/8" />
                  <span className="mt-2 block h-2.5 w-2/3 rounded bg-white/8" />
                </div>
              ))
            : state.repos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel panel-hover group flex flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-mono text-[0.78rem] text-bone/90">{repo.name}</span>
                      <ArrowUpRight
                        size={13}
                        aria-hidden
                        className="mt-0.5 shrink-0 text-ash-dim transition group-hover:text-crimson-bright"
                      />
                    </div>
                    <p className="mt-2.5 text-[0.8rem] leading-relaxed text-ash">{repo.description}</p>
                  </div>
                  <p className="mt-4 flex items-center gap-2 font-mono text-[0.58rem] tracking-[0.12em] uppercase text-ash-dim">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: repo.languageColor }}
                      aria-hidden
                    />
                    {repo.language}
                  </p>
                </a>
              ))}
        </div>
      </div>

      {state.status === 'ready' && state.message ? (
        <p className="mt-4 font-mono text-[0.58rem] tracking-[0.06em] text-ash-dim">
          Live fetch failed ({state.message}) — showing verified repositories.
        </p>
      ) : null}
    </Scene>
  )
}
