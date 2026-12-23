import { useEffect, useRef, type ReactNode } from 'react'
import { MEDIA, type MediaEntry } from '../data/media'
import { useNearViewport, type StageMode } from '../hooks/useCinematic'
import { useMediaControls } from './MediaControls'

/**
 * Fallback media for a scene: the same supplied clip, presented as a plain CSS
 * background. Only mounted when the WebGL stage is not in use (reduced motion,
 * no WebGL, or a small screen), and only once the scene is close to the viewport.
 */
function LazySceneVideo({ entry }: { entry: MediaEntry }) {
  const { ref, near } = useNearViewport<HTMLDivElement>('320px')
  const { playing, muted } = useMediaControls()
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (!playing) {
      video.pause()
      return
    }
    void video.play().catch(() => {
      /* blocked autoplay: the poster frame stays, no black section */
    })
  }, [playing, near])

  return (
    <div className="scene-media" ref={ref} aria-hidden="true">
      {near ? (
        <video
          ref={videoRef}
          className="scene-video"
          src={entry.video}
          poster={entry.poster}
          muted={muted}
          loop
          playsInline
          preload="metadata"
          tabIndex={-1}
          disablePictureInPicture
        />
      ) : (
        <img src={entry.poster} alt="" loading="lazy" decoding="async" />
      )}
    </div>
  )
}

/** Renders the scene's supplied clip as a DOM background in fallback mode. */
export function SceneMedia({ index, mode }: { index: number; mode: StageMode }) {
  const entry = MEDIA[index]
  if (mode !== 'dom' || !entry) return null
  return <LazySceneVideo entry={entry} />
}

type SceneProps = {
  id: string
  index: number
  mode: StageMode
  title: string
  intro?: ReactNode
  eyebrow?: string
  headerExtra?: ReactNode
  children: ReactNode
  className?: string
}

export function Scene({
  id,
  index,
  mode,
  title,
  intro,
  eyebrow,
  headerExtra,
  children,
  className = '',
}: SceneProps) {
  const meta = MEDIA[index]

  return (
    <section
      id={id}
      data-scene={index}
      className={`scene ${className}`}
      aria-labelledby={`${id}-title`}
    >
      <SceneMedia index={index} mode={mode} />

      <div className="scene-shell">
        <header className="mb-10 max-w-3xl md:mb-16">
          <p className="eyebrow flex items-center gap-3">
            <span className="text-crimson-bright">{String(index).padStart(2, '0')}</span>
            <span className="h-px w-6 bg-white/25" aria-hidden />
            <span>{eyebrow ?? meta.label}</span>
          </p>
          <h2 id={`${id}-title`} className="section-title">
            {title}
          </h2>
          {intro ? <p className="lead mt-5">{intro}</p> : null}
          {headerExtra}
        </header>

        {children}
      </div>
    </section>
  )
}
