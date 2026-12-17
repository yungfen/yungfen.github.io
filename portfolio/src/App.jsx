import { useEffect, useRef, useState } from 'react'
import './App.css'
import { confirmLeave } from './confirmLeave.js'
import Hero from './hero/Hero.jsx'
import { primaryProjects, otherProjects } from './projects.js'
import { SITE_NAME, CONTACT_EMAIL, CV_URL, GITHUB_URL, LAST_UPDATED } from './site.js'

const SPARKLE_COLORS = ['#e8a09c', '#a98ad6', '#5fb3c1', '#f0b04f']


function MagicCursor() {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(hover: none)').matches) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let particles = []
    let raf

    const resize = () => {
      canvas.width = window.innerWidth * devicePixelRatio
      canvas.height = window.innerHeight * devicePixelRatio
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const spawn = e => {
      for (let i = 0; i < 2; i++) {
        particles.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8 - 0.3,
          size: Math.random() * 2.5 + 1,
          life: 1,
          color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
          spin: Math.random() * Math.PI * 2
        })
      }
      if (particles.length > 120) particles = particles.slice(-120)
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`)
      document.documentElement.style.setProperty('--my', `${e.clientY}px`)
    }
    window.addEventListener('mousemove', spawn)

    const drawStar = (p, r) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.spin)
      ctx.beginPath()
      for (let i = 0; i < 4; i++) {
        ctx.lineTo(0, -r)
        ctx.rotate(Math.PI / 4)
        ctx.lineTo(0, -r * 0.4)
        ctx.rotate(Math.PI / 4)
      }
      ctx.closePath()
      ctx.fillStyle = p.color
      ctx.fill()
      ctx.restore()
    }

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      particles = particles.filter(p => p.life > 0)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        p.life -= 0.02
        p.spin += 0.05
        ctx.globalAlpha = Math.max(p.life, 0)
        drawStar(p, p.size * p.life)
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(tick)
    }
    tick()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', spawn)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="magic-canvas" aria-hidden="true" />
}

function Placeholder({ text }) {
  // Text in [brackets] is still to be filled in by Tiffany; show it so it is easy to spot.
  return /^\[.*\]$/.test(text) ? <span className="todo">{text}</span> : text
}

function PrimaryCard({ project }) {
  const external = project.url && !project.internal
  return (
    <article className={`card pcard accent-${project.accent}${project.featured ? ' featured' : ''}`}>
      <div className="card-media">
        <img src={project.image} alt={project.alt} loading="lazy" />
      </div>
      <div className="card-body">
        <div className="card-top">
          <span className="card-index">{project.subtitle} · {project.year}</span>
        </div>
        <h3>{project.shortTitle ?? project.title}</h3>
        {project.summary && <p className="pcard-summary">{project.summary}</p>}
        <dl className="pcard-steps">
          <dt>Problem</dt>
          <dd>{project.problem}</dd>
          <dt>Method</dt>
          <dd>{project.method}</dd>
          <dt>Evidence</dt>
          <dd>{project.evidence}</dd>
          {project.ethics && (
            <>
              <dt>Data &amp; ethics</dt>
              <dd><Placeholder text={project.ethics} /></dd>
            </>
          )}
        </dl>
        {project.uiNote && <p className="ui-note">{project.uiNote}</p>}
        <div className="tech-row">
          {project.tech.map(t => <span key={t} className="tech">{t}</span>)}
        </div>
        {project.url && (
          <a
            className="pcard-link"
            href={project.url}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer', onClick: confirmLeave } : {})}
          >
            {project.internal ? 'Read the case study →' : 'Try it live ↗'}
          </a>
        )}
      </div>
    </article>
  )
}

function OtherCard({ project }) {
  const body = (
    <>
      <div className="card-media">
        <img src={project.image} alt={project.alt} loading="lazy" />
      </div>
      <div className="card-body">
        <div className="card-top">
          <span className="card-index">{project.platform} · {project.year}</span>
          {project.url ? <span className="card-arrow" aria-hidden="true">↗</span> : project.status && <span className="card-badge">{project.status}</span>}
        </div>
        <h3>{project.title}</h3>
        <p>{project.capability}</p>
        {project.uiNote && <p className="ui-note">{project.uiNote}</p>}
      </div>
    </>
  )
  return project.url ? (
    <a href={project.url} target="_blank" rel="noopener noreferrer" onClick={confirmLeave} className="card small accent-foam">{body}</a>
  ) : (
    <div className="card small static">{body}</div>
  )
}

// Web3Forms access key (public by design; it only lets this form email Tiffany).
// Until it is filled in, Send falls back to opening the visitor's mail app.
const WEB3FORMS_KEY = '6c5357b5-8da8-40a4-bfee-1564faa4afea'

function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleSubmit = async e => {
    e.preventDefault()
    const form = e.target
    const data = new FormData(form)
    const subject = `Portfolio message from ${data.get('name')}`
    if (!WEB3FORMS_KEY) {
      const body = encodeURIComponent(`${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`)
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${body}`
      return
    }
    data.append('access_key', WEB3FORMS_KEY)
    data.append('subject', subject)
    data.append('from_name', 'Portfolio contact form')
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data
      })
      const json = await res.json()
      if (!json.success) throw new Error(json.message)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section">
      <h2 className="section-title">Contact Me</h2>
      <p className="section-lede">If you have any questions or would like to get in touch, feel free to reach out!</p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" required />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required />
        </div>
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" required />
        </div>
        <input type="checkbox" name="botcheck" className="hidden-field" tabIndex="-1" autoComplete="off" />
        <button type="submit" className="send-btn" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send'}
        </button>
        {status === 'sent' && <p className="sent-note">Thanks! Your message was sent. I'll get back to you soon.</p>}
        {status === 'error' && (
          <p className="sent-note">Sorry, that didn't go through. Please email me at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
        )}
      </form>
    </section>
  )
}

function App() {
  return (
    <div className="app">
      <MagicCursor />
      <div className="glow glow-1" />
      <div className="glow glow-2" />
      <div className="cursor-glow" />

      <nav className="navbar">
        <a className="nav-name" href="#">
          <img className="nav-logo" src="/logo.svg" alt="" width="30" height="30" />
          {SITE_NAME}
        </a>
        <div className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href={CV_URL}>CV</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <Hero />

      <main>
        <section id="projects" className="section">
          <h2 className="section-title">Learning Engineering &amp; EdTech Projects</h2>
          <div className="grid">
            {primaryProjects.map(project => <PrimaryCard key={project.title} project={project} />)}
          </div>

          <h2 className="section-title other-title">Other Software Projects</h2>
          <div className="grid small-grid">
            {otherProjects.map(project => <OtherCard key={project.title} project={project} />)}
          </div>
        </section>

        <section id="about" className="section">
          <h2 className="section-title">About</h2>
          <p className="section-lede">
            My work bridges learning sciences, learning engineering, and human-centered software design.
            Grounded in EFL teaching and research experience in Taiwan, I translate learning theory into
            lightweight digital systems, instrument behavioral and discourse indicators, and iterate with
            real learners to study what actually supports learning.
          </p>
          <p className="section-lede">
            I build with AI-assisted development, and I design, test, and iterate with real learners.
          </p>

          <div className="interests">
            <h3>Research Interests</h3>
            <p>
              I am interested in how low-stakes, game-like speaking practice can lower EFL learners' speaking anxiety.
              I am especially interested in oral corrective feedback: which feedback types lead learners to
              repair their own errors (uptake), and how a system can log and code that uptake automatically.
              Methodologically, I want to bring learning-engineering iteration (instrument, test, revise)
              into small classroom deployments.
            </p>
          </div>

          <div className="background">
            <h3>Background</h3>
            <dl>
              <dt>Education</dt>
              <dd><span className="todo">[Degree, major and university]</span></dd>
              <dt>Research Experience</dt>
              <dd><span className="todo">[Research assistant role; literature review and empirical work]</span></dd>
              <dt>Teaching Practice</dt>
              <dd><span className="todo">[EFL teaching experience: level, setting and years]</span></dd>
            </dl>
          </div>

          <div className="about-grid">
            <div className="about-block">
              <h3>Learning Sciences &amp; Research</h3>
              <p>Oral corrective feedback and uptake coding (Lyster &amp; Ranta), learning-metric design, A/B test design, systematic literature search and screening, questionnaire design</p>
            </div>
            <div className="about-block">
              <h3>Learning Engineering &amp; Web</h3>
              <p>JavaScript, TypeScript, React, Three.js, HTML/CSS, Python, Cloudflare Workers, LLM APIs (Claude, Gemini)</p>
            </div>
            <div className="about-block">
              <h3>Prototyping &amp; iOS</h3>
              <p>Swift, SwiftUI, SwiftData, MIT App Inventor, Blender</p>
            </div>
          </div>
        </section>

        <Contact />
      </main>

      <footer>
        <span>© 2026 {SITE_NAME}</span>
        <span className="dot">·</span>
        <a href={`mailto:${CONTACT_EMAIL}`} className="footer-link">{CONTACT_EMAIL}</a>
        <span className="dot">·</span>
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
        <span className="dot">·</span>
        <a href={CV_URL} className="footer-link">CV (PDF)</a>
        <span className="dot">·</span>
        <span>Last updated {LAST_UPDATED}</span>
      </footer>
    </div>
  )
}

export default App
