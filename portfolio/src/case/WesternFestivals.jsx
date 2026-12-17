import { SITE_NAME, CONTACT_EMAIL, CV_URL, GITHUB_URL, LAST_UPDATED } from '../site.js'

const LIVE_URL = 'https://learn-english-western-festival.netlify.app/'

// Each screenshot gets numbered markers (x, y in % of the image) explained in English below it.
const shots = [
  {
    src: '/case/festivals/menu.jpg',
    alt: 'Course home page: buttons for Easter, Halloween, Thanksgiving and Christmas on the left, with the Halloween menu open showing Story, Practice, Game, Test and Extended Learning',
    caption: 'One page per festival, one fixed learning sequence',
    marks: [
      { x: 3, y: 37, text: 'Four festivals, each with its own button: Easter, Halloween, Thanksgiving and Christmas.' },
      { x: 51, y: 30, text: 'Every festival follows the same sequence: Story → Practice → Game → Test → Extended Learning.' },
      { x: 3, y: 76, text: 'Learning Record: each student\'s progress through the activities.' }
    ]
  },
  {
    src: '/case/festivals/story.jpg',
    alt: 'Halloween story page: a short English story with the target words underlined, audio buttons at 0.5x, 0.75x and 1x speed, and a Chinese explanation button',
    caption: 'Story first: vocabulary in context',
    marks: [
      { x: 97, y: 40, text: 'Target words (ghost, witches, mummies, pumpkins…) appear inside a short story, not as a list.' },
      { x: 47, y: 65, text: 'Story audio at 0.5×, 0.75× and 1× speed, so learners can slow it down.' },
      { x: 57, y: 73, text: 'Optional Chinese explanation, for learners who need support.' }
    ]
  },
  {
    src: '/case/festivals/quiz.jpg',
    alt: 'Halloween quiz page: a multiple-choice comprehension question about the story and listen-and-write items with pictures of a ghost and a pumpkin',
    caption: 'Then check: comprehension and spelling',
    marks: [
      { x: 31, y: 43, text: 'A comprehension question about the story they just heard.' },
      { x: 34, y: 62, text: 'Listen and write: learners hear a word, see a picture, and type it in English.' }
    ]
  }
]

function Shot({ shot }) {
  return (
    <figure className="shot">
      <div className="shot-frame">
        <img src={shot.src} alt={shot.alt} loading="lazy" />
        {shot.marks.map((m, i) => (
          <span key={i} className="shot-mark" style={{ left: `${m.x}%`, top: `${m.y}%` }} aria-hidden="true">{i + 1}</span>
        ))}
      </div>
      <figcaption>
        <strong>{shot.caption}</strong>
        <ol>
          {shot.marks.map((m, i) => <li key={i}>{m.text}</li>)}
        </ol>
      </figcaption>
    </figure>
  )
}

export default function WesternFestivals() {
  return (
    <div className="case">
      <nav className="case-nav">
        <a href="/">← {SITE_NAME}</a>
        <a href="/#projects">All projects</a>
      </nav>

      <header className="case-head">
        <span className="case-eyebrow">Case study · 2023 · Web</span>
        <h1>Learn English Through Western Festivals</h1>
        <p className="case-problem">
          Western festivals usually reach young EFL learners in Taiwan as word lists. This course site teaches
          the words through the stories and customs behind each festival, then checks understanding.
        </p>
      </header>

      <dl className="case-facts">
        <dt>Problem</dt>
        <dd>Festival vocabulary taught without the stories and customs that give it meaning.</dd>
        <dt>Users</dt>
        <dd>Elementary-school EFL learners in Taiwan (designed for fifth grade). <span className="todo">[To confirm: classes and number of students]</span></dd>
        <dt>My role</dt>
        <dd>Solo final project for an English-teaching course: I chose the festivals, adapted the stories, designed the activities and the interface, and built, tested and deployed the site myself.</dd>
        <dt>Built with</dt>
        <dd>HTML5, JavaScript, Bootstrap</dd>
      </dl>

      <p className="case-note">The site itself is bilingual (English and Traditional Chinese), as it was made for young learners in Taiwan. The notes below explain each screen in English.</p>

      {shots.map(shot => <Shot key={shot.src} shot={shot} />)}

      <p className="case-live">
        <a href={LIVE_URL} target="_blank" rel="noopener noreferrer">Open the live site ↗</a>
        <small>Student Login Required: the site opens on a class / seat-number sign-in page (in Chinese).</small>
      </p>

      <footer className="case-foot">
        <span>© 2026 {SITE_NAME}</span>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={CV_URL}>CV (PDF)</a>
        <span>Last updated {LAST_UPDATED}</span>
      </footer>
    </div>
  )
}
