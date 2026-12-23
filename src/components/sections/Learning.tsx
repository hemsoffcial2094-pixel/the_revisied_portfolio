import { Scene } from '../Scene'
import { Reveal } from '../Reveal'
import type { StageMode } from '../../hooks/useCinematic'
import { beyond, learning } from '../../data/content'

export function Learning({ mode }: { mode: StageMode }) {
  return (
    <Scene
      id="learning"
      index={8}
      mode={mode}
      title="Still very much learning."
      intro="What I am actively working on right now, and the parts of me that exist outside a code editor."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {learning.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.05}>
            <article className="panel flex h-full flex-col p-6">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-[0.58rem] tracking-[0.22em] text-crimson-bright/80">
                  {item.index}
                </span>
                <span className="font-mono text-[0.54rem] tracking-[0.18em] uppercase text-ash-dim">
                  {item.state}
                </span>
              </div>
              <h3 className="mt-4 font-display text-[1.3rem] leading-tight text-bone">{item.title}</h3>
              <p className="mt-2.5 flex-1 text-[0.84rem] leading-relaxed text-ash">{item.body}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-14">
        <div className="flex items-center gap-3">
          <span className="eyebrow text-crimson-bright/80">Beyond the code</span>
          <span className="h-px flex-1 bg-white/10" aria-hidden />
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {beyond.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <div className="h-full border-t border-white/12 pt-4">
                <h3 className="font-display text-[1.2rem] leading-tight text-bone/95">{item.title}</h3>
                <p
                  className={`mt-2 text-[0.84rem] leading-relaxed ${
                    item.placeholder ? 'text-ash-dim italic' : 'text-ash'
                  }`}
                >
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Scene>
  )
}
