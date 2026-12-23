import * as THREE from 'three'
import type { MediaEntry } from '../data/media'

/**
 * Lazily-owned <video> elements for the WebGL stage.
 *
 * Only the clips near the current scene are ever created or playing, so the browser
 * never decodes ten 1080p streams at once. Elements live in a 2x2px holder so the
 * browser keeps painting frames (a `display:none` video is throttled or frozen).
 */
export type MediaSlot = {
  index: number
  el: HTMLVideoElement
  texture: THREE.VideoTexture | null
  attached: boolean
  failed: boolean
}

type AttachHandler = (slot: MediaSlot) => void
type ReleaseHandler = (index: number) => void

export class MediaPool {
  private slots = new Map<number, MediaSlot>()
  private wants: number[] = []
  private disposed = false
  private muted = true

  constructor(
    private holder: HTMLElement,
    private media: MediaEntry[],
    private onAttach: AttachHandler,
    private onRelease?: ReleaseHandler,
  ) {}

  has(index: number): boolean {
    return this.slots.has(index)
  }

  get(index: number): MediaSlot | undefined {
    return this.slots.get(index)
  }

  /** Create (once) and start the video for a scene index. */
  acquire(index: number): MediaSlot | undefined {
    if (this.disposed) return undefined
    const entry = this.media[index]
    if (!entry) return undefined

    let slot = this.slots.get(index)
    if (!slot) {
      const el = document.createElement('video')
      el.muted = this.muted
      el.loop = true
      el.playsInline = true
      el.preload = 'auto'
      el.setAttribute('aria-hidden', 'true')
      el.setAttribute('tabindex', '-1')
      el.disablePictureInPicture = true
      el.poster = entry.poster
      el.src = entry.video
      slot = { index, el, texture: null, attached: false, failed: false }

      el.addEventListener('loadeddata', () => this.attach(slot as MediaSlot))
      el.addEventListener('playing', () => this.attach(slot as MediaSlot))
      el.addEventListener('error', () => {
        if (slot) slot.failed = true
      })

      this.holder.appendChild(el)
      this.slots.set(index, slot)
      el.load()
    }

    void this.play(slot)
    return slot
  }

  private attach(slot: MediaSlot) {
    if (!slot || slot.attached || slot.failed || this.disposed) return
    if (!slot.el.videoWidth) return
    const texture = new THREE.VideoTexture(slot.el)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.minFilter = THREE.LinearFilter
    texture.magFilter = THREE.LinearFilter
    texture.generateMipmaps = false
    slot.texture = texture
    slot.attached = true
    this.onAttach(slot)
  }

  private async play(slot: MediaSlot) {
    if (this.disposed) return
    try {
      if (slot.el.paused) await slot.el.play()
    } catch {
      // Autoplay refused (or interrupted by a pause). The poster frame stays visible,
      // so there is never a black hole — the clip simply waits for a user gesture.
    }
  }

  /** Play exactly the requested indices, pause everything else, release far ones. */
  sync(active: number[], keep: number[]) {
    this.wants = active
    for (const index of active) this.acquire(index)
    for (const [index, slot] of this.slots) {
      if (active.includes(index)) continue
      if (!slot.el.paused) slot.el.pause()
      if (!keep.includes(index)) this.release(index)
    }
  }

  private release(index: number) {
    const slot = this.slots.get(index)
    if (!slot) return
    this.slots.delete(index)
    slot.texture?.dispose()
    slot.texture = null
    this.onRelease?.(index)
    const el = slot.el
    el.pause()
    el.removeAttribute('src')
    el.load()
    el.remove()
  }

  /** Resume playback after the user's play toggle. */
  resume() {
    for (const index of this.wants) {
      const slot = this.slots.get(index)
      if (slot) void this.play(slot)
    }
  }

  setMuted(muted: boolean) {
    this.muted = muted
    for (const slot of this.slots.values()) slot.el.muted = muted
  }

  pauseAll() {
    for (const slot of this.slots.values()) {
      if (!slot.el.paused) slot.el.pause()
    }
  }

  dispose() {
    this.disposed = true
    for (const index of [...this.slots.keys()]) this.release(index)
    this.slots.clear()
  }
}
