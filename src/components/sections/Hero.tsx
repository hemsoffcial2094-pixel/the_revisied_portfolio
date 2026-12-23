import { ArrowDownRight, FileText, MousePointer2 } from 'lucide-react'
import { SceneMedia } from '../Scene'
import type { StageMode } from '../../hooks/useCinematic'
import { profile } from '../../data/content'

export function Hero({ mode }: { mode: StageMode }) {
  return (
    <section id="home" data-scene={0} className="scene min-h-[100svh]" aria-label="Introduction">
      <SceneMedia index={0} mode={mode} />
      <div className="scene-shell">
        <div className="flex min-h-[64svh] flex-col justify-center">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-10 bg-crimson-bright" aria-hidden />
            {profile.role}
          </p>

          <h1 className="display mt-6 text-[clamp(3.1rem,10.5vw,8.5rem)]">
            Hemalah
            <br />
            <span className="text-bone/65 italic">Selvaraj</span>
          </h1>

          <p className="lead mt-7 max-w-xl text-[0.98rem]">{profile.tagline}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">
              Explore my work
              <ArrowDownRight size={15} aria-hidden />
            </a>
            <a
              href={profile.resume.pdf}
              target="_blank"
              rel="noopener"
              className="btn btn-ghost"
            >
              <FileText size={14} aria-hidden />
              View résumé
            </a>
          </div>

          <div className="mt-11 flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.18em] uppercase text-ash">
              <span className="h-1.5 w-1.5 rounded-full bg-crimson-bright" aria-hidden />
              {profile.status}
            </span>
            <span className="font-mono text-[0.62rem] tracking-[0.18em] uppercase text-ash-dim">
              Python · JavaScript · React · AI · Cybersecurity
            </span>
          </div>
        </div>

        <a
          href="#about"
          className="mt-10 inline-flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.2em] uppercase text-ash-dim transition hover:text-bone"
        >
          <MousePointer2 size={12} aria-hidden />
          Scroll to move the camera in
        </a>
      </div>
    </section>
  )
}
