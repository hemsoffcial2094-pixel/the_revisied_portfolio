import { ArrowUp, FileText, Github, Linkedin, Mail } from 'lucide-react'
import { navItems, profile } from '../data/content'

export function Footer() {
  const year = new Date().getFullYear()

  const backToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <footer className="relative z-10 border-t border-white/10 bg-void/80 backdrop-blur-xl">
      <div className="mx-auto max-w-[1240px] px-5 py-12 md:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_auto]">
          <div>
            <a href="#home" className="flex items-baseline gap-2" aria-label="Back to top">
              <span className="font-mono text-[0.6rem] tracking-[0.3em] text-crimson-bright">
                {profile.monogram}
              </span>
              <span className="font-mono text-[0.68rem] tracking-[0.2em] text-bone/85">
                {profile.wordmark}
              </span>
            </a>
            <p className="mt-3 max-w-xs text-[0.82rem] leading-relaxed text-ash">{profile.identity}</p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={profile.github.profile}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/12 bg-white/[0.03] text-bone/70 transition hover:border-white/30 hover:text-bone"
              >
                <Github size={14} aria-hidden />
              </a>
              <a
                href={profile.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/12 bg-white/[0.03] text-bone/70 transition hover:border-white/30 hover:text-bone"
              >
                <Linkedin size={14} aria-hidden />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send an email"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/12 bg-white/[0.03] text-bone/70 transition hover:border-white/30 hover:text-bone"
              >
                <Mail size={14} aria-hidden />
              </a>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="font-mono text-[0.54rem] tracking-[0.22em] uppercase text-ash-dim">Explore</h2>
            <ul className="mt-4 space-y-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-[0.82rem] text-ash transition hover:text-bone"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[0.54rem] tracking-[0.22em] uppercase text-ash-dim">
              Elsewhere
            </h2>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href={profile.github.repositories}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.82rem] text-ash transition hover:text-bone"
                >
                  Repositories
                </a>
              </li>
              <li>
                <a
                  href={profile.resume.pdf}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1.5 text-[0.82rem] text-ash transition hover:text-bone"
                >
                  <FileText size={11} aria-hidden />
                  Résumé (PDF)
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-[0.82rem] text-ash transition hover:text-bone"
                >
                  Email
                </a>
              </li>
            </ul>
          </div>

          <div className="md:text-right">
            <button
              type="button"
              onClick={backToTop}
              className="liquid-glass inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-bone/85 transition hover:text-bone"
            >
              <ArrowUp size={14} aria-hidden />
              <span className="font-mono text-[0.58rem] tracking-[0.18em] uppercase">Top</span>
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/8 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.58rem] tracking-[0.1em] text-ash-dim">
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono text-[0.58rem] tracking-[0.1em] text-ash-dim">
            Engineered with care &amp; AI-assisted systems.
          </p>
        </div>
      </div>
    </footer>
  )
}
