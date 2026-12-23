import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'

type MediaControlsValue = {
  playing: boolean
  muted: boolean
  togglePlay: () => void
  toggleMute: () => void
}

const MediaControlsContext = createContext<MediaControlsValue | null>(null)

export function useMediaControls(): MediaControlsValue {
  const value = useContext(MediaControlsContext)
  if (!value) throw new Error('useMediaControls must be used inside <MediaControlsProvider>')
  return value
}

export function MediaControlsProvider({ children }: { children: ReactNode }) {
  // Clips autoplay muted (browsers require it); the visitor can opt into sound.
  const [playing, setPlaying] = useState(true)
  const [muted, setMuted] = useState(true)

  const value = useMemo<MediaControlsValue>(
    () => ({
      playing,
      muted,
      togglePlay: () => setPlaying((current) => !current),
      toggleMute: () => setMuted((current) => !current),
    }),
    [playing, muted],
  )

  return <MediaControlsContext.Provider value={value}>{children}</MediaControlsContext.Provider>
}

export function MediaControls({ visible }: { visible: boolean }) {
  const { playing, muted, togglePlay, toggleMute } = useMediaControls()

  if (!visible) return null

  return (
    <div className="liquid-glass fixed right-4 bottom-4 z-40 flex items-center gap-1 rounded-full p-1.5 md:right-6 md:bottom-6">
      <button
        type="button"
        onClick={toggleMute}
        aria-pressed={!muted}
        aria-label={muted ? 'Turn film sound on' : 'Mute film sound'}
        title={muted ? 'Turn sound on' : 'Mute'}
        className="grid h-9 w-9 place-items-center rounded-full text-bone/80 transition hover:bg-white/10 hover:text-bone"
      >
        {muted ? <VolumeX size={15} aria-hidden /> : <Volume2 size={15} aria-hidden />}
      </button>
      <span className="h-4 w-px bg-white/15" aria-hidden />
      <button
        type="button"
        onClick={togglePlay}
        aria-pressed={!playing}
        aria-label={playing ? 'Pause background video' : 'Play background video'}
        title={playing ? 'Pause video' : 'Play video'}
        className="grid h-9 w-9 place-items-center rounded-full text-bone/80 transition hover:bg-white/10 hover:text-bone"
      >
        {playing ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden />}
      </button>
    </div>
  )
}
