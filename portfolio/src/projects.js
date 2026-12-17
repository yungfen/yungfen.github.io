// Project data shared by the homepage app cards and the project sections.
export const projects = [
  {
    title: 'English Town',
    year: '2026',
    subtitle: 'VR English Practice',
    url: 'https://english-town.yungfen.workers.dev/',
    image: '/screenshots/english-town.png',
    summary: 'Born from observing Taiwanese EFL students hesitate to speak aloud. Combines AI voice companions with structured learning metrics (speaking-fluency indicators, Lyster & Ranta uptake coding, A/B testing), refined with feedback from students and teachers.',
    description: ['Walk around a 3D English-speaking town', 'Talk to AI residents by text or voice', 'Build vocabulary through real conversations'],
    tech: ['React', 'Three.js', 'Claude API', 'ElevenLabs'],
    accent: 'iris',
    featured: true
  },
  {
    title: 'Make Time',
    year: '2024 & 2026',
    subtitle: 'Cross-platform time management',
    url: 'https://make-time.netlify.app/',
    image: '/screenshots/make-time.png',
    description: ['Tasks and time management in one place', 'Web app, native iOS app and Chrome extension', 'Your list follows you on every device'],
    tech: ['React', 'SwiftUI', 'SwiftData', 'Chrome Extension'],
    accent: 'foam',
    platforms: ['Web', 'iOS', 'Chrome']
  },
  {
    title: 'Daily Bible Quote',
    year: '2025–2026',
    subtitle: 'Bilingual scripture widget',
    url: 'https://daily-bible-quote-widget.netlify.app/',
    image: '/screenshots/bible.png',
    description: ['A daily verse in English (KJV) and Chinese', 'Several design themes', 'Save as wallpaper or share as a story / post'],
    tech: ['React', 'Canvas'],
    accent: 'gold'
  }
]

export const sideProjects = [
  {
    title: 'Clipway',
    year: '2026',
    subtitle: 'Saved posts → trip itinerary',
    icon: '🧭',
    image: '/screenshots/clipway.png',
    description: ['Save places from Instagram, YouTube and screenshots', 'Plan each day of a trip on a map', 'Share trips as cards or a printable booklet'],
    features: [
      'Collect places from Instagram posts, YouTube videos and screenshots: the app reads the caption, description or image text and finds each shop on Google Maps',
      'Share a post straight into Clipway from Instagram, YouTube or Safari',
      'Collection organized into Finder-style folders, created automatically by city',
      'Plan trips day by day on a map, with numbered routes and a daily start and end at your hotel',
      'Opening hours from Google, with a warning when a place is closed on the day you planned it',
      'Share a folder or a trip as an image card (postcard, poster, boarding pass and more)',
      'Export a printable A5 trip booklet (PDF) with a cover photo, daily maps and a checklist',
      'Hand places off to other apps, open directions in Google Maps, back up and restore',
      'Traditional Chinese and English',
      'In progress: one-tap auto-planning, nested folders (city > district)'
    ],
    tech: ['SwiftUI', 'SwiftData', 'Google Maps SDK', 'Google Places API'],
    accent: 'foam',
    platforms: ['iOS'],
    status: 'TestFlight beta'
  },
  {
    title: 'Book Collect',
    year: '2026',
    subtitle: 'Reading log with an AI librarian',
    icon: '📚',
    gallery: [
      '/screenshots/book-collector.png',
      '/screenshots/book-collector-2.png',
      '/screenshots/book-collector-3.png'
    ],
    description: ['Shelve books by where they really sit', 'Scan barcodes to add books fast', 'Inzai the owl, an AI reading buddy'],
    features: [
      'Bookshelf organized by where each book sits; wishlist, favorites, paper / e-book, lending',
      'Add books by scanning barcodes (continuous), snapping the cover, or typing a title / ISBN',
      'Shelf inventory: scan a shelf to see what\'s there and what\'s missing',
      'Highlights & notes, including page photos with text recognition and automatic page numbers',
      'Import from Goodreads / StoryGraph, Readwise and Notion; iCloud Drive backup & restore',
      'Reading log, reading timer, yearly review & achievements, daily quote, letters to your future self, and Poke Box to pick a forgotten book',
      'Drafts with a rich-text editor; export to PDF, Markdown, image, or formatted text with references',
      'New Books: monthly new releases from Taiwan\'s National Central Library, plus recent award winners',
      'Inzai AI reading buddy: on-device Apple Intelligence for your own notes, Claude in the cloud for book knowledge, sending only what you allow',
      'Home Screen & Lock Screen widgets with quick note, plus a Lock Screen / Dynamic Island reading timer (new, in TestFlight testing)',
      'Traditional Chinese and English interface'
    ],
    tech: ['SwiftUI', 'Apple Intelligence', 'Cloudflare Workers', 'D1', 'Claude API'],
    accent: 'gold',
    platforms: ['iOS'],
    status: 'TestFlight beta'
  },
  {
    title: 'Teacher\'s Portal',
    year: '2026',
    subtitle: 'A teacher\'s workbench for tutoring and class prep',
    image: '/screenshots/teachers-portal.jpg',
    summary: 'A classroom and homework workflow hub actively used with tutoring students and parents since December 2026.',
    status: 'In use',
    description: ['Tutoring homework: photograph the homework, and AI lists the tasks and plans the session', 'Test generator: worksheets and tests that favor the words each student got wrong'],
    tech: ['JavaScript', 'HTML/CSS', 'Python'],
    accent: 'iris',
    platforms: ['Web']
  }
]

export const allProjects = [...projects, ...sideProjects]
const pick = titles => titles.map(t => allProjects.find(p => p.title === t))

export const learnerProjects = pick(['English Town', 'Teacher\'s Portal'])
export const toolProjects = pick(['Book Collect', 'Clipway'])
export const moreProjects = pick(['Make Time', 'Daily Bible Quote'])

export const earlierProjects = [
  {
    title: 'Time Management iOS App',
    year: '2024',
    image: '/screenshots/legacy/ios-app.png',
    description: 'The original iOS prototype that grew into Make Time.',
    tech: ['Swift', 'UI Design', 'Project Management']
  },
  {
    title: 'Learn English Through Western Festivals',
    year: '2023',
    // The live site opens on a Chinese student login page, so it is shown as a screenshot only.
    note: 'Student login required (live site not public)',
    image: '/screenshots/legacy/western-festivals.png',
    description: 'Learn English through Western festival culture.',
    tech: ['HTML5', 'JavaScript', 'Bootstrap', 'UI Design']
  },
  {
    title: 'English Learning App',
    year: '2024',
    image: '/screenshots/legacy/english-learning-app.png',
    description: 'Mobile English learning app built with MIT App Inventor.',
    tech: ['MIT App Inventor', 'UI Design']
  },
  // 'Guess the Number' (2023, Java) hidden to keep the focus on education and tools.
]
