// Project data shared by the homepage app list (hero) and the project sections.
//
// Primary projects (Learning Engineering & EdTech) follow one order on every card:
//   problem -> method (design or research method) -> evidence (real use or data; no numbers unless real).
// `description` is the short "What it does" list shown in the hero detail view.
// Text in [square brackets] is a placeholder Tiffany still has to fill in; it is styled as such on the page.

export const primaryProjects = [
  {
    title: 'English Town',
    year: '2026',
    subtitle: 'Learning-engineering prototype · EFL speaking',
    url: 'https://english-town.yungfen.workers.dev/',
    image: '/screenshots/english-town.png',
    alt: 'A street in English Town with Sunny Café and Green Market; Officer Lee, an AI resident, stands nearby, and a task list asks the learner to buy a snack, ask for directions and chat in the park',
    summary: 'A learning-engineering prototype targeting EFL speaking anxiety. Pairs AI voice interaction with theory-grounded instrumentation—speaking-fluency metrics, Lyster & Ranta uptake coding, and A/B testing—refined through feedback from real learners and teachers.',
    problem: 'EFL learners in Taiwan get few low-stakes chances to speak, and speaking anxiety keeps many of them quiet in class.',
    method: 'A 3D town where learners talk to AI residents by voice or text; residents act as friends rather than teachers. Each conversation is instrumented with speaking-fluency metrics and uptake coding after Lyster & Ranta (1997), with A/B groups for design changes.',
    evidence: 'Tried by 2 students and 2 teachers; their feedback led to adding a bookstore and a cinema.',
    ethics: '[To confirm: how consent is obtained and how data are de-identified]',
    description: ['Walk around a 3D English-speaking town', 'Talk to AI residents by text or voice', 'Practice speaking in low-stakes conversations'],
    tech: ['React', 'Three.js', 'Claude API', 'ElevenLabs'],
    accent: 'iris',
    featured: true
  },
  {
    title: 'Teacher\'s Portal',
    year: '2026',
    subtitle: 'Instructional-workflow system',
    image: '/screenshots/teachers-portal.jpg',
    alt: 'Teacher\'s Portal homework page with demo data: three timed tasks, 1 hour 19 minutes actual against 70 minutes estimated, and a bar per task comparing time spent with time planned',
    summary: 'An instructional-workflow system connecting teachers, students, and parents around homework and learning materials—actively deployed with families since December 2026.',
    problem: 'My tutoring students spend a very long time on one assignment without noticing where the time goes.',
    method: 'A photo of the homework becomes a task list with a time estimate for each task; a timer records the actual time, and afterwards the student sees planned against actual. In exam weeks, a photo of the exam scope becomes a daily review plan.',
    evidence: 'The parent of one of my tutoring students has used the homework page since December 2026.',
    ethics: '[To confirm: how consent is obtained and how data are de-identified]',
    description: ['Shows students where their homework time goes: each task is timed against its estimate', 'Tutoring homework: photograph the homework, and AI lists the tasks and gives each a time slot', 'Study plans: photograph the exam scope, and AI schedules which lesson to review each day', 'Also: AI-built lesson slides, classroom games, worksheets and tests'],
    tech: ['JavaScript', 'HTML/CSS', 'Python'],
    accent: 'gold'
  },
  {
    title: 'Learn English Through Western Festivals',
    shortTitle: 'Western Festivals',
    year: '2023',
    subtitle: 'Story-based EFL culture course site',
    url: '/case/western-festivals/',
    internal: true,
    image: '/case/festivals/menu.jpg',
    alt: 'Western Festivals course site: four festival buttons; the Halloween menu is open with Story, Practice, Game, Test and Extended Learning',
    uiNote: 'Bilingual interface (English and Traditional Chinese).',
    problem: 'Western festivals usually reach young EFL learners as word lists, without the stories and customs that give the words meaning.',
    method: 'Four festivals, each taught as a sequence: a story with adjustable-speed audio, practice, a game, a test and extended learning, plus a learning record for each student.',
    evidence: 'Built and used as my final project for an English-teaching course.',
    description: ['Four festivals: Easter, Halloween, Thanksgiving and Christmas', 'Each one runs story → practice → game → test → extended learning', 'Story audio at three speeds, and a learning record per student'],
    tech: ['HTML5', 'JavaScript', 'Bootstrap'],
    accent: 'rose'
  }
]

// Secondary projects: one line each on the technical skill they show, no feature lists.
export const otherProjects = [
  {
    title: 'Book Collect',
    year: '2026',
    platform: 'iOS',
    image: '/screenshots/book-collector.png',
    alt: 'Book Collect on iPhone: a shelf of book covers, one book\'s detail page, and a review screen with the reading log',
    uiNote: 'Interface shown in English; book titles are in Chinese.',
    capability: 'Data modeling (books, shelves, notes) and import pipelines from Goodreads, StoryGraph, Readwise and Notion, with an on-device / cloud AI split.',
    description: ['Shelve books by where they really sit', 'Scan barcodes to add books fast', 'Inzai the owl, an AI reading buddy'],
    tech: ['SwiftUI', 'Apple Intelligence', 'Cloudflare Workers', 'D1', 'Claude API'],
    status: 'TestFlight beta'
  },
  {
    title: 'Clipway',
    year: '2026',
    platform: 'iOS',
    image: '/screenshots/clipway.png',
    alt: 'Clipway on iPhone: a Fukuoka trip planned day by day on a map, and the same trip shared as a boarding-pass card',
    capability: 'Turns unstructured posts (captions, video descriptions, screenshot text) into structured places via the Google Places API.',
    description: ['Save places from Instagram, YouTube and screenshots', 'Plan each day of a trip on a map', 'Share trips as cards or a printable booklet'],
    tech: ['SwiftUI', 'SwiftData', 'Google Maps SDK', 'Google Places API'],
    status: 'TestFlight beta'
  },
  {
    title: 'Make Time',
    year: '2024 & 2026',
    platform: 'Web · iOS · Chrome',
    url: 'https://make-time.netlify.app/',
    image: '/screenshots/make-time.png',
    alt: 'Make Time web app: a 25-minute focus timer beside an empty task list',
    uiNote: 'Interface shown in Traditional Chinese.',
    capability: 'Cross-platform implementation: one task model shared by a web app, a native SwiftUI app and a Chrome extension.',
    description: ['Tasks and time management in one place', 'Web app, native iOS app and Chrome extension', 'Your list follows you on every device'],
    tech: ['React', 'SwiftUI', 'SwiftData', 'Chrome Extension']
  },
  {
    title: 'Daily Bible Quote',
    year: '2025–2026',
    platform: 'Web',
    url: 'https://daily-bible-quote-widget.netlify.app/',
    image: '/screenshots/bible.png',
    alt: 'Daily Bible Quote: Romans 12:2 in English (KJV) and Traditional Chinese, side by side',
    capability: 'Bilingual content rendering and image export with the Canvas API.',
    description: ['A daily verse in English (KJV) and Chinese', 'Several design themes', 'Save as wallpaper or share as a story / post'],
    tech: ['React', 'Canvas']
  },
  {
    title: 'English Learning App',
    year: '2024',
    platform: 'Android',
    image: '/screenshots/legacy/english-learning-app.png',
    alt: 'English Learning App sign-in screen with cartoon vehicles: a sailboat, a plane, a school bus and cars',
    uiNote: 'Interface shown in Traditional Chinese.',
    capability: 'Block-based mobile prototyping: picture-and-sound vocabulary cards for young learners in MIT App Inventor.',
    description: ['Vehicle words with pictures and sound', 'Built for young English learners'],
    tech: ['MIT App Inventor']
  }
]

export const allProjects = [...primaryProjects, ...otherProjects]
