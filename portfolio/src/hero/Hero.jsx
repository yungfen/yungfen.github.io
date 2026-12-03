import { lazy, Suspense, useRef, useState } from 'react'
import Simulator from '../sim/Simulator.jsx'
import IdeaBubbles, { ideas } from './IdeaBubbles.jsx'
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

function FlatPhone({ request }) {
  return (
    <div className="flat-phone">
      <Simulator request={request} />
    </div>
  )
}

// Preview of first-glance layouts: ?layout=A|B|C|D (no param = current homepage).
const layout = new URLSearchParams(window.location.search).get('layout')
const TOUR = ['english-town', 'make-time', 'bible', 'festivals']
const thumbs = {
  'english-town': '/sim/video/english-town.jpg',
  'make-time': '/sim/video/make-time.jpg',
  bible: '/sim/video/bible.jpg',
  festivals: '/sim/video/festivals.jpg',
  'book-collector': '/sim/book-1-1.jpg',
  clipway: '/sim/clipway-1.jpg'
}
const kindLabel = { web: 'Web app', ios: 'iOS · TestFlight', appinventor: 'Android' }

function Glance({ onPick, active }) {
  return (
    <div className="glance" role="list" aria-label="My apps">
      {ideas.map(({ app: id }) => {
        const a = appById[id]
        return (
          <button key={id} type="button" role="listitem" className={`glance-tile${active === id ? ' on' : ''}`} onClick={() => onPick(id)}>
            <span className="glance-img" style={{ background: a.bg }}>
              {thumbs[id] ? <img src={thumbs[id]} alt="" loading="lazy" /> : <span>{a.icon}</span>}
            </span>
            <strong>{a.name}</strong>
          </button>
        )
      })}
    </div>
  )
}

function AppList({ onPick, active }) {
  return (
    <ul className="applist">
      {ideas.map(({ app: id }) => {
        const a = appById[id]
        return (
          <li key={id}>
            <button type="button" className={`applist-row${active === id ? ' on' : ''}`} onClick={() => onPick(id)}>
              <span className="ios-icon sm" style={iconStyle(a)}>{iconGlyph(a)}</span>
              <span className="applist-text"><strong>{a.name}</strong><span>{a.tagline}</span></span>
              <span className="applist-kind">{kindLabel[a.kind] || ''}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}

export default function Hero() {
  const [ready, setReady] = useState(!hasWebGL)
  const [skip, setSkip] = useState(layout === 'D')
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
    <header className={`hero ${ready ? 'ready' : 'intro'}${layout ? ` layout-${layout}` : ''}`}>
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
        {!layout && (
          <>
            <p className="hero-hint">💭 Every app started as a question. Tap one to see what it became.</p>
            <IdeaBubbles onPick={openApp} />
          </>
        )}
        {layout === 'A' && (
          <>
            <p className="hero-hint">8 apps, each from a real classroom or everyday question. Tap one to watch it on the phone.</p>
            <IdeaBubbles onPick={openApp} named active={active} />
          </>
        )}
        {layout === 'B' && (
          <>
            <p className="hero-hint">8 apps. Tap one to watch it on the phone →</p>
            <Glance onPick={openApp} active={active} />
          </>
        )}
        {layout === 'C' && (
          <>
            <p className="hero-hint">▶ The phone is playing my apps. Tap a question to jump to one.</p>
            <IdeaBubbles onPick={openApp} named active={active} />
          </>
        )}
        {layout === 'D' && (
          <>
            <p className="hero-stats"><b>8</b> apps · <b>4</b> live on the web · <b>2</b> iOS betas · <b>1</b> Android</p>
            <AppList onPick={openApp} active={active} />
          </>
        )}
        <a href="#projects" className="hero-link">See all projects ↓</a>
      </div>

      <div className="hero-phone" ref={phoneRef}>
        {hasWebGL ? (
          <Suspense fallback={<div className="phone-stage-placeholder" />}>
            <PhoneScene onIntroDone={() => setReady(true)} skip={skip}>
              <Simulator request={request} start={layout === 'A' || layout === 'B' ? 'english-town' : layout === 'C' || layout === 'D' ? 'english-town' : 'lock'} tour={layout === 'C' || layout === 'D' ? TOUR : null} onView={setActive} />
            </PhoneScene>
          </Suspense>
        ) : (
          <FlatPhone request={request} />
        )}
        {layout === 'C' && active && appById[active] && (
          <p className="tour-caption"><strong>{appById[active].name}</strong> · {appById[active].tagline}</p>
        )}
        {!ready && (
          <button type="button" className="skip-intro" onClick={() => setSkip(true)}>Skip intro ›</button>
        )}
      </div>
    </header>
  )
}
