import { lazy, Suspense, useRef, useState } from 'react'
import Simulator from '../sim/Simulator.jsx'
import { appById, iconStyle, iconGlyph } from '../sim/apps.js'
import { allProjects } from '../projects.js'
import { CONTACT_EMAIL, CV_URL } from '../site.js'
import './Hero.css'

const PhoneScene = lazy(() => import('./PhoneScene.jsx'))

const hasWebGL = (() => {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
})()

function FlatPhone({ request, onView }) {
  return (
    <div className="flat-phone">
      <Simulator request={request} start="english-town" onView={onView} />
    </div>
  )
}

// The phone plays these recordings in turn until the visitor touches it.
// Every app started as a question; each card names the app and opens it on the phone.
const groups = [
  {
    title: 'Learning engineering & EdTech',
    ideas: [
      { app: 'english-town', q: 'What if we could learn English in a virtual town?' },
      { app: 'tutoring', q: 'What if a photo of the homework became a plan for the evening?' },
      { app: 'festivals', q: 'What if festivals could teach English culture?' },
      { app: 'transport', q: 'What if kids learned vehicle words with pictures and sound?' }
    ]
  },
  {
    title: 'Other software projects',
    ideas: [
      { app: 'book-collector', q: 'What if my bookshelf had an AI reading buddy?' },
      { app: 'clipway', q: 'What if saved posts became a trip plan?' },
      { app: 'make-time', q: 'What if my to-do list followed me everywhere?' },
      { app: 'bible', q: 'What if a daily verse came in two languages?' }
    ]
  }
]

const kindLabel = { web: 'Web app', ios: 'iOS app', appinventor: 'Android app' }

function AppList({ onPick, active }) {
  return groups.map(group => (
    <section key={group.title} className="appgroup">
      <h2 className="appgroup-title">{group.title}</h2>
      <ul className="applist">
        {group.ideas.map(({ app: id, q }) => {
          const a = appById[id]
          return (
            <li key={id}>
              <button type="button" className={`applist-row${active === id ? ' on' : ''}`} onClick={() => onPick(id)}>
                <span className="ios-icon sm" style={iconStyle(a)}>{iconGlyph(a)}</span>
                <span className="applist-text">
                  <span className="applist-head">
                    <strong>{a.name}</strong>
                    <span className={`applist-kind kind-${a.kind}`}>{kindLabel[a.kind]}{a.year ? ` · ${a.year}` : ''}</span>
                  </span>
                  <span>{q}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  ))
}

// Which project entry describes each phone app, and what Tiffany did on it.
const PRODUCT_OWNER = 'Product owner. I defined the problem, made the design decisions, tested each build and approved releases; AI agents (Claude) wrote the code.'
const ENGLISH_TOWN = [
  'Product owner and research designer.',
  'Found the problem while teaching EFL students in Taiwan.',
  "Made the design decisions: the town's layout and facilities, its characters, and rules such as NPCs who act as friends rather than teachers.",
  'Designed how learning is measured: speaking-fluency metrics, uptake coding after Lyster & Ranta, A/B groups.',
  'Set the acceptance criteria, reviewed every build by playing it myself, and approved each release.',
  'Gathered feedback from 2 students and 2 teachers.',
  'AI agents (Claude) wrote the code, built the 3D models and ran the deployments under my direction.',
  'Learned Blender and modeled a fitting room myself.'
]
const ON_MY_OWN = 'Solo final project for a course. I designed, built, tested and deployed it myself.'
const PRODUCT_OWNER_TEACHER = 'Product owner. I built it around my own work as a teacher and tutor, to cut prep and admin time: I defined the problems, made the design decisions, tested each build and approved releases; AI agents (Claude) wrote the code.'
const OWN_USE = 'I use it myself day to day.'
const details = {
  'english-town': { project: 'English Town', role: ENGLISH_TOWN },
  tutoring: { project: "Teacher's Portal", role: PRODUCT_OWNER_TEACHER, usedBy: 'The parent of one of my tutoring students uses the homework page, since December 2026.' },
  festivals: { project: 'Learn English Through Western Festivals', role: ON_MY_OWN, caseStudy: '/case/western-festivals/' },
  transport: { project: 'English Learning App', role: ON_MY_OWN },
  'book-collector': { project: 'Book Collect', role: PRODUCT_OWNER, usedBy: OWN_USE },
  clipway: { project: 'Clipway', role: PRODUCT_OWNER, usedBy: OWN_USE },
  'make-time': { project: 'Make Time', role: 'I wrote the original iOS app myself in SwiftUI in 2024. In 2026 I rebuilt it as a cross-platform app as product owner: I made the design decisions, tested each build and approved releases, and AI agents (Claude) wrote the code.' },
  bible: { project: 'Daily Bible Quote', role: 'Product owner. I defined the idea, made the design decisions, tested each build and approved releases. AI coding tools wrote the code: Windsurf for the first version in 2025, Claude for the 2026 updates.' }
}
const findProject = title => allProjects.find(p => p.title === title)
const questionOf = id => groups.flatMap(g => g.ideas).find(i => i.app === id)?.q

// One project on its own: what it is, when, and what Tiffany did. The phone runs it alongside.
function AppDetail({ id, onBack }) {
  const a = appById[id]
  const d = details[id]
  const project = findProject(d.project) || {}
  const points = Array.isArray(project.description) ? project.description : project.description ? [project.description] : []
  return (
    <div className="appdetail">
      <button type="button" className="appdetail-back" onClick={onBack}>← All apps</button>
      <div className="appdetail-head">
        <span className="ios-icon" style={iconStyle(a)}>{iconGlyph(a)}</span>
        <div>
          <h2>{a.name}</h2>
          <span className={`applist-kind kind-${a.kind}`}>{kindLabel[a.kind]}{a.year ? ` · ${a.year}` : ''}</span>
        </div>
      </div>
      <p className="appdetail-q">{questionOf(id)}</p>
      <dl className="appdetail-facts">
        <dt>My role</dt>
        <dd>{Array.isArray(d.role) ? <ul>{d.role.map(r => <li key={r}>{r}</li>)}</ul> : d.role}</dd>
        {points.length > 0 && (
          <>
            <dt>What it does</dt>
            <dd><ul>{points.map(pt => <li key={pt}>{pt}</li>)}</ul></dd>
          </>
        )}
        {project.tech && (
          <>
            <dt>Built with</dt>
            <dd className="tech-row">{project.tech.map(t => <span key={t} className="tech">{t}</span>)}</dd>
          </>
        )}
        {d.caseStudy && (
          <>
            <dt>Case study</dt>
            <dd><a className="appdetail-case" href={d.caseStudy}>Read the case study →</a></dd>
          </>
        )}
        {d.usedBy && (
          <>
            <dt>Used by</dt>
            <dd>{d.usedBy}</dd>
          </>
        )}
        {(a.status || project.status) && (
          <>
            <dt>Status</dt>
            <dd>{a.status || project.status}</dd>
          </>
        )}
      </dl>
    </div>
  )
}

export default function Hero() {
  const [detail, setDetail] = useState(null)
  const [ready, setReady] = useState(!hasWebGL)
  const [skip, setSkip] = useState(true)
  const [active, setActive] = useState(null)
  const [request, setRequest] = useState(null)
  const phoneRef = useRef(null)

  const openApp = id => {
    setDetail(id)
    setSkip(true)
    setRequest(r => ({ id, n: (r?.n ?? 0) + 1 }))
    const box = phoneRef.current?.getBoundingClientRect()
    if (box && (box.top < 0 || box.bottom > window.innerHeight + 120)) {
      phoneRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <header className={`hero ${ready ? 'ready' : 'intro'}`}>
      {detail ? (
        <div className="hero-text hero-detail">
          <AppDetail id={detail} onBack={() => setDetail(null)} />
        </div>
      ) : (
        <>
          <div className="hero-text hero-intro">
            <span className="eyebrow">Learning Sciences × Software Engineering</span>
            <h1>
              Designing <em>Evidence‑Driven</em><br />
              Learning Systems
            </h1>
            <p className="lede">
              I work at the intersection of learning sciences, empirical research, and software
              engineering—translating classroom problems into working prototypes, instrumenting
              learning metrics, and iterating with real learners and teachers.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={CV_URL}>Download CV (PDF)</a>
              <a className="btn btn-ghost" href={`mailto:${CONTACT_EMAIL}`}>
                Email Me <span className="btn-sub">{CONTACT_EMAIL}</span>
              </a>
            </div>
          </div>
          <div className="hero-text hero-apps">
            <p className="hero-hint">Tap a project to run it on the phone.</p>
            <AppList onPick={openApp} active={active} />
            <a href="#projects" className="hero-link">See all projects ↓</a>
          </div>
        </>
      )}

      <div className="hero-phone" ref={phoneRef}>
        {hasWebGL ? (
          <Suspense fallback={<div className="phone-stage-placeholder" />}>
            <PhoneScene onIntroDone={() => setReady(true)} skip={skip}>
              <Simulator request={request} start="english-town" onView={setActive} />
            </PhoneScene>
          </Suspense>
        ) : (
          <FlatPhone request={request} onView={setActive} />
        )}
        {!ready && (
          <button type="button" className="skip-intro" onClick={() => setSkip(true)}>Skip intro ›</button>
        )}
      </div>
    </header>
  )
}
