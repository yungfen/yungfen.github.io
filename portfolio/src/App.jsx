import { useEffect, useRef, useState } from 'react'
import './App.css'
import { confirmLeave } from './confirmLeave.js'
import Hero from './hero/Hero.jsx'
import { learnerProjects, toolProjects, moreProjects, earlierProjects } from './projects.js'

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

function Points({ items }) {
  return (
    <ul className="card-points">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  )
}

function ProjectCard({ project }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={confirmLeave}
      className={`card accent-${project.accent}${project.featured ? ' featured' : ''}`}
    >
      <div className="card-media">
        <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
      </div>
      <div className="card-body">
        <div className="card-top">
          <span className="card-index">{project.subtitle}{project.year ? ` · ${project.year}` : ''}</span>
          <span className="card-arrow">↗</span>
        </div>
        <h3>{project.title}</h3>
        {project.summary ? <p className="card-summary">{project.summary}</p> : <Points items={project.description} />}
        {project.platforms && (
          <div className="platforms">
            {project.platforms.map(p => <span key={p}>{p}</span>)}
          </div>
        )}
        <div className="tech-row">
          {project.tech.map(t => <span key={t} className="tech">{t}</span>)}
        </div>
      </div>
    </a>
  )
}

function Gallery({ title, images }) {
  const [index, setIndex] = useState(0)
  const go = step => setIndex(i => (i + step + images.length) % images.length)

  return (
    <div className="card-media gallery">
      <img src={images[index]} alt={`${title} screenshot ${index + 1} of ${images.length}`} loading="lazy" />
      <button type="button" className="gallery-btn prev" onClick={() => go(-1)} aria-label="Previous screenshot">‹</button>
      <button type="button" className="gallery-btn next" onClick={() => go(1)} aria-label="Next screenshot">›</button>
      <div className="gallery-dots">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            className={i === index ? 'active' : ''}
            onClick={() => setIndex(i)}
            aria-label={`Show screenshot ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

function SideCard({ project }) {
  return (
    <div className={`card static side accent-${project.accent}`}>
      {project.gallery ? (
        <Gallery title={project.title} images={project.gallery} />
      ) : project.image ? (
        <div className="card-media">
          <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
        </div>
      ) : (
        <div className="card-media side-media" aria-hidden="true">
          <span>{project.icon}</span>
        </div>
      )}
      <div className="card-body">
        <div className="card-top">
          <span className="card-index">{project.subtitle}{project.year ? ` · ${project.year}` : ''}</span>
          <span className="card-badge">{project.status ?? 'In progress'}</span>
        </div>
        <h3>{project.title}</h3>
        {project.summary && <p className="card-summary">{project.summary}</p>}
        <Points items={project.description} />
        {project.features && (
          <details className="features">
            <summary>Features</summary>
            <ul>
              {project.features.map(f => <li key={f}>{f}</li>)}
            </ul>
          </details>
        )}
        <div className="platforms">
          {project.platforms.map(p => <span key={p}>{p}</span>)}
        </div>
        <div className="tech-row">
          {project.tech.map(t => <span key={t} className="tech">{t}</span>)}
        </div>
      </div>
    </div>
  )
}

function ProjectGrid({ items }) {
  return (
    <div className="grid">
      {items.map(project => project.url
        ? <ProjectCard key={project.title} project={project} />
        : <SideCard key={project.title} project={project} />
      )}
    </div>
  )
}

function EarlierCard({ project }) {
  const inner = (
    <>
      <div className="card-media">
        <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
      </div>
      <div className="card-body">
        <div className="card-top">
          <span className="card-index">{project.year}</span>
          {project.url && <span className="card-arrow">↗</span>}
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {project.note && <p className="card-note">{project.note}</p>}
        <div className="tech-row">
          {project.tech.map(t => <span key={t} className="tech">{t}</span>)}
        </div>
      </div>
    </>
  )
  return project.url ? (
    <a href={project.url} target="_blank" rel="noopener noreferrer" onClick={confirmLeave} className="card earlier accent-rose">
      {inner}
    </a>
  ) : (
    <div className="card earlier static">{inner}</div>
  )
}

// Web3Forms access key (public by design; it only lets this form email Tiffany).
// Until it is filled in, Send falls back to opening the visitor's mail app.
const WEB3FORMS_KEY = '6c5357b5-8da8-40a4-bfee-1564faa4afea'
const CONTACT_EMAIL = 'tiff2021any@gmail.com'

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
      <p className="section-lede">
        If you have any questions or would like to get in touch, feel free to reach out at{' '}
        <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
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
          Yung-Fen Liu
        </a>
        <div className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <Hero />

      <main>
        <section id="projects" className="section">
          <h2 className="section-title">Selected Work in Education</h2>
          <ProjectGrid items={learnerProjects} />

          <h3 className="section-subtitle">Selected Personal Tools</h3>
          <ProjectGrid items={toolProjects} />

          <h3 className="section-subtitle">More Projects</h3>
          <ProjectGrid items={moreProjects} />

          <h2 className="section-title earlier-title">Earlier Projects</h2>
          <div className="grid">
            {earlierProjects.map(project => (
              <EarlierCard key={project.title} project={project} />
            ))}
          </div>
        </section>

        <section id="about" className="section">
          <h2 className="section-title">About Me</h2>
          <p className="section-lede about-lede">
            My work sits at the intersection of EFL pedagogy, learning engineering, and
            human-centered software design. Teaching English in Taiwan showed me where
            learners get stuck and where teachers lose time—now I build and study
            lightweight tools to close those gaps.
          </p>

          <h3 className="section-subtitle">Background</h3>
          <div className="about-grid">
            <div className="about-block">
              <h3>Education</h3>
              <p>[學歷與科系]</p>
            </div>
            <div className="about-block">
              <h3>Teaching</h3>
              <p>[英語教學經歷]</p>
            </div>
            <div className="about-block">
              <h3>Research Assistant</h3>
              <p>[研究助理與文獻回顧經驗]</p>
            </div>
          </div>

          <h3 className="section-subtitle">Skills</h3>
          <div className="about-grid">
            <div className="about-block">
              <h3>Pedagogy &amp; Research</h3>
              <p>EFL instruction, literature review, classroom-based research design, learning analytics</p>
            </div>
            <div className="about-block">
              <h3>EdTech &amp; Web</h3>
              <p>HTML, JavaScript, TypeScript, React, Python, AI-assisted tool design</p>
            </div>
            <div className="about-block">
              <h3>iOS &amp; SwiftUI</h3>
              <p>Swift, SwiftUI, SwiftData, TestFlight releases</p>
            </div>
          </div>

          <h3 className="section-subtitle">Interests</h3>
          <p className="section-lede">
            Learning languages (Japanese, Korean, German, Spanish, and French),
            traveling, photography, and badminton.
          </p>
        </section>

        <Contact />
      </main>

      <footer>
        <span>© 2026 Tiffany Liu (Yung-Fen Liu)</span>
        <span className="dot">·</span>
        <a href="https://github.com/yungfen" target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
      </footer>
    </div>
  )
}

export default App
