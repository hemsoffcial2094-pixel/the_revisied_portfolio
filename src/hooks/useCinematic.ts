import { useEffect, useRef, useState } from 'react'

export type StageMode = 'dom' | 'canvas'

const canUseWebGL = () => {
  try {
    const canvas = document.createElement('canvas')
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl')
    if (!gl) return false
    // A live context is also a leak if we never use it.
    const lose = (gl as WebGLRenderingContext).getExtension('WEBGL_lose_context')
    lose?.loseContext()
    return true
  } catch {
    return false
  }
}

/**
 * Decides between the WebGL scroll stage and the plain per-section DOM video fallback.
 * Reduced-motion users, devices without WebGL, and narrow/low-power phones get the
 * calmer, cheaper experience — with the same clips still visible.
 */
export function useStageMode(): StageMode {
  const [mode, setMode] = useState<StageMode>('dom')

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const smallScreen = window.matchMedia('(max-width: 640px)')

    const resolve = () => {
      if (reduced.matches) return setMode('dom')
      if (!canUseWebGL()) return setMode('dom')
      // Tiny viewports crop 16:9 footage so hard that the DOM fallback reads better.
      if (smallScreen.matches) return setMode('dom')
      return setMode('canvas')
    }

    resolve()
    reduced.addEventListener('change', resolve)
    smallScreen.addEventListener('change', resolve)
    return () => {
      reduced.removeEventListener('change', resolve)
      smallScreen.removeEventListener('change', resolve)
    }
  }, [])

  return mode
}

/** Tracks which scene is currently in the viewport, for nav highlighting and the rail. */
export function useActiveScene(ids: string[]): string {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element))
    if (!elements.length) return

    const visible = new Map<string, number>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }
        let bestId = active
        let bestRatio = 0
        for (const [id, ratio] of visible) {
          if (ratio > bestRatio) {
            bestRatio = ratio
            bestId = id
          }
        }
        if (bestRatio > 0) setActive(bestId)
      },
      { threshold: [0, 0.15, 0.35, 0.55, 0.75, 1], rootMargin: '-15% 0px -35% 0px' },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
    // `active` is intentionally not a dependency: it is only a stable fallback value.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join('|')])

  return active
}

/** Lazy-loads a video element only once its scene is near the viewport. */
export function useNearViewport<T extends HTMLElement>(rootMargin = '200px') {
  const ref = useRef<T | null>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || near) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true)
          observer.disconnect()
        }
      },
      { rootMargin },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [near, rootMargin])

  return { ref, near }
}
