import { useEffect, useRef } from 'react'
import type { Stage } from '../lib/stage'
import { MEDIA } from '../data/media'
import type { StageMode } from '../hooks/useCinematic'
import { useMediaControls } from './MediaControls'

/**
 * Mounts the WebGL stage and wires exactly ONE ScrollTrigger to it. The trigger only
 * reports scroll position; the stage turns that position into camera depth, plane
 * opacity and which clips are allowed to decode.
 */
export function VideoStage({ mode }: { mode: StageMode }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const holderRef = useRef<HTMLDivElement | null>(null)
  const stageRef = useRef<Stage | null>(null)
  const { playing, muted } = useMediaControls()

  useEffect(() => {
    if (mode !== 'canvas') return
    const canvas = canvasRef.current
    const holder = holderRef.current
    if (!canvas || !holder) return

    // Three.js and GSAP are only downloaded by visitors who actually get the stage.
    let cancelled = false
    let cleanup: (() => void) | undefined

    void (async () => {
      const [{ createStage }, gsapModule, scrollTriggerModule] = await Promise.all([
        import('../lib/stage'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ])
      if (cancelled) return

      const gsap = gsapModule.gsap ?? gsapModule.default
      const ScrollTrigger = scrollTriggerModule.ScrollTrigger ?? scrollTriggerModule.default
      gsap.registerPlugin(ScrollTrigger)

      const stage = createStage(canvas, holder, MEDIA)
      stageRef.current = stage

      const scenes = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]'))
      stage.measure(scenes)
      stage.setScroll(window.scrollY)
      stage.start()

      const trigger = ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => stage.setScroll(self.scroll()),
        onRefresh: () => {
          stage.measure(scenes)
          stage.setScroll(window.scrollY)
        },
      })

      // Scenes change height when fonts load, the viewport resizes, or a filter changes.
      const resizeObserver = new ResizeObserver(() => {
        stage.measure(scenes)
        stage.setScroll(window.scrollY)
      })
      scenes.forEach((scene) => resizeObserver.observe(scene))

      // Web fonts land after first paint and change every section's height.
      void document.fonts?.ready.then(() => {
        if (cancelled) return
        stage.measure(scenes)
        stage.setScroll(window.scrollY)
      })

      // Read-only handle for manual verification: append ?debug to the URL.
      if (import.meta.env.DEV || window.location.search.includes('debug')) {
        ;(window as unknown as Record<string, unknown>).__cine = stage
      }

      cleanup = () => {
        trigger.kill()
        resizeObserver.disconnect()
        stage.dispose()
        stageRef.current = null
      }
    })()

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [mode])

  useEffect(() => {
    stageRef.current?.setPlaying(playing)
  }, [playing, mode])

  useEffect(() => {
    stageRef.current?.setMuted(muted)
  }, [muted, mode])

  if (mode !== 'canvas') return null

  return (
    <>
      <canvas ref={canvasRef} className="stage-canvas" aria-hidden="true" />
      <div className="stage-veil" aria-hidden="true" />
      <div ref={holderRef} className="stage-holder" aria-hidden="true" />
    </>
  )
}
