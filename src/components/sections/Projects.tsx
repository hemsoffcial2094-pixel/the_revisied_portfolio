import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Scene } from '../Scene'
import type { StageMode } from '../../hooks/useCinematic'
import { projectFilters, projects } from '../../data/content'

const CATEGORY_LABEL: Record<string, string> = {
  web: 'Web',
  ai: 'AI & Vision',
  fullstack: 'Full-Stack',
}

export function Projects({ mode }: { mode: StageMode }) {
  const [filter, setFilter] = useState<string>('all')
  const reduced = useReducedMotion()

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  )

  return (
    <Scene
      id="projects"
      index={4}
      mode={mode}
      title="Things I have actually shipped."
      intro="Five projects, filterable by discipline. Repository and live links open in a new tab; work that is not public says so."
    >
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter projects by category"
      >
        {projectFilters.map((entry) => {
          const isActive = filter === entry.id
          return (
            <button
              key={entry.id}
              type="button"
              onClick={() => setFilter(entry.id)}
              aria-pressed={isActive}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-[0.62rem] tracking-[0.14em] uppercase transition ${
                isActive
                  ? 'border-bone bg-bone text-void'
                  : 'border-white/15 bg-white/[0.03] text-ash hover:border-white/35 hover:text-bone'
              }`}
            >
              {entry.label}
            </button>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length} project{visible.length === 1 ? '' : 's'} shown
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.article
              key={project.id}
              layout={!reduced}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: reduced ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="panel panel-hover group flex flex-col overflow-hidden"
            >
              <div className="relative flex h-28 items-end justify-between overflow-hidden border-b border-white/8 px-4 py-3">
                <div
                  className="absolute inset-0 bg-[radial-gradient(120%_140%_at_15%_0%,rgba(224,27,60,0.16),transparent_58%)]"
                  aria-hidden
                />
                <span className="mark-text relative text-[0.95rem] ease-out group-hover:text-white/10">
                  {project.mark}
                </span>
                <span className="relative font-mono text-[0.54rem] tracking-[0.18em] uppercase text-ash-dim">
                  {CATEGORY_LABEL[project.category]}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-[1.35rem] leading-tight tracking-tight text-bone">
                  {project.title}
                </h3>
                <p className="mt-2.5 flex-1 text-[0.85rem] leading-relaxed text-ash">
                  {project.summary}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[0.72rem] tracking-[0.08em] uppercase text-bone/85 underline-offset-4 transition hover:text-crimson-bright hover:underline"
                    >
                      {link.label}
                      <ArrowUpRight size={12} aria-hidden />
                    </a>
                  ))}
                  {project.note ? (
                    <span className="font-mono text-[0.62rem] leading-relaxed text-ash-dim">
                      {project.note}
                    </span>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </Scene>
  )
}
