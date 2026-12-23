import { Scene } from '../Scene'
import { Reveal } from '../Reveal'
import type { StageMode } from '../../hooks/useCinematic'
import { timeline } from '../../data/content'

export function Experience({ mode }: { mode: StageMode }) {
  return (
    <Scene
      id="experience"
      index={2}
      mode={mode}
      title="Experience, told without embellishment."
      intro="Roles, dates and responsibilities sourced directly from my resume. My internship organisation is kept as an explicit placeholder rather than invented."
    >
      <ol className="relative space-y-6 border-l border-white/12 pl-6 md:space-y-8 md:pl-10">
        {timeline.map((entry, index) => (
          <li key={`${entry.role}-${index}`} className="relative">
            <span
              className="absolute top-7 -left-[1.6rem] h-2.5 w-2.5 rounded-full border border-crimson-bright/70 bg-void md:-left-[2.72rem]"
              aria-hidden
            />
            <Reveal delay={index * 0.06}>
              <article className="panel panel-hover p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[0.6rem] tracking-[0.18em] uppercase text-ash">
                    {entry.date}
                  </span>
                  <span className="tag border-crimson/30 text-crimson-bright/90">{entry.kind}</span>
                </div>

                <h3 className="mt-4 font-display text-[1.55rem] leading-tight tracking-tight text-bone">
                  {entry.role}
                </h3>

                {entry.placeholder ? (
                  <p className="mt-2 inline-flex rounded-md border border-dashed border-white/25 px-2 py-1 font-mono text-[0.68rem] text-ash">
                    {entry.organisation}
                  </p>
                ) : (
                  <p className="mt-2 text-[0.88rem] text-ash">{entry.organisation}</p>
                )}

                <h4 className="mt-6 font-mono text-[0.58rem] tracking-[0.2em] uppercase text-ash-dim">
                  {entry.subhead}
                </h4>
                <ul className="mt-3 space-y-2">
                  {entry.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[0.88rem] leading-relaxed text-ash">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-crimson-bright/80" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Scene>
  )
}
