/**
 * ALL PORTFOLIO CONTENT LIVES HERE.
 * Every fact below was carried over from the existing site and the resume PDF.
 * Values wrapped in [ square brackets ] are deliberate, clearly-marked placeholders —
 * fill them in when you have the verified detail. Nothing here is invented.
 */

export const profile = {
  name: 'Hemalah Selvaraj',
  firstName: 'Hemalah',
  monogram: 'HS',
  wordmark: 'H.SELVARAJ',
  role: 'Computer Science Student & Developer',
  headline: 'Code with intent, built to be seen.',
  identity:
    'Computer Science student and developer — Python, JavaScript, React, backend development, AI projects and cybersecurity.',
  tagline:
    'Building clean, modern digital experiences — from responsive frontends to AI-assisted projects and secure backend systems.',
  status: 'Open to internships & collaborative projects',
  email: 'Hemalah.biz1202@gmail.com',
  phone: '+91 7904373485',
  phoneHref: 'tel:+917904373485',
  location: 'Tamil Nadu, India',
  github: {
    username: 'hemsoffcial2094-pixel',
    profile: 'https://github.com/hemsoffcial2094-pixel',
    repositories: 'https://github.com/hemsoffcial2094-pixel?tab=repositories',
    avatar: 'https://avatars.githubusercontent.com/u/262919390?v=4',
    bio: 'Computer Science student · Python, JavaScript, React, AI & cybersecurity projects.',
  },
  linkedin: {
    label: 'linkedin.com/in/hemalah-selvaraj',
    href: 'https://www.linkedin.com/in/hemalah-selvaraj-9947843a6',
  },
  resume: {
    pdf: '/Hemalah_Selvaraj_Resume.pdf',
    filename: 'Hemalah_Selvaraj_Resume.pdf',
  },
} as const

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
] as const

/* ------------------------------------------------------------------ ABOUT */

export const aboutParagraphs = [
  'I am a Computer Science student and developer committed to coding functional systems and designing elegant digital experiences.',
  'My journey is driven by an intense curiosity about how modern technologies construct the interfaces we interact with daily. I work primarily with Python and JavaScript, build responsive interfaces with React and modern CSS, and I am expanding into backend development and AI-assisted projects.',
  'I am also building foundations in cybersecurity, because I believe great software has to be secure by design. I thrive at the intersection of logical development and clean aesthetic design — turning intricate requirements into robust, accessible, clean-coded interfaces.',
]

export const aboutFacts = [
  { key: 'Degree', value: 'M.Tech Computer Science & Engineering (Integrated)' },
  { key: 'Institute', value: 'Erode Sengunthar Engineering College, Anna University' },
  { key: 'Graduation', value: 'Expected 2030' },
  { key: 'Focus', value: 'Frontend → Full-Stack · AI projects · Cybersecurity' },
]

export const profileTerminal = `{
  "name": "Hemalah Selvaraj",
  "status": "CS Student & Developer",
  "interests": [
    "Python & JavaScript",
    "React & Backend Development",
    "AI Projects",
    "Cybersecurity"
  ],
  "philosophy": "Clean architecture meets modern code.",
  "learning": "Full-stack development & secure systems"
}`

/* -------------------------------------------------------------- EXPERIENCE */

export type TimelineEntry = {
  kind: 'Experience' | 'Education'
  date: string
  role: string
  organisation: string
  placeholder?: boolean
  subhead: string
  points: string[]
}

export const timeline: TimelineEntry[] = [
  {
    kind: 'Experience',
    date: '2026 — Present',
    role: 'Frontend Developer Intern / Web Development Trainee',
    organisation: '[ Organization — add name ]',
    placeholder: true,
    subhead: 'Responsibilities & contributions',
    points: [
      'Develop responsive and interactive web pages using HTML, CSS, and JavaScript.',
      'Build practical frontend projects to strengthen development and problem-solving skills.',
      'Apply UI principles to improve user experience and accessibility.',
      'Continuously learn backend technologies as part of the transition toward full-stack development.',
      'Collaborate on project implementation and maintain code using Git and GitHub.',
    ],
  },
  {
    kind: 'Education',
    date: 'Expected graduation: 2030',
    role: 'M.Tech Computer Science & Engineering (Integrated)',
    organisation: 'Erode Sengunthar Engineering College — Affiliated to Anna University',
    subhead: 'Focus areas',
    points: [
      'Computer science fundamentals, programming and web application development.',
      'Self-directed practice in frontend engineering, AI-assisted tooling and security fundamentals.',
    ],
  },
]

/* ------------------------------------------------------------------ SKILLS */

export const skillClusters = [
  {
    title: 'Languages',
    note: 'Core programming and scripting foundations.',
    items: ['Python', 'JavaScript (ES6+)', 'C', 'HTML5', 'CSS3', 'SQL'],
  },
  {
    title: 'Frontend',
    note: 'Layout architecture, accessibility and interaction.',
    items: ['React', 'Responsive Design', 'Semantic HTML', 'CSS Grid & Flexbox', 'DOM APIs'],
  },
  {
    title: 'Backend & Data',
    note: 'The direction I am actively building toward.',
    items: ['REST API design', 'MySQL', 'Application security fundamentals'],
  },
  {
    title: 'Tooling & Practice',
    note: 'How the work actually gets shipped.',
    items: ['Git & GitHub', 'VS Code', 'Figma', 'Prompt Engineering', 'AI-assisted workflows'],
  },
]

export const toolbox = [
  'HTML5',
  'CSS3',
  'JavaScript (ES6+)',
  'Python',
  'C',
  'React',
  'MySQL',
  'Git & GitHub',
  'VS Code',
  'Figma',
  'Responsive Design',
  'Prompt Engineering',
]

/* ---------------------------------------------------------------- PROJECTS */

export type Project = {
  id: string
  title: string
  category: 'web' | 'ai' | 'fullstack'
  summary: string
  stack: string[]
  links: { label: string; href: string }[]
  note?: string
  /** monospace watermark used as the card's visual, instead of a fake screenshot */
  mark: string
}

export const projectFilters = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'ai', label: 'AI & Vision' },
  { id: 'fullstack', label: 'Full-Stack' },
] as const

export const projects: Project[] = [
  {
    id: 'portfolio',
    title: 'Personal Portfolio Website',
    category: 'web',
    summary:
      'My own digital showcase, engineered with AI pair-programming pipelines. Optimised CSS grids, a responsive mobile workflow, semantic accessibility models and micro-interaction detail.',
    stack: ['HTML5', 'CSS3', 'Vanilla JS', 'AI-assisted'],
    links: [
      { label: 'Live site', href: 'https://hemalahselvaraj.netlify.app' },
      { label: 'Repository', href: 'https://github.com/hemsoffcial2094-pixel/hemalahselvaraj' },
    ],
    mark: 'PORTFOLIO.V2',
  },
  {
    id: 'undisturbed',
    title: 'Undisturbed',
    category: 'web',
    summary:
      'A cyberpunk-styled productivity ecosystem combining AI-driven learning with distraction-free monitoring: study notes, AI chat, automated quiz and timed test generation, plus a camera-based focus monitor.',
    stack: ['JavaScript', 'AI chat', 'Camera APIs', 'Focus monitoring'],
    links: [{ label: 'Code repository', href: 'https://github.com/hemsoffcial2094-pixel/undisturbed-in' }],
    mark: 'UNDISTURBED',
  },
  {
    id: 'hospital',
    title: 'Smart Hospital — Emergency Queue',
    category: 'fullstack',
    summary:
      'A full-stack hospital system with a priority-based emergency queue (CRITICAL > HIGH > MEDIUM > LOW), patient and doctor management, treatment workflow tracking, audit events and a reporting dashboard.',
    stack: ['React', 'Spring Boot', 'MySQL', 'JWT'],
    links: [],
    note: 'Repository not public yet — code walkthrough available on request.',
    mark: 'SMART_HOSPITAL',
  },
  {
    id: 'mini-apps',
    title: 'JavaScript Mini Projects',
    category: 'web',
    summary:
      'A sandbox of utility builds: a responsive weather app with live API integration, a spreadsheet-style clone, clocks, calculators and game logic — demonstrating modular DOM interaction paradigms.',
    stack: ['ES6+ JavaScript', 'DOM APIs', 'REST API'],
    links: [
      { label: 'Weather app', href: 'https://github.com/hemsoffcial2094-pixel/PRODIGY_WD_05' },
      { label: 'Spreadsheet clone', href: 'https://github.com/hemsoffcial2094-pixel/PRODIGY_WD_01' },
    ],
    mark: 'MINI_APPS.JS',
  },
  {
    id: 'facemesh',
    title: 'AI FaceMesh Assistant',
    category: 'ai',
    summary:
      'A Python computer-vision assistant with camera-based face-mesh tracking: blink and eye detection, head-pose estimation, measurement tools and a session recorder — packaged as a modular desktop app.',
    stack: ['Python', 'Computer Vision', 'AI'],
    links: [{ label: 'Code repository', href: 'https://github.com/hemsoffcial2094-pixel/the_facemesh' }],
    mark: 'FACE_MESH.PY',
  },
]

/* ------------------------------------------------------------ CASE STUDIES */

export type CaseStudy = {
  index: string
  title: string
  stack: string[]
  blocks: { label: string; body: string }[]
  links?: { label: string; href: string }[]
}

export const caseStudies: CaseStudy[] = [
  {
    index: 'CASE_01',
    title: 'Undisturbed — Distraction-Free Learning Ecosystem',
    stack: ['JavaScript', 'HTML5 / CSS3', 'Camera APIs', 'AI chat'],
    blocks: [
      {
        label: 'Problem',
        body: 'Students juggle scattered tools for notes, practice questions and focus — and easily lose concentration while studying alone.',
      },
      {
        label: 'Solution',
        body: 'One cyberpunk-styled web workspace combining notes, AI chat, quiz and timed-test generation, and a camera-based focus monitor in a single interface.',
      },
      {
        label: 'Technology',
        body: 'Vanilla JavaScript modules, semantic HTML/CSS, browser camera access, and an optional AI API hook for chat and question generation.',
      },
      {
        label: 'Challenge',
        body: 'Coordinating five independent modules in one page without clutter, while keeping the focus monitor responsive and the note-to-quiz flow reliable.',
      },
      {
        label: 'Outcome',
        body: 'A working multi-module study application with a consistent design system, shipped to GitHub as undisturbed-in and used as the foundation of my internship project work.',
      },
    ],
    links: [{ label: 'undisturbed-in', href: 'https://github.com/hemsoffcial2094-pixel/undisturbed-in' }],
  },
  {
    index: 'CASE_02',
    title: 'Smart Hospital — Emergency Queue Management',
    stack: ['React', 'Spring Boot', 'MySQL', 'JWT'],
    blocks: [
      {
        label: 'Problem',
        body: 'Emergency patients need to be seen in strict clinical priority order, but manual queues are error-prone and leave no audit trail.',
      },
      {
        label: 'Solution',
        body: 'A full-stack system with a priority-based queue (CRITICAL > HIGH > MEDIUM > LOW), patient and doctor management, treatment lifecycle tracking and dashboard reporting.',
      },
      {
        label: 'Technology',
        body: 'React frontend, Spring Boot 3 REST API with Spring Data JPA and Security (JWT), a Java priority-queue algorithm persisted to MySQL, and event auditing.',
      },
      {
        label: 'Challenge',
        body: 'Keeping queue ordering consistent under concurrent updates, and modelling the admission → treatment → discharge workflow with full audit history.',
      },
      {
        label: 'Outcome',
        body: 'A working backend and frontend covering queue prioritization, doctor availability, treatments, events and reports — the largest full-stack system I have built so far.',
      },
    ],
  },
  {
    index: 'CASE_03',
    title: 'Personal Portfolio — This Website',
    stack: ['HTML5', 'CSS3', 'Vanilla JS', 'React + Vite'],
    blocks: [
      {
        label: 'Problem',
        body: 'I needed a recruiter-friendly home for my projects and resume that still felt distinctive rather than template-like.',
      },
      {
        label: 'Solution',
        body: 'A dark, cinematic scroll journey built around my own video clips, with glass surfaces, serif display type and a scroll-driven camera.',
      },
      {
        label: 'Technology',
        body: 'React + TypeScript on Vite, Tailwind CSS v4, GSAP ScrollTrigger for the scroll timeline, Three.js for the video-textured depth stage, and Motion for reveals.',
      },
      {
        label: 'Challenge',
        body: 'Balancing motion and video decoding with readability and performance: lazy clip loading, paused offscreen playback, reduced-motion and WebGL fallbacks, and zero horizontal overflow.',
      },
      {
        label: 'Outcome',
        body: 'A fast, accessible portfolio whose visual identity is driven by real footage — live at hemalahselvaraj.netlify.app, source on GitHub.',
      },
    ],
    links: [
      { label: 'hemalahselvaraj.netlify.app', href: 'https://hemalahselvaraj.netlify.app' },
      { label: 'GitHub', href: 'https://github.com/hemsoffcial2094-pixel/hemalahselvaraj' },
    ],
  },
]

/* ------------------------------------------------------------------ GITHUB */

export type RepoCard = {
  name: string
  language: string
  languageColor: string
  description: string
  href: string
}

/** Verified public repositories — used when the GitHub API is unavailable. */
export const curatedRepos: RepoCard[] = [
  {
    name: 'hemalahselvaraj',
    language: 'CSS',
    languageColor: '#f7df1e',
    description: 'Source of this portfolio website.',
    href: 'https://github.com/hemsoffcial2094-pixel/hemalahselvaraj',
  },
  {
    name: 'undisturbed-in',
    language: 'JavaScript',
    languageColor: '#f7df1e',
    description: 'Undisturbed — productivity & focus ecosystem.',
    href: 'https://github.com/hemsoffcial2094-pixel/undisturbed-in',
  },
  {
    name: 'the_facemesh',
    language: 'Python',
    languageColor: '#3572A5',
    description: 'Face-mesh tracking assistant (AI / vision).',
    href: 'https://github.com/hemsoffcial2094-pixel/the_facemesh',
  },
  {
    name: 'PRODIGY_WD_05',
    language: 'JavaScript',
    languageColor: '#f7df1e',
    description: 'Responsive weather app with real-time API integration.',
    href: 'https://github.com/hemsoffcial2094-pixel/PRODIGY_WD_05',
  },
  {
    name: 'PRODIGY_WD_01',
    language: 'HTML',
    languageColor: '#e34c26',
    description: 'Lightweight, responsive spreadsheet clone.',
    href: 'https://github.com/hemsoffcial2094-pixel/PRODIGY_WD_01',
  },
  {
    name: 'PRODIGY_WD_03',
    language: 'JavaScript',
    languageColor: '#f7df1e',
    description: 'Front-end development task repository.',
    href: 'https://github.com/hemsoffcial2094-pixel/PRODIGY_WD_03',
  },
]

/* ---------------------------------------------------------- CERTIFICATIONS */

export const certifications = [
  {
    name: '[ Certification name ]',
    issuer: '[ Issuer ]',
    date: '[ Month YYYY ]',
    body: 'Editable placeholder — replace with a credential you can verify.',
  },
  {
    name: '[ Achievement / award ]',
    issuer: '[ Issuing organization ]',
    date: '[ Date ]',
    body: 'Editable placeholder — describe the achievement and link its proof.',
  },
  {
    name: '[ Course completion ]',
    issuer: '[ Platform ]',
    date: '[ Date ]',
    body: 'Editable placeholder — e.g. a completed online course with its credential ID.',
  },
]

/* --------------------------------------------------------------- LEARNING */

export const learning = [
  {
    index: '01',
    title: 'Backend & Full-Stack Development',
    body: 'REST API design, authentication, and server-side development — the transition from frontend to full-stack described in my resume.',
    state: 'In progress',
  },
  {
    index: '02',
    title: 'React Application Architecture',
    body: 'Component patterns, routing and state management for scalable single-page applications built on my JavaScript foundations.',
    state: 'In progress',
  },
  {
    index: '03',
    title: 'Databases with MySQL',
    body: 'Schema design, querying and connecting databases to web applications — applied in the Smart Hospital project.',
    state: 'In progress',
  },
  {
    index: '04',
    title: 'Cybersecurity Fundamentals',
    body: 'Secure coding practices, common vulnerabilities and defensive thinking — building the security mindset I want in production systems.',
    state: 'Just started',
  },
]

/* ---------------------------------------------------------- BEYOND THE CODE */

export const beyond = [
  {
    title: 'NCC & Cadet Activities',
    body: '[ Add your NCC unit, rank, camps and achievements here ] — editable placeholder until you share the details.',
    placeholder: true,
  },
  {
    title: 'Sports & Outdoors',
    body: '[ Add your sports, teams and achievements here ] — editable placeholder until you share the details.',
    placeholder: true,
  },
  {
    title: 'Languages',
    body: 'Tamil — Native proficiency. English — Professional proficiency. Hindi — Professional proficiency.',
    placeholder: false,
  },
  {
    title: 'Collaboration & Leadership',
    body: 'I enjoy pair-programming, team projects and mentoring peers — communication, leadership and adaptability are skills I actively train alongside code.',
    placeholder: false,
  },
]

/* ----------------------------------------------------------------- CONTACT */

export const contactChannels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'Phone', value: profile.phone, href: profile.phoneHref },
  { label: 'LinkedIn', value: profile.linkedin.label, href: profile.linkedin.href },
  { label: 'GitHub', value: `github.com/${profile.github.username}`, href: profile.github.profile },
]

export const sectionMeta = [
  { id: 'home', index: '00', title: 'Introduction' },
  { id: 'about', index: '01', title: 'About & Education' },
  { id: 'experience', index: '02', title: 'Experience & Internships' },
  { id: 'skills', index: '03', title: 'Technical Skills' },
  { id: 'projects', index: '04', title: 'Featured Projects' },
  { id: 'case-studies', index: '05', title: 'Case Studies' },
  { id: 'github', index: '06', title: 'GitHub & Coding Activity' },
  { id: 'certifications', index: '07', title: 'Certifications & Achievements' },
  { id: 'learning', index: '08', title: 'Currently Learning' },
  { id: 'contact', index: '09', title: 'Resume & Contact' },
] as const
