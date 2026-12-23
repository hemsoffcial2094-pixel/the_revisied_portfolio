/**
 * Scroll-controlled cinematic stage.
 *
 * A perspective camera sits inside a corridor of video-textured planes. Every plane
 * belongs to one scene: scrolling through a scene pushes its clip toward the camera
 * (zoom in) while the next scene's clip emerges from depth. Scrolling up runs the very
 * same function backwards, so the camera genuinely reverses instead of replaying.
 *
 * Nothing animates on its own — every transform is a pure function of scroll position.
 */

import * as THREE from 'three'
import { MediaPool } from './mediaPool'
import type { MediaEntry } from '../data/media'

const FOCUS = 5
const FOV = 55
/** easing rate per second — higher is snappier */
const DAMPING = 9

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}

type Plane = THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>

export type StageDebug = {
  index: number
  local: number
  scrollY: number
  depths: number[]
  opacities: number[]
  videos: number
  bounds: { start: number; end: number }[]
}

export type Stage = {
  setScroll(y: number): void
  measure(elements: HTMLElement[]): void
  setPlaying(playing: boolean): void
  setMuted(muted: boolean): void
  start(): void
  stop(): void
  dispose(): void
  debug(): StageDebug
}

export function createStage(canvas: HTMLCanvasElement, holder: HTMLElement, media: MediaEntry[]): Stage {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    powerPreference: 'high-performance',
  })
  renderer.setClearColor(0x040405, 1)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 220)
  camera.position.set(0, 0, 0)

  const loader = new THREE.TextureLoader()
  const geometry = new THREE.PlaneGeometry(1, 1)
  const posters: (THREE.Texture | null)[] = media.map(() => null)
  const planes: Plane[] = media.map((entry, index) => {
    const material = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    })
    const mesh: Plane = new THREE.Mesh(geometry, material)
    mesh.position.set(0, 0, -FOCUS)
    mesh.visible = false
    mesh.renderOrder = index
    mesh.frustumCulled = false
    scene.add(mesh)
    loader.load(entry.poster, (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace
      texture.minFilter = THREE.LinearFilter
      texture.magFilter = THREE.LinearFilter
      texture.generateMipmaps = false
      posters[index] = texture
      // Never yank a live video texture off a plane that is currently showing one.
      if (material.map === null) {
        material.map = texture
        material.needsUpdate = true
      }
    })
    return mesh
  })

  // Fine dust in front of the corridor — the only thing that gives away how deep it is.
  const dustCount = 220
  const dustPos = new Float32Array(dustCount * 3)
  for (let i = 0; i < dustCount; i += 1) {
    dustPos[i * 3] = (Math.random() - 0.5) * 16
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 10
    dustPos[i * 3 + 2] = -Math.random() * 16 - 1
  }
  const dustGeo = new THREE.BufferGeometry()
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3))
  const dustMat = new THREE.PointsMaterial({
    color: 0xff6b83,
    size: 0.035,
    transparent: true,
    opacity: 0.42,
    depthTest: false,
    depthWrite: false,
    sizeAttenuation: true,
  })
  const dust = new THREE.Points(dustGeo, dustMat)
  dust.frustumCulled = false
  scene.add(dust)

  const pool = new MediaPool(
    holder,
    media,
    (slot) => {
      const plane = planes[slot.index]
      if (plane && slot.texture) {
        plane.material.map = slot.texture
        plane.material.needsUpdate = true
      }
    },
    // When a clip is released, put its still frame back so the plane is never blank.
    (index) => {
      const plane = planes[index]
      const poster = posters[index]
      if (plane && poster) {
        plane.material.map = poster
        plane.material.needsUpdate = true
      }
    },
  )

  let bounds: { start: number; end: number }[] = []
  let targetY = 0
  let currentY = 0
  let activeIndex = 0
  let local = 0
  let raf = 0
  let running = false
  let userPlaying = true
  let pointerX = 0
  let pointerY = 0
  let pointerSmoothX = 0
  let pointerSmoothY = 0
  const clock = new THREE.Clock()

  const updateScales = () => {
    const aspect = camera.aspect
    const viewH = 2 * Math.tan((FOV * Math.PI) / 360) * FOCUS
    const viewW = viewH * aspect
    planes.forEach((plane, index) => {
      const mediaAspect = media[index]?.aspect ?? 16 / 9
      const width = Math.max(viewW, viewH * mediaAspect)
      plane.scale.set(width, width / mediaAspect, 1)
    })
  }

  const resize = () => {
    const width = Math.max(1, canvas.clientWidth || window.innerWidth)
    const height = Math.max(1, canvas.clientHeight || window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    updateScales()
  }

  let lastElements: HTMLElement[] = []
  let lastSyncKey = ''
  let needsRender = true

  const locate = (y: number) => {
    if (!bounds.length) return { index: 0, local: 0 }
    let index = 0
    for (let i = 0; i < bounds.length; i += 1) {
      // 2px tolerance: sub-pixel offsets must not strand the camera in the previous scene.
      if (y >= bounds[i].start - 2) index = i
    }
    const box = bounds[index]
    const span = Math.max(1, box.end - box.start)
    return { index, local: clamp01((y - box.start) / span) }
  }

  const setPlane = (index: number, depth: number, opacity: number) => {
    const plane = planes[index]
    if (!plane) return
    plane.position.z = -depth
    plane.material.opacity = opacity
    plane.visible = opacity > 0.004
  }

  const applyScene = (y: number) => {
    const total = planes.length
    const found = locate(y)
    activeIndex = found.index
    local = found.local

    for (const plane of planes) {
      plane.visible = false
      plane.material.opacity = 0
    }

    if (activeIndex === total - 1) {
      // Final scene never fades out — there is nothing behind it to reveal.
      setPlane(activeIndex, FOCUS * (1 - 0.3 * smoothstep(0, 1, local)), 1)
    } else {
      setPlane(activeIndex, FOCUS * (1 - 0.74 * smoothstep(0, 1, local)), 1 - smoothstep(0.58, 0.96, local))
      setPlane(activeIndex + 1, FOCUS * (1 + 1.7 * (1 - local)), smoothstep(0.3, 0.88, local))
    }

    const g = total > 1 ? (activeIndex + local) / (total - 1) : 0
    pointerSmoothX += (pointerX - pointerSmoothX) * 0.06
    pointerSmoothY += (pointerY - pointerSmoothY) * 0.06
    camera.position.x = Math.sin(g * Math.PI * 2) * 0.12 + pointerSmoothX * 0.18
    camera.position.y = Math.cos(g * Math.PI * 1.5) * 0.07 + pointerSmoothY * 0.1
    camera.lookAt(pointerSmoothX * 0.35, pointerSmoothY * 0.25, -FOCUS)
    camera.rotation.z = Math.sin(g * Math.PI * 3) * 0.003
  }

  const syncVideos = () => {
    if (!running) return
    const total = planes.length
    const wantNext = activeIndex < total - 1 && local > 0.08
    const key = `${activeIndex}:${wantNext}:${userPlaying}`
    if (key === lastSyncKey) return
    lastSyncKey = key

    if (!userPlaying) {
      pool.pauseAll()
      return
    }

    const active = wantNext ? [activeIndex, activeIndex + 1] : [activeIndex]
    const keep = [activeIndex - 1, activeIndex, activeIndex + 1, activeIndex + 2]
    pool.sync(active, keep)
  }

  const frame = () => {
    raf = requestAnimationFrame(frame)
    if (!running) return

    // The window is the source of truth: a dropped scroll event or a programmatic
    // jump still lands the camera exactly where the visitor is.
    const liveScroll = window.scrollY
    if (liveScroll !== targetY) targetY = liveScroll

    // Time-based easing: identical feel at 30, 60 or 120 fps.
    const delta = Math.min(clock.getDelta(), 0.05)
    const factor = 1 - Math.exp(-delta * DAMPING)
    currentY += (targetY - currentY) * factor
    if (Math.abs(targetY - currentY) < 0.5) currentY = targetY
    const settled = currentY === targetY

    applyScene(currentY)
    syncVideos()

    const elapsed = clock.elapsedTime
    dust.position.x = Math.sin(elapsed * 0.06) * 0.5
    dust.position.y = Math.cos(elapsed * 0.045) * 0.3

    // Idle + paused + nothing moving: skip the GPU work entirely.
    if (settled && !userPlaying && !needsRender) return
    needsRender = false
    renderer.render(scene, camera)
  }

  /**
   * Document offset via the offsetParent chain. Unlike `rect.top + scrollY` this can
   * never mix two different scroll positions if the page moves mid-measurement.
   */
  const documentTop = (element: HTMLElement) => {
    let top = 0
    let node: HTMLElement | null = element
    while (node) {
      top += node.offsetTop
      node = node.offsetParent as HTMLElement | null
    }
    return top
  }

  const measure = (elements: HTMLElement[]) => {
    lastElements = elements
    bounds = elements.map((element) => {
      const top = documentTop(element)
      return { start: top, end: top + element.offsetHeight }
    })
    targetY = window.scrollY
    currentY = targetY
    needsRender = true
  }

  const onScroll = () => {
    targetY = window.scrollY
    needsRender = true
  }

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return
    pointerX = event.clientX / window.innerWidth - 0.5
    pointerY = event.clientY / window.innerHeight - 0.5
  }

  const onResize = () => {
    resize()
    if (lastElements.length) measure(lastElements)
    needsRender = true
  }

  const onVisibility = () => {
    if (document.hidden) {
      stop()
    } else {
      start()
    }
  }

  const setScroll = (y: number) => {
    targetY = y
    needsRender = true
  }

  const setPlaying = (playing: boolean) => {
    userPlaying = playing
    lastSyncKey = ''
    if (playing) {
      pool.resume()
    } else {
      pool.pauseAll()
    }
    needsRender = true
  }

  const setMuted = (muted: boolean) => {
    pool.setMuted(muted)
    needsRender = true
  }

  const start = () => {
    if (running) return
    running = true
    resize()
    lastSyncKey = ''
    if (userPlaying) pool.resume()
    needsRender = true
    clock.start()
    cancelAnimationFrame(raf)
    raf = requestAnimationFrame(frame)
  }

  const stop = () => {
    running = false
    cancelAnimationFrame(raf)
    pool.pauseAll()
  }

  const debug = (): StageDebug => ({
    index: activeIndex,
    local: Number(local.toFixed(3)),
    scrollY: Math.round(currentY),
    depths: planes.map((plane) => Number(Math.abs(plane.position.z).toFixed(2))),
    opacities: planes.map((plane) => Number(plane.material.opacity.toFixed(2))),
    videos: planes.filter((plane) => plane.material.map instanceof THREE.VideoTexture).length,
    bounds: bounds.map((box) => ({ start: Math.round(box.start), end: Math.round(box.end) })),
  })

  const dispose = () => {
    stop()
    window.removeEventListener('resize', onResize)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('pointermove', onPointerMove)
    document.removeEventListener('visibilitychange', onVisibility)
    pool.dispose()
    planes.forEach((plane) => {
      plane.material.map?.dispose()
      plane.material.dispose()
    })
    geometry.dispose()
    dustGeo.dispose()
    dustMat.dispose()
    renderer.dispose()
  }

  window.addEventListener('resize', onResize)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  document.addEventListener('visibilitychange', onVisibility)

  resize()

  return { setScroll, measure, setPlaying, setMuted, start, stop, dispose, debug }
}
