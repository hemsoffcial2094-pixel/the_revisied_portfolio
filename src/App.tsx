import { useMemo } from 'react'
import { MediaControls, MediaControlsProvider } from './components/MediaControls'
import { VideoStage } from './components/VideoStage'
import { Nav } from './components/Nav'
import { ProgressRail } from './components/ProgressRail'
import { Footer } from './components/Footer'
import { useActiveScene, useStageMode } from './hooks/useCinematic'
import { sectionMeta } from './data/content'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Experience } from './components/sections/Experience'
import { Skills } from './components/sections/Skills'
import { Projects } from './components/sections/Projects'
import { CaseStudies } from './components/sections/CaseStudies'
import { GitHub } from './components/sections/GitHub'
import { Certifications } from './components/sections/Certifications'
import { Learning } from './components/sections/Learning'
import { Contact } from './components/sections/Contact'

export default function App() {
  const mode = useStageMode()
  const ids = useMemo(() => sectionMeta.map((section) => section.id as string), [])
  const active = useActiveScene(ids)

  return (
    <MediaControlsProvider>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      <VideoStage mode={mode} />
      <Nav active={active} />
      <ProgressRail active={active} />

      <main id="main" className="relative z-10">
        <Hero mode={mode} />
        <About mode={mode} />
        <Experience mode={mode} />
        <Skills mode={mode} />
        <Projects mode={mode} />
        <CaseStudies mode={mode} />
        <GitHub mode={mode} />
        <Certifications mode={mode} />
        <Learning mode={mode} />
        <Contact mode={mode} />
      </main>

      <Footer />
      <MediaControls visible />
    </MediaControlsProvider>
  )
}
