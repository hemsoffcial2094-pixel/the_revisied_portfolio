/**
 * VIDEO ASSET MANIFEST — the single place to change which clip belongs to which scene.
 *
 * The nine supplied clips were normalised into 1920x1080 / 24 fps / 6.0 s mp4s.
 * The `source` field records the exact uploaded filename each clip came from, so the
 * mapping can always be audited. Edit `clip` below to re-assign a scene.
 *
 * NOTE: nine clips were supplied for a ten-scene brief. Scene 10 therefore re-uses
 * `clip-01` as a deliberate closing bookend (a direct-gaze portrait that mirrors the
 * hero). Nothing is invented and no stock footage is substituted.
 */

export type MediaEntry = {
  /** DOM id of the scene this clip belongs to */
  id: string
  index: number
  label: string
  clip: string
  video: string
  poster: string
  duration: number
  aspect: number
  /** vertical framing bias, in viewport fractions (positive pushes the subject down) */
  biasY: number
  source: string
}

const CLIPS: Record<string, { file: string; source: string }> = {
  'clip-01': {
    file: 'clip-01',
    source: 'Woman_blinking_in_studio_1080p_20261023212625.mp4',
  },
  'clip-02': {
    file: 'clip-02',
    source: 'Woman_displaying_gold_earring_1080p_20261023212635.mp4',
  },
  'clip-03': {
    file: 'clip-03',
    source: 'Woman_walking_in_studio_1080p_20261023213440.mp4',
  },
  'clip-04': {
    file: 'clip-04',
    source: 'Woman_wearing_floral_blouse_1080p_20261023213215.mp4',
  },
  'clip-05': {
    file: 'clip-05',
    source: 'Woman_modeling_floral_blouse_1080p_20261023213333.mp4',
  },
  'clip-06': {
    file: 'clip-06',
    source: 'Woman_tilting_camera_down_necklace_20261023212919.mp4',
  },
  'clip-07': {
    file: 'clip-07',
    source: 'Woman_posing_in_studio_orbit_20261023212245.mp4',
  },
  'clip-08': {
    file: 'clip-08',
    source: 'Woman_smiling_in_close-up_1080p_20261023213123.mp4',
  },
  'clip-09': {
    file: 'clip-09',
    source: 'Woman_steps_forward_and_smiles_20261023214448.mp4',
  },
}

const ORDER: { id: string; label: string; clip: string; biasY?: number }[] = [
  { id: 'home', label: 'Hero', clip: 'clip-01', biasY: 0 },
  { id: 'about', label: 'About & Education', clip: 'clip-02', biasY: 0 },
  { id: 'experience', label: 'Experience & Internships', clip: 'clip-08', biasY: 0 },
  { id: 'skills', label: 'Technical Skills', clip: 'clip-04', biasY: 0 },
  { id: 'projects', label: 'Featured Projects', clip: 'clip-05', biasY: 0 },
  { id: 'case-studies', label: 'Case Studies', clip: 'clip-03', biasY: 0 },
  { id: 'github', label: 'GitHub & Coding Activity', clip: 'clip-06', biasY: 0 },
  { id: 'certifications', label: 'Certifications & Achievements', clip: 'clip-07', biasY: 0 },
  { id: 'learning', label: 'Learning & Beyond the Code', clip: 'clip-09', biasY: 0 },
  { id: 'contact', label: 'Resume & Contact', clip: 'clip-01', biasY: 0 },
]

export const MEDIA: MediaEntry[] = ORDER.map((entry, index) => ({
  id: entry.id,
  index,
  label: entry.label,
  clip: entry.clip,
  video: `/media/video/${CLIPS[entry.clip].file}.mp4`,
  poster: `/media/posters/${CLIPS[entry.clip].file}.jpg`,
  duration: 6,
  aspect: 16 / 9,
  biasY: entry.biasY ?? 0,
  source: CLIPS[entry.clip].source,
}))

export const mediaFor = (id: string): MediaEntry =>
  MEDIA.find((entry) => entry.id === id) ?? MEDIA[0]
