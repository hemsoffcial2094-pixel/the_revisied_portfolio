# Hemalah Selvaraj — Cinematic Video Portfolio

A scroll-driven, video-first developer portfolio. Ten full-screen scenes are rendered as a
Three.js corridor of video-textured planes; the camera moves **forward (zoom in) as you scroll
down** and **backward (zoom out) as you scroll up**. Every transform is a pure function of scroll
position, so the movement is genuinely reversible.

## Commands

```bash
npm install      # once
npm run dev      # http://127.0.0.1:5173
npm run build    # typecheck + production build into dist/
npm run preview  # serve the production build on http://127.0.0.1:4173
```

## Stack

React 19 · TypeScript · Vite 6 · Tailwind CSS v4 (`@tailwindcss/vite`) · GSAP ScrollTrigger
(single master scroll trigger) · Three.js (video corridor) · Motion for React (reveals, filtering) ·
lucide-react (icons).

## Structure

```
index.html                  Vite entry
public/
  Hemalah_Selvaraj_Resume.pdf
  media/video/clip-01..09.mp4    normalised clips (1920x1080, 24 fps, 6 s)
  media/posters/clip-01..09.jpg  first-frame posters (no black flashes)
src/
  data/media.ts             ← the editable scene → clip manifest
  data/content.ts           ← all portfolio copy, projects, repos, contact details
  lib/stage.ts              Three.js camera corridor, depth/opacity mapping, render loop
  lib/mediaPool.ts          lazy <video> pool (only nearby clips decode)
  lib/github.ts             live GitHub REST fetch + verified fallback list
  components/               Nav, ProgressRail, VideoStage, MediaControls, Scene, sections/*
backup-vanilla/             the previous vanilla HTML/CSS/JS site, kept for recovery
```

## Scene → clip mapping

Only **nine** clips were supplied for a ten-scene brief. Scene 10 re-uses clip-01 as a deliberate
closing bookend (a direct-gaze portrait that mirrors the hero). Nothing else is substituted.

| # | Scene | Clip | Original upload |
|---|-------|------|-----------------|
| 1 | Hero / Introduction | `clip-01.mp4` | `Woman_blinking_in_studio_1080p_20261023212625.mp4` |
| 2 | About & Education | `clip-02.mp4` | `Woman_displaying_gold_earring_1080p_20261023212635.mp4` |
| 3 | Experience & Internships | `clip-08.mp4` | `Woman_smiling_in_close-up_1080p_20261023213123.mp4` |
| 4 | Technical Skills | `clip-04.mp4` | `Woman_wearing_floral_blouse_1080p_20261023213215.mp4` |
| 5 | Featured Projects | `clip-05.mp4` | `Woman_modeling_floral_blouse_1080p_20261023213333.mp4` |
| 6 | Case Studies | `clip-03.mp4` | `Woman_walking_in_studio_1080p_20261023213440.mp4` |
| 7 | GitHub & Coding Activity | `clip-06.mp4` | `Woman_tilting_camera_down_necklace_20261023212919.mp4` |
| 8 | Certifications & Achievements | `clip-07.mp4` | `Woman_posing_in_studio_orbit_20261023212245.mp4` |
| 9 | Learning & Beyond the Code | `clip-09.mp4` | `Woman_steps_forward_and_smiles_20261023214448.mp4` |
| 10 | Résumé & Contact | `clip-01.mp4` | `Woman_blinking_in_studio_1080p_20261023212625.mp4` (bookend) |

Change a mapping in one place: `src/data/media.ts`.

## How the camera works

- `ScrollTrigger.create({ start: 0, end: 'max' })` reports scroll position; nothing else drives the camera.
- The stage measures each `[data-scene]` element's document offset, then maps `scrollY` →
  `{ sceneIndex, localProgress }`.
- Within a scene: the current plane travels `z = -5 → -1.3` (zoom in) while fading out after 58 %,
  and the next plane approaches `z = -13.5 → -5`, reaching full opacity at 88 %. The state is
  continuous across every boundary, so scrolling back up retraces it exactly.
- Planes are sized for `object-fit: cover` at focus depth, so the footage is never stretched.
- The last scene never fades out (there is nothing behind it).

## Performance & fallbacks

- Three.js and GSAP are **lazy-loaded** only when the WebGL stage is actually used.
- At most three clips decode at once; clips more than two scenes away are released and their poster
  is restored, so no plane is ever blank.
- `prefers-reduced-motion`, missing WebGL, or viewports ≤ 640 px switch to a DOM mode where each
  scene shows **the same clip** as a plain CSS background (lazy-mounted, paused offscreen).
- Offscreen tabs stop the render loop and pause playback; a pause/sound control is always available.
- Videos autoplay muted (browser requirement) and fall back to the poster if playback is refused.

## Editing content

- Copy, projects, repositories, contact details: `src/data/content.ts`.
- Clip assignments, framing bias: `src/data/media.ts`.
- Certifications, NCC/sport details and the internship organisation are deliberately left as
  clearly-marked `[ placeholders ]` — no facts are invented.
