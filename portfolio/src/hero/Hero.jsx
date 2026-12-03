import { lazy, Suspense, useRef, useState } from 'react'
import Simulator from '../sim/Simulator.jsx'
import { appById, iconStyle, iconGlyph } from '../sim/apps.js'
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
const ideas = [
  { app: 'english-town', q: 'What if we could learn English in a virtual town?' },
  { app: 'tutoring', q: 'What if a quiz could be built from the textbook in minutes?' },
  { app: 'transport', q: 'What if kids learned vehicle words with pictures and sound?' },
  { app: 'book-collector', q: 'What if my bookshelf had an AI reading buddy?' },
  { app: 'clipway', q: 'What if saved posts became a trip plan?' },
  { app: 'make-time', q: 'What if my to-do list followed me everywhere?' },
  { app: 'bible', q: 'What if a daily verse came in two languages?' },
  { app: 'festivals', q: 'What if festivals could teach English culture?' }
]

function AppList({ onPick, active }) {
  return (
    <ul className="applist">
      {ideas.map(({ app: id, q }) => {
        const a = appById[id]
        return (
          <li key={id}>
            <button type="button" className={`applist-row${active === id ? ' on' : ''}`} onClick={() => onPick(id)}>
              <span className="ios-icon sm" style={iconStyle(a)}>{iconGlyph(a)}</span>
              <span className="applist-text"><strong>{a.name}</strong><span>{q}</span></span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}

export default function Hero() {
  const [ready, setReady] = useState(!hasWebGL)
  const [skip, setSkip] = useState(true)
  const [active, setActive] = useState(null)
  const [request, setRequest] = useState(null)
  const phoneRef = useRef(null)

  const openApp = id => {
    setSkip(true)
    setRequest(r => ({ id, n: (r?.n ?? 0) + 1 }))
    const box = phoneRef.current?.getBoundingClientRect()
    if (box && (box.top < 0 || box.bottom > window.innerHeight + 120)) {
      phoneRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <header className={`hero ${ready ? 'ready' : 'intro'}`}>
      <div className="hero-text">
        <span className="eyebrow">Yung-Fen (Tiffany) Liu · Digital Portfolio</span>
        <h1>
          Turn ideas<br />
          <em>into products</em>
        </h1>
        <p className="lede">
          Welcome to my digital portfolio — tools for English teachers and learners,
          plus apps for the things I love. Web and iOS apps designed, built, and
          deployed through AI-agent-driven development with Claude Code.
        </p>
        <p className="hero-hint">8 apps, each from a real classroom or everyday question. Tap one to use it on the phone.</p>
        <AppList onPick={openApp} active={active} />
        <a href="#projects" className="hero-link">See all projects ↓</a>
      </div>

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
