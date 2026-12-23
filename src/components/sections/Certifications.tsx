import { Award, BadgeCheck, GraduationCap } from 'lucide-react'
import { Scene } from '../Scene'
import { Reveal } from '../Reveal'
import type { StageMode } from '../../hooks/useCinematic'
import { certifications } from '../../data/content'

const ICONS = [BadgeCheck, Award, GraduationCap]

export function Certifications({ mode }: { mode: StageMode }) {
  return (
    <Scene
      id="certifications"
      index={7}
      mode={mode}
      title="Credentials, only when verifiable."
      intro="I do not publish certificates I cannot prove. These slots are structured and waiting for real credentials, issuers, dates and verification links."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {certifications.map((credential, index) => {
          const Icon = ICONS[index % ICONS.length]
          return (
            <Reveal key={credential.name} delay={index * 0.06}>
              <article className="panel flex h-full flex-col p-6">
                <Icon size={20} className="text-crimson-bright/80" aria-hidden />
                <h3 className="mt-5 font-display text-[1.3rem] leading-tight text-bone">
                  {credential.name}
                </h3>
                <p className="mt-2 font-mono text-[0.62rem] tracking-[0.1em] text-ash">
                  {credential.issuer} · {credential.date}
                </p>
                <p className="mt-4 flex-1 text-[0.83rem] leading-relaxed text-ash-dim">
                  {credential.body}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 rounded-md border border-dashed border-white/18 px-2.5 py-1.5 font-mono text-[0.56rem] tracking-[0.12em] uppercase text-ash-dim">
                  <span className="h-1 w-1 rounded-full bg-crimson-bright/70" aria-hidden />
                  Verification link pending
                </span>
              </article>
            </Reveal>
          )
        })}
      </div>

      <p className="mt-6 max-w-2xl font-mono text-[0.6rem] leading-relaxed tracking-[0.05em] text-ash-dim">
        Placeholders are intentional. Edit <span className="text-bone/70">src/data/content.ts</span> to
        replace them with real, verifiable credentials.
      </p>
    </Scene>
  )
}
