import { Scene } from '../Scene'
import { Reveal } from '../Reveal'
import type { StageMode } from '../../hooks/useCinematic'
import { skillClusters, toolbox } from '../../data/content'

export function Skills({ mode }: { mode: StageMode }) {
  return (
    <Scene
      id="skills"
      index={3}
      mode={mode}
      title="The stack I actually reach for."
      intro="Set as type rather than progress bars — these are the languages, tools and practices that appear in my projects."
    >
      <div className="grid gap-x-12 gap-y-9 md:grid-cols-2">
        {skillClusters.map((cluster, index) => (
          <Reveal key={cluster.title} delay={index * 0.05}>
            <div className="border-t border-white/12 pt-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-[1.7rem] leading-none tracking-tight text-bone">
                  {cluster.title}
                </h3>
                <span className="font-mono text-[0.56rem] tracking-[0.2em] text-ash-dim">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="mt-2 text-[0.8rem] leading-relaxed text-ash-dim">{cluster.note}</p>
              <ul className="mt-4 text-[0.98rem] leading-relaxed text-bone/85">
                {cluster.items.map((item, itemIndex) => (
                  <li key={item} className="inline">
                    <span>{item}</span>
                    {itemIndex < cluster.items.length - 1 ? (
                      <span className="text-crimson-bright/70" aria-hidden>
                        {' · '}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12">
        <p className="eyebrow mb-4">Toolbox</p>
        <ul className="flex flex-wrap gap-2">
          {toolbox.map((tool) => (
            <li key={tool} className="chip">
              {tool}
            </li>
          ))}
        </ul>
      </Reveal>
    </Scene>
  )
}
