import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './edge-ai.css'
import logo from './assets/logo_colored.svg'
import edgeVisual from './assets/EDGE_AI.jpeg'
import linkOutIcon from './assets/link-out-svgrepo-com.svg'
import sideBarOpen from './assets/sidebar-open-svgrepo-com.svg'
import sideBarClose from './assets/sidebar-close-svgrepo-com.svg'
import unlock from './assets/unlock-svgrepo-com.svg'
import locked from './assets/lock-alt-svgrepo-com.svg'
import send from './assets/send-svgrepo-com.svg'
import PhoneInput, { getCountries, isValidPhoneNumber } from 'react-phone-number-input'
import 'react-phone-number-input/style.css'
import { saveSignup, trackEvent } from './lib/db'

void trackEvent('edge_ai_page_view')

const countryNames = new Intl.DisplayNames(['en'], { type: 'region' })
const countries = getCountries()
  .map((code) => ({ code, name: countryNames.of(code) || code }))
  .sort((a, b) => a.name.localeCompare(b.name))

const sections = [
  { id: 'edge-hero', label: 'Edge AI' },
  { id: 'welcome', label: 'A place to start' },
  { id: 'what-is-edge-ai', label: 'What is Edge AI?' },
  { id: 'everyday-edge-ai', label: 'Where you see it' },
  { id: 'what-youll-gain', label: 'What you’ll gain' },
  { id: 'learning-works', label: 'How learning works' },
  { id: 'why-nandflow', label: 'Why NandFlow' },
  { id: 'projects', label: 'What you’ll build' },
  { id: 'where-it-leads', label: 'Where it leads' },
  { id: 'early-access', label: 'Early access' },
]

const earlyAccessDeadline = new Date('2026-12-29T13:03:51+05:30').getTime()

function getCountdownTime() {
  const totalSeconds = Math.max(0, Math.floor((earlyAccessDeadline - Date.now()) / 1000))
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return { days, hours, minutes, seconds, expired: totalSeconds === 0 }
}

const outcomes = [
  {
    number: '01',
    title: 'A clear starting point',
    text: 'A phone and a computer are enough to begin. You don’t need an expensive kit.',
  },
  {
    number: '02',
    title: 'Real projects to show',
    text: 'Build four original projects that show what you can do with on-device AI.',
  },
  {
    number: '03',
    title: 'True understanding',
    text: 'Learn how on-device AI works under the hood—not just which buttons to click.',
  },
  {
    number: '04',
    title: 'Room to grow',
    text: 'Connect your new skills to embedded systems, robotics, IoT, and digital hardware.',
  },
  {
    number: '05',
    title: 'Ideas grounded in real life',
    text: 'Understand the technology around you and take a practical step toward adapting it for your community.',
  },
]

const projects = [
  {
    number: '01',
    title: 'Sound and Gesture Classifier on Your Phone',
    level: 'Beginner',
    description: 'Teach your phone to recognize sounds and hand gestures, then deploy your first AI-powered app.',
  },
  {
    number: '02',
    title: 'Offline Plant-Leaf Disease Detector',
    level: 'Beginner to intermediate',
    description: 'Build an app that spots signs of plant-leaf disease without an internet connection.',
  },
  {
    number: '03',
    title: 'Local-Language Voice Command Spotter',
    level: 'Intermediate',
    description: 'Record voice commands in your own language, train a small model, and run it on a device.',
  },
  {
    number: '04',
    title: 'Edge vs. Cloud: Head-to-Head',
    level: 'Advanced',
    description: 'Run the same model on a device and in the cloud to compare speed, data use, and offline behavior.',
  },
]

const reasons = [
  'Starts from zero, with clear ways to fill in any prerequisites.',
  'Explains the important ideas first, then points you to trusted deeper dives.',
  'Sets honest expectations for the level and time needed for optional resources.',
  'Connects projects to real needs, including local crops and your own language.',
  'Builds free options in from the start.',
]

function EdgeAIPage() {
  const [menuOpen, setMenuOpen] = useState(() => window.matchMedia('(min-width: 861px)').matches)
  const [activeSection, setActiveSection] = useState('edge-hero')
  const [formMessage, setFormMessage] = useState('')
  const [formStatus, setFormStatus] = useState('idle')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [phone, setPhone] = useState()
  const [country, setCountry] = useState('SZ')
  const [countdown, setCountdown] = useState(getCountdownTime)

  useEffect(() => {
    const revealItems = document.querySelectorAll('.edge-page [data-reveal]')
    document.documentElement.classList.add('has-motion')

    if (!('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'))
      return () => document.documentElement.classList.remove('has-motion')
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    revealItems.forEach((item) => observer.observe(item))
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('has-motion')
    }
  }, [])

  useEffect(() => {
    const breakpoint = window.matchMedia('(min-width: 861px)')
    const updateMenuForViewport = (event) => setMenuOpen(event.matches)

    breakpoint.addEventListener('change', updateMenuForViewport)
    return () => breakpoint.removeEventListener('change', updateMenuForViewport)
  }, [])

  useEffect(() => {
    if (countdown.expired) return undefined

    const timerId = window.setInterval(() => {
      setCountdown(getCountdownTime())
    }, 1000)

    return () => window.clearInterval(timerId)
  }, [countdown.expired])

  useEffect(() => {
    const targets = sections
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id)
        }
      },
      { threshold: 0.3 },
    )

    targets.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const closeMenuOnMobile = () => {
    if (window.matchMedia('(max-width: 860px)').matches) {
      setMenuOpen(false)
    }
  }

  const handleEarlyAccessSubmit = async (event) => {
    event.preventDefault()
    if (isSubmitting) return

    const form = event.currentTarget
    const formData = new FormData(form)
    const name = String(formData.get('name') || '').trim()
    const field = String(formData.get('experience') || '')

    if (!name) {
      setFormStatus('error')
      setFormMessage('Enter your name.')
      return
    }

    if (!isValidPhoneNumber(phone || '')) {
      setFormStatus('error')
      setFormMessage('Enter a valid WhatsApp number, including its country code.')
      return
    }

    setIsSubmitting(true)
    setFormStatus('idle')
    setFormMessage('Sending your request…')

    try {
      const result = await saveSignup({ name, phone, country, field })
      if (!result.ok) {
        setFormStatus('error')
        setFormMessage(
          result.reason === 'invalid_phone'
            ? 'Enter a valid WhatsApp number, including its country code.'
            : 'We could not save your request. Please try again in a moment.',
        )
        return
      }

      setFormStatus('success')
      setFormMessage(
        result.duplicate
          ? 'This number is already on the early access list.'
          : 'Thanks — your early access request has been saved.',
      )
      form.reset()
      setPhone(undefined)
      setCountry('SZ')
    } catch (error) {
      console.error('Could not submit early access request:', error)
      setFormStatus('error')
      setFormMessage(
        error instanceof Error && error.message.includes('VITE_SUPABASE_')
          ? 'The signup form is not configured yet. Please try again later.'
          : 'We could not save your request. Please try again in a moment.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="edge-page">
      <a className="edge-skip-link" href="#edge-main">Skip to content</a>

      <header className="edge-topbar">
        <a className="edge-brand" href="/" aria-label="NandFlow home">
          <img src={logo} alt="" width="34" height="34" />
          <span>NandFlow</span>
        </a>
        <nav className="edge-platform-nav" aria-label="Platform navigation">
          <a href="/">Home</a>
          <a href="/#branches">Learning paths</a>
          <a href="/#about">About NandFlow</a>
        </nav>
        <a className="edge-nav-cta" href="#early-access">Get early access</a>
      </header>

      <div className={`edge-layout${menuOpen ? ' edge-layout-with-menu' : ''}`}>
        <aside className="edge-toc" id="edge-toc" hidden={!menuOpen} aria-label="Page contents">
          <div className="edge-toc-heading">
            <span>On this page</span>
            <button
              className="edge-toc-close"
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close page contents"
              aria-controls="edge-toc"
              aria-expanded="true"
            >
              <span aria-hidden="true">
                <img src={sideBarClose} alt="sidebar close" width="20" height="20"/>
              </span>
            </button>
          </div>
          <nav aria-label="Page section navigation">
            {sections.map((section) => (
              <a
                className={`edge-toc-link${activeSection === section.id ? ' is-active' : ''}`}
                href={`#${section.id}`}
                aria-current={activeSection === section.id ? 'location' : undefined}
                key={section.id}
                onClick={closeMenuOnMobile}
              >
                {section.label}
              </a>
            ))}
          </nav>
        </aside>

        {!menuOpen && (
          <button
            className="edge-toc-open"
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-controls="edge-toc"
            aria-expanded="false"
          >
            <span aria-hidden="true">
              <img src={sideBarOpen} alt="sidebar open" width="20" height="20"/>
            </span>
          </button>
        )}

        {menuOpen && (
          <button
            className="edge-toc-scrim"
            type="button"
            aria-label="Close page contents"
            onClick={() => setMenuOpen(false)}
          />
        )}

        <main className="edge-main" id="edge-main">
          <section className="edge-hero" id="edge-hero">
            <div className="edge-hero-copy">
              <p className="edge-eyebrow" data-reveal>Your first branch 01</p>
              <h1 data-reveal style={{ '--reveal-delay': '120ms' }}>Edge <span>AI</span></h1>
              <p className="edge-hero-subtitle" data-reveal style={{ '--reveal-delay': '240ms' }}>
                AI that runs on the device itself, not in the cloud.
              </p>
              <p className="edge-hero-description" data-reveal style={{ '--reveal-delay': '360ms' }}>
                Learn how intelligence can live in the devices we use every day—and build your first projects from the ground up.
              </p>
              <a className="edge-primary-button" href="#early-access" data-reveal style={{ '--reveal-delay': '480ms' }}>
                Get early access <img className="edge-button-arrow" src={unlock} alt="" aria-hidden="true" />
              </a>
              <div
                className="edge-countdown"
                data-reveal
                style={{ '--reveal-delay': '600ms' }}
              >
                <span className="edge-countdown-label">{countdown.expired ? 'Sign-ups are closed' : 'Sign-ups close in'}</span>
                <div
                  className="edge-countdown-units"
                  role="timer"
                  aria-label={`${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes, ${countdown.seconds} seconds`}
                >
                  <span><strong>{String(countdown.days).padStart(2, '0')}</strong><small>days</small></span>
                  <i>:</i>
                  <span><strong>{String(countdown.hours).padStart(2, '0')}</strong><small>hours</small></span>
                  <i>:</i>
                  <span><strong>{String(countdown.minutes).padStart(2, '0')}</strong><small>mins</small></span>
                  <i>:</i>
                  <span><strong>{String(countdown.seconds).padStart(2, '0')}</strong><small>secs</small></span>
                </div>
              </div>
            </div>
            <div className="edge-hero-aside" data-reveal style={{ '--reveal-delay': '360ms' }} aria-hidden="true">
              <p>Intelligence, right where it’s needed.</p>
            </div>
            <a className="edge-back-link" href="/">← Home</a>
          </section>

          <div className="edge-content">
            <section className="edge-section edge-welcome" id="welcome" data-reveal>
              <p className="edge-eyebrow">A good place to begin</p>
              <h2>New to AI, electronics, or programming? That’s completely fine.</h2>
              <p>
                We start from the fundamentals, introduce ideas one step at a time, and help you go deeper when you’re ready.
                Getting stuck is part of learning, so take your time.
              </p>
            </section>

            <figure className="edge-visual" data-reveal>
              <img src={edgeVisual} alt="A small connected microcontroller held in front of a laptop" loading="lazy" />
              <figcaption>Start with the devices you already have. Build toward what you can imagine.</figcaption>
            </figure>

            <section className="edge-section" id="what-is-edge-ai">
              <div className="edge-section-heading" data-reveal>
                <p className="edge-eyebrow">The idea, in plain language</p>
                <h2>What is Edge AI?</h2>
              </div>
              <div className="edge-explainer">
                <p>
                  Most AI runs in the cloud: your device sends data to powerful computers far away and waits for an answer.
                  Edge AI runs the AI model directly on the device, right where the data is created.
                </p>
                <p className="edge-explainer-callout">
                  That can mean faster responses, more privacy, and AI that works even without an internet connection.
                </p>
              </div>
            </section>

            <section className="edge-section" id="everyday-edge-ai">
              <div className="edge-section-heading" data-reveal>
                <p className="edge-eyebrow">Closer than you think</p>
                <h2>You may already use it every day.</h2>
                <p className="edge-section-intro">
                  Companies like Google, Apple, NVIDIA, Qualcomm, and Arm build the chips and tools that make on-device AI possible.
                </p>
              </div>
              <div className="edge-example-grid">
                {[
                  ['01', 'Your phone', 'Face recognition and helpful voice assistants.'],
                  ['02', 'On the road', 'Driver-assistance features that react in the moment.'],
                  ['03', 'At work', 'Factory cameras that can spot defects on a production line.'],
                  ['04', 'On the move', 'Health wearables that can monitor you throughout the day.'],
                  ['05', 'In the field', 'Tools like PlantVillage Nuru that help identify crop diseases offline.'],
                ].map(([number, title, description], index) => (
                  <article
                    className="edge-example-card"
                    key={number}
                    data-reveal
                    style={{ '--reveal-delay': `${index * 100}ms` }}
                  >
                    <span>{number}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="edge-section" id="what-youll-gain">
              <div className="edge-section-heading" data-reveal>
                <p className="edge-eyebrow">A path with purpose</p>
                <h2>What you’ll gain</h2>
              </div>
              <div className="edge-outcome-list">
                {outcomes.map((outcome, index) => (
                  <article
                    className="edge-outcome"
                    key={outcome.number}
                    data-reveal
                    style={{ '--reveal-delay': `${index * 100}ms` }}
                  >
                    <span>{outcome.number}</span>
                    <h3>{outcome.title}</h3>
                    <p>{outcome.text}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="edge-section edge-learning-section" id="learning-works">
              <div className="edge-section-heading" data-reveal>
                <p className="edge-eyebrow">Concept first, then make it real</p>
                <h2>How learning works here</h2>
              </div>
              <div className="edge-learning-steps">
                <article data-reveal>
                  <span>01</span>
                  <h3>Understand the idea</h3>
                  <p>Each core concept starts with a clear, plain-language explanation.</p>
                </article>
                  <article data-reveal style={{ '--reveal-delay': '120ms' }}>
                  <span>02</span>
                  <h3>Put it into practice</h3>
                  <p>A hands-on project helps you turn what you learned into something real.</p>
                </article>
                  <article data-reveal style={{ '--reveal-delay': '240ms' }}>
                  <span>03</span>
                  <h3>Go deeper when ready</h3>
                  <p>Optional resources list their level and typical time, so you can choose what fits your day.</p>
                </article>
              </div>
              <p className="edge-calm-note">Go at your own pace. Nothing here is a race, and finishing a project matters more than rushing every link.</p>
            </section>

            <section className="edge-section" id="why-nandflow">
              <div className="edge-why-panel">
                <div className="edge-section-heading" data-reveal>
                  <p className="edge-eyebrow">A learning path designed for you</p>
                  <h2>Why NandFlow?</h2>
                </div>
                <ul>
                  {reasons.map((reason) => <li key={reason}>{reason}</li>)}
                </ul>
              </div>
            </section>

            <section className="edge-section" id="projects">
              <div className="edge-section-heading edge-project-heading" data-reveal>
                <div>
                  <p className="edge-eyebrow">Four projects, one step at a time</p>
                  <h2>What you’ll build</h2>
                </div>
              </div>
              <div className="edge-project-grid">
                {projects.map((project, index) => (
                  <article
                    className="edge-project-card"
                    key={project.number}
                    data-reveal
                    style={{ '--reveal-delay': `${index * 120}ms` }}
                  >
                    <div className="edge-project-meta">
                      <span>{project.number}</span>
                      <span className="edge-level">{project.level}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <span className="edge-unlock-badge">
                       <img src={locked} alt="locked" width="20" height="20"/> 
                      Unlocks in early access
                    </span>
                  </article>
                ))}
              </div>
              <p className="edge-project-note">
                Best taken in order, so each step builds naturally. Already have some experience? Jump ahead to the project that matches your level.
              </p>
            </section>

            <section className="edge-section edge-next-section" id="where-it-leads">
              <div className="edge-next-copy" data-reveal>
                <p className="edge-eyebrow">Your next direction</p>
                <h2>Where it leads</h2>
                <p>
                  Once you complete the four projects, you can branch into deeper Edge AI topics and hardware specializations.
                  TinyML connects directly to the hardware path you choose. You don’t need to explore everything at once—pick one direction and build from there.
                </p>
                <a className="edge-text-link" href="/#branches">
                  Explore all learning paths
                  <img src={linkOutIcon} alt="" aria-hidden="true" />
                </a>
              </div>
              <div className="edge-specialization-list" data-reveal aria-label="Related hardware specializations">
                <span>Embedded systems &amp; firmware</span>
                <span>FPGA &amp; digital hardware</span>
                <span>Robotics &amp; autonomous systems</span>
                <span>IoT &amp; connected hardware</span>
              </div>
            </section>

            <section className="edge-section edge-access-section" id="early-access">
              <div className="edge-access-copy" data-reveal>
                <p className="edge-eyebrow">Be part of the beginning</p>
                <h2>Get early access</h2>
                <p>Early access opens 5 days before the official launch. Leave your WhatsApp number and we’ll message you if we go ahead.</p>
                <p className="edge-form-preview-note">Your details are used only to contact you about early access.</p>
              </div>
              <form className="edge-access-form" data-reveal style={{ '--reveal-delay': '120ms' }} onSubmit={handleEarlyAccessSubmit}>
                <label htmlFor="whatsapp-number">WhatsApp number <span>(select your calling country)</span></label>
                <PhoneInput
                  id="whatsapp-number"
                  className="edge-phone-input"
                  numberInputProps={{ className: 'edge-phone-number' }}
                  name="phone"
                  defaultCountry="SZ"
                  autoComplete="tel"
                  value={phone}
                  onChange={setPhone}
                  placeholder="Enter your number"
                  required
                />
                <label htmlFor="access-name">Name <span>(Full given name)</span></label>
                <input id="access-name" name="name" type="text" autoComplete="name" placeholder="What should we call you?" required/>
                <label htmlFor="signup-country">Country</label>
                <select
                  className="edge-country-select"
                  id="signup-country"
                  name="country"
                  value={country}
                  onChange={(event) => setCountry(event.target.value)}
                  required
                >
                  {countries.map(({ code, name }) => (
                    <option key={code} value={code}>{name}</option>
                  ))}
                </select>
                <fieldset>
                  <legend>Which best describes you?</legend>
                  <div className="edge-radio-options">
                    {[
                      ['Student', 'student'],
                      ['Professional', 'professional'],
                      ['AI/ML enthusiast', 'ai_ml_enthusiast'],
                      ['New to/interested in tech', 'new_to_tech'],
                      ['Other', 'other'],
                    ].map(([answer, value]) => (
                      <label key={answer}>
                        <input type="radio" name="experience" value={value} required />
                        <span>{answer}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <p className="edge-consent">If we launch, we’ll message you once on WhatsApp.</p>
                <button className="edge-primary-button" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending…' : 'Request early access'} <img src={send} alt="" width="25"/>
                </button>
                <p className={`edge-form-message${formStatus === 'success' ? ' is-success' : ''}`} role="status" aria-live="polite">{formMessage}</p>
              </form>
            </section>
          </div>

          <footer className="edge-footer">
            <a className="edge-brand" href="/" aria-label="NandFlow home">
              <img src={logo} alt="" width="30" height="30" />
              <span>NandFlow</span>
            </a>
            <span>Making AI in hardware easier to learn, one project at a time.</span>
            <a href="/">Back to NandFlow</a>
          </footer>
        </main>
      </div>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<EdgeAIPage />)

export default EdgeAIPage
