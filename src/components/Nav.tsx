import { useEffect, useState } from 'react'
import { FileText, Menu, X } from 'lucide-react'
import { navItems, profile, sectionMeta } from '../data/content'

const sectionOrder = sectionMeta.map((section) => section.id as string)
const navIds = navItems.map((item) => item.id as string)

/** Scenes without their own nav link keep the nearest preceding link lit. */
function resolveActive(current: string): string {
  const index = sectionOrder.indexOf(current)
  for (let i = index; i >= 0; i -= 1) {
    if (navIds.includes(sectionOrder[i])) return sectionOrder[i]
  }
  return ''
}

export function Nav({ active }: { active: string }) {
  const [open, setOpen] = useState(false)
  const [lifted, setLifted] = useState(false)
  const current = resolveActive(active)

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-4 transition-[padding] duration-500 md:px-8 ${
          lifted ? 'pt-3' : 'pt-4 md:pt-6'
        }`}
      >
        <a
          href="#home"
          aria-label={`${profile.name} — back to the top`}
          className="liquid-glass group flex items-center gap-2.5 rounded-full px-3.5 py-2"
        >
          <span className="font-mono text-[0.6rem] tracking-[0.3em] text-crimson-bright">
            {profile.monogram}
          </span>
          <span className="hidden font-mono text-[0.66rem] tracking-[0.2em] text-bone/85 sm:inline">
            {profile.wordmark}
          </span>
        </a>

        <nav aria-label="Primary" className="liquid-glass nav-pill hidden lg:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="nav-link"
              data-active={current === item.id}
              aria-current={current === item.id ? 'true' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.resume.pdf}
            target="_blank"
            rel="noopener"
            className="btn btn-primary btn-small hidden sm:inline-flex"
          >
            <FileText size={13} aria-hidden />
            Résumé
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="liquid-glass grid h-10 w-10 place-items-center rounded-full text-bone lg:hidden"
          >
            {open ? <X size={17} aria-hidden /> : <Menu size={17} aria-hidden />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 z-40 lg:hidden"
        aria-label="Mobile navigation"
      >
        {/* Purely decorative dismiss surface — the real close controls are the header
            toggle and the Escape key, so this stays out of the accessibility tree. */}
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="absolute inset-0 h-full w-full cursor-default bg-void/85 backdrop-blur-xl"
        />
        <div className="relative mx-4 mt-24 overflow-hidden rounded-3xl border border-white/10 bg-void-2/90 p-6 backdrop-blur-2xl">
          <p className="eyebrow mb-5">Navigate</p>
          <ul className="space-y-1">
            {sectionMeta.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-3 rounded-xl px-2 py-2.5 transition hover:bg-white/5"
                >
                  <span className="font-mono text-[0.6rem] text-crimson-bright/80">{section.index}</span>
                  <span className="text-[0.95rem] text-bone/85">{section.title}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <a
              href={profile.resume.pdf}
              target="_blank"
              rel="noopener"
              onClick={() => setOpen(false)}
              className="btn btn-primary"
            >
              Résumé
            </a>
            <a href="#contact" onClick={() => setOpen(false)} className="btn btn-ghost">
              Contact
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
