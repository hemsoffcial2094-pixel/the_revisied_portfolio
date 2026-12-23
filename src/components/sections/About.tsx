import { Scene } from '../Scene'
import { Reveal } from '../Reveal'
import type { StageMode } from '../../hooks/useCinematic'
import { aboutFacts, aboutParagraphs, profile, profileTerminal } from '../../data/content'

export function About({ mode }: { mode: StageMode }) {
  return (
    <Scene
      id="about"
      index={1}
      mode={mode}
      title="A developer shaped by curiosity and clean systems."
      intro="Computer science fundamentals, frontend craft, and a growing focus on secure backend work."
    >
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          <Reveal>
            <p className="max-w-2xl text-[1.02rem] leading-relaxed text-bone/90">{aboutParagraphs[0]}</p>
          </Reveal>
          <div className="mt-5 space-y-4">
            {aboutParagraphs.slice(1).map((paragraph) => (
              <Reveal key={paragraph.slice(0, 24)} delay={0.05}>
                <p className="max-w-2xl text-[0.95rem] leading-relaxed text-ash">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-9">
            <dl className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] sm:grid-cols-2">
              {aboutFacts.map((fact) => (
                <div key={fact.key} className="bg-void/80 px-5 py-4 backdrop-blur-sm">
                  <dt className="font-mono text-[0.58rem] tracking-[0.2em] uppercase text-ash-dim">
                    {fact.key}
                  </dt>
                  <dd className="mt-1.5 text-[0.86rem] leading-snug text-bone/90">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className="mt-8">
            <div className="flex items-center gap-2.5 font-mono text-[0.62rem] tracking-[0.16em] uppercase text-ash">
              <span className="h-1.5 w-1.5 rounded-full bg-crimson-bright" aria-hidden />
              Open for creative assignments &amp; collaborative learning
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="panel overflow-hidden">
            <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
              <span className="h-2 w-2 rounded-full bg-white/20" aria-hidden />
              <span className="h-2 w-2 rounded-full bg-white/20" aria-hidden />
              <span className="h-2 w-2 rounded-full bg-crimson/70" aria-hidden />
              <span className="ml-2 font-mono text-[0.6rem] tracking-[0.14em] text-ash-dim">
                {profile.firstName.toLowerCase()}@developer
              </span>
            </div>
            <div className="px-4 py-4">
              <p className="font-mono text-[0.68rem] text-ash-dim">
                <span className="text-crimson-bright">$</span> cat developer_profile.json
              </p>
              <pre className="mt-3 font-mono text-[0.7rem] leading-relaxed whitespace-pre-wrap break-words text-bone/80">
                <code>{profileTerminal}</code>
              </pre>
            </div>
          </div>
        </Reveal>
      </div>
    </Scene>
  )
}
