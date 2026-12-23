import { useEffect, useRef } from 'react'
import { sectionMeta } from '../data/content'

export function ProgressRail({ active }: { active: string }) {
  const lineRef = useRef<HTMLDivElement | null>(null)
  const fillRef = useRef<HTMLSpanElement | null>(null)
  const percentRef = useRef<HTMLSpanElement | null>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      if (lineRef.current) lineRef.current.style.transform = `scaleX(${progress})`
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${progress})`
      if (percentRef.current) {
        percentRef.current.textContent = String(Math.round(progress * 100)).padStart(2, '0')
      }
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-px bg-white/10" aria-hidden="true">
        <div
          ref={lineRef}
          className="h-full origin-left bg-crimson-bright"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <div
        className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
        aria-hidden="true"
      >
        <span className="font-mono text-[0.58rem] tracking-[0.2em] text-ash-dim">
          <span ref={percentRef}>00</span>
        </span>

        <div className="relative flex h-40 w-px flex-col justify-between bg-white/15">
          <span
            ref={fillRef}
            className="absolute inset-x-0 top-0 h-full origin-top bg-crimson-bright"
            style={{ transform: 'scaleY(0)' }}
          />
        </div>

        <span className="font-mono text-[0.58rem] tracking-[0.2em] text-ash-dim">100</span>
      </div>

      <nav
        aria-label="Section shortcuts"
        className="fixed top-1/2 right-8 z-40 hidden -translate-y-1/2 flex-col gap-2.5 xl:flex"
      >
        {sectionMeta.map((section) => {
          const isActive = section.id === active
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="group relative flex h-3 items-center justify-end"
              aria-label={`Go to ${section.title}`}
              aria-current={isActive ? 'true' : undefined}
            >
              <span className="pointer-events-none absolute right-6 rounded-md border border-white/10 bg-void-2/90 px-2 py-1 font-mono text-[0.58rem] tracking-[0.14em] whitespace-nowrap text-bone/85 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                {section.title}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-2.5 w-2.5 bg-crimson-bright'
                    : 'h-1.5 w-1.5 bg-white/25 group-hover:bg-white/60'
                }`}
              />
            </a>
          )
        })}
      </nav>
    </>
  )
}
