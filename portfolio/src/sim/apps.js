// Apps shown on the simulated iPhone on the homepage.
// video: optional real screen recording (e.g. '/sim/video/clipway.mp4'); it plays when the app opens.
// poster: still frame shown while the video loads; videoFit: 'contain' letterboxes a landscape recording.
// iconImg: the app's real icon (public/sim/icons/); falls back to the emoji icon.
// year: when the app was built; shown after its name on the homepage.
// live: 'Try it live' runs the real site inside the phone (liveWidth: layout width for desktop-only sites).
// kind: 'web' opens the live site, 'ios' is in TestFlight, 'appinventor' can be downloaded (Android .apk / App Inventor link).
export const apps = [
  {
    id: 'english-town',
    year: '2026',
    name: 'English Town',
    icon: '🏘️',
    iconImg: '/sim/icons/english-town.png',
    bg: 'linear-gradient(145deg, #c4a7e7, #6d5bd0)',
    kind: 'web',
    url: 'https://english-town.yungfen.workers.dev/',
    video: '/sim/video/english-town.mp4',
    live: true,
    poster: '/sim/video/english-town.jpg',
    tagline: 'Talk to AI residents in a 3D town'
  },
  {
    id: 'tutoring',
    year: '2026',
    name: "Teacher's Portal",
    label: 'Portal',
    icon: '📝',
    bg: 'linear-gradient(145deg, #f6c177, #e07b53)',
    kind: 'web',
    tagline: 'Tutoring homework, study plans and class prep'
  },
  {
    id: 'transport',
    name: 'English Learning App',
    label: 'Vehicles',
    icon: '🚌',
    bg: 'linear-gradient(145deg, #5b6ee1, #3f51b5)',
    kind: 'appinventor',
    year: '2024',
    // Paste the MIT App Inventor link (gallery page or .apk download) here.
    downloadUrl: '',
    tagline: 'Vehicle words with pictures and sound · MIT App Inventor'
  },
  {
    id: 'book-collector',
    year: '2026',
    name: 'Book Collect',
    label: 'Book Collect',
    icon: '📚',
    iconImg: '/sim/icons/book-collector.png',
    bg: 'linear-gradient(145deg, #f3d9b1, #e8916b)',
    kind: 'ios',
    status: 'TestFlight beta',
    tagline: 'Reading log with Inzai the AI owl'
  },
  {
    id: 'clipway',
    year: '2026',
    name: 'Clipway',
    icon: '🧭',
    iconImg: '/sim/icons/clipway.png',
    bg: 'linear-gradient(145deg, #9ccfd8, #31748f)',
    kind: 'ios',
    status: 'TestFlight beta',
    tagline: 'Saved posts → trip itinerary'
  },
  {
    id: 'make-time',
    year: '2024 & 2026',
    name: 'Make Time',
    icon: '⏳',
    bg: 'linear-gradient(145deg, #9ccfd8, #4f8a8b)',
    kind: 'web',
    url: 'https://make-time.netlify.app/',
    video: '/sim/video/make-time.mp4',
    live: true,
    poster: '/sim/video/make-time.jpg',
    tagline: 'Tasks and focus timer'
  },
  {
    id: 'bible',
    year: '2025–2026',
    name: 'Daily Bible Quote',
    label: 'Bible Quote',
    icon: '✨',
    iconImg: '/sim/icons/bible.svg',
    bg: 'linear-gradient(145deg, #f6c177, #b9832f)',
    kind: 'web',
    url: 'https://daily-bible-quote-widget.netlify.app/',
    video: '/sim/video/bible.mp4',
    live: true,
    poster: '/sim/video/bible.jpg',
    tagline: 'Bilingual daily scripture'
  },
  {
    id: 'festivals',
    name: 'Learn English Through Western Festivals',
    // short name under the home-screen icon
    label: 'Festivals',
    icon: '🎃',
    bg: 'linear-gradient(145deg, #ff9f68, #c0392b)',
    kind: 'web',
    url: 'https://learn-english-western-festival.netlify.app/',
    // Desktop site, so the recording is landscape and shown letterboxed.
    video: '/sim/video/festivals.mp4',
    live: true,
    liveWidth: 560,
    year: '2023',
    poster: '/sim/video/festivals.jpg',
    videoFit: 'contain',
    tagline: 'Learn English through Western festivals'
  },
  {
    id: 'store',
    name: 'App Store',
    icon: '⬇️',
    bg: 'linear-gradient(145deg, #4fc3f7, #1565c0)',
    kind: 'system',
    tagline: 'Get all my apps'
  }
]

export const dock = ['english-town', 'transport', 'book-collector', 'store']
export const appById = Object.fromEntries(apps.map(a => [a.id, a]))

// The app's icon: its real icon image when we have one, otherwise the emoji tile.
export const iconStyle = app => (app.iconImg ? { background: `#fff url(${app.iconImg}) center / cover no-repeat` } : { background: app.bg })
export const iconGlyph = app => (app.iconImg ? null : app.icon)
