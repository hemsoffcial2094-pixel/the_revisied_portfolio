import { Scene } from '../Scene'
import { Reveal } from '../Reveal'
import type { StageMode } from '../../hooks/useCinematic'
import { caseStudies } from '../../data/content'

export function CaseStudies({ mode }: { mode: StageMode }) {
  return (
    <Scene
      id="case-studies"
      index={5}
      mode={mode}
      title="Three systems, up close."
      intro="Problem, approach, technology, the hard part, and what actually came out of it — with no invented metrics."
    >
      <div className="space-y-6">
        {caseStudies.map((study, index) => (
          <Reveal key={study.index} delay={index * 0.05}>
            <article className="panel p-6 md:p-9">
              <header>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[0.58rem] tracking-[0.22em] text-crimson-bright">
                    {study.index}
                  </span>
                  <span className="h-px flex-1 bg-white/10" aria-hidden />
                </div>
                <h3 className="mt-4 max-w-3xl font-display text-[1.6rem] leading-tight tracking-tight text-bone md:text-[2rem]">
                  {study.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {study.stack.map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>
              </header>

              <div className="mt-7 grid gap-x-10 gap-y-6 md:grid-cols-2">
                {study.blocks.map((block) => (
                  <div
                    key={block.label}
                    className={block.label === 'Outcome' ? 'md:col-span-2' : undefined}
                  >
                    <h4 className="font-mono text-[0.56rem] tracking-[0.22em] uppercase text-ash-dim">
                      {block.label}
                    </h4>
                    <p className="mt-2 max-w-2xl text-[0.88rem] leading-relaxed text-ash">
                      {block.body}
                    </p>
                  </div>
                ))}
              </div>

              {study.links?.length ? (
                <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/8 pt-5">
                  {study.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[0.66rem] tracking-[0.1em] text-bone/80 underline-offset-4 transition hover:text-crimson-bright hover:underline"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>
    </Scene>
  )
}
