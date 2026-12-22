import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './edge-ai.css'
import './foundation-overview.css'
import logo from './assets/logo_colored.svg'
import { trackEvent } from './lib/db'

void trackEvent('foundation_overview_page_view')

const modules = [
  {
    number: '0',
    title: 'Orientation',
    summary: 'Understand AI, ML, deep learning, and TinyML; trace the sensor-to-action pipeline; and learn when the edge makes more sense than the cloud.',
    focus: 'The AI landscape, sensor-to-action systems, and choosing between cloud and edge.',
    week: 'Week 0',
    board: 'No board needed',
  },
  {
    number: '1',
    title: 'Data',
    summary: 'Collect, clean, label, and split sensor data honestly, using Python, NumPy, pandas, and practical statistics.',
    focus: 'Reliable data collection, preparation, labeling, and evaluation splits.',
    week: 'Week 1',
    board: 'No board needed',
  },
  {
    number: '2',
    title: 'Machine learning',
    summary: 'Work with classic models, loss, gradient descent, overfitting, and metrics that matter when the interesting class is rare.',
    focus: 'Classic models, training, overfitting, and meaningful evaluation metrics.',
    week: 'Week 2',
    board: 'No board needed',
  },
  {
    number: '3',
    title: 'Deep learning',
    summary: 'Build compact neural networks for images and audio with CNNs, transfer learning, spectrograms, and a close eye on model size.',
    focus: 'Compact image and audio models, transfer learning, parameters, and MACs.',
    week: 'Week 3',
    board: 'No board needed',
  },
  {
    number: '4a',
    title: 'Edge AI engineering',
    summary: 'Export, quantize, and profile models; work with formats and runtimes; and use parity checks to keep deployment honest.',
    focus: 'Model export, quantization, runtimes, profiling, and parity checks.',
    week: 'Week 4',
    board: 'No board needed',
  },
  {
    number: '4b',
    title: 'Embedded foundations',
    summary: 'Learn C firmware, sensors, interrupts, ring buffers, and timers—and how to put a microcontroller to sleep.',
    focus: 'C firmware, sensor interfaces, interrupts, buffers, timers, and low power.',
    week: 'Week 5',
    board: 'Board needed (first use)',
  },
  {
    number: '5',
    title: 'TinyML on hardware',
    summary: 'Run a quantized model on real silicon in real time while staying within the device’s memory budget.',
    focus: 'Real-time on-device inference within hardware and memory constraints.',
    week: 'Week 6',
    board: 'Board needed',
  },
  {
    number: '6',
    title: 'Ship: the capstone',
    summary: 'Bring the work together with tests, CI, robustness, versioning, privacy, and an honest benchmark report.',
    focus: 'Testing, CI, robustness, versioning, privacy, and benchmarking.',
    week: 'Week 7',
    board: 'Board needed',
  },
]

const weeklyModules = modules.map(({ number, title, week, board }) => ({
  week: week.replace('Week ', ''),
  module: number,
  theme: title,
  board,
}))

const specializations = [
  {
    title: 'DSP, audio, and sensor ML',
    rigor: 'Fixed-point math, filters, real-time buffering',
    roles: 'Audio ML, sensor algorithms, wearables',
  },
  {
    title: 'Optimization and runtimes',
    rigor: 'C++ for inference, operator debugging',
    roles: 'TinyML, model optimization, edge inference',
  },
  {
    title: 'Firmware and connected hardware',
    rigor: 'RTOS, DMA, linker scripts, wireless, JTAG',
    roles: 'Firmware, embedded software, IoT',
  },
  {
    title: 'Edge MLOps and verification',
    rigor: 'Linux, containers, hardware-in-the-loop, fleet rollback',
    roles: 'Edge QA/test, embedded MLOps',
  },
]

const pacing = [
  {
    pace: 'Intensive (25–35 h/week)',
    foundation: '2.5–3 months',
    specialization: '4–5 months',
  },
  {
    pace: 'Alongside classes (10–15 h/week)',
    foundation: '5–8 months',
    specialization: '7–12 months',
  },
  {
    pace: 'Light (5–8 h/week)',
    foundation: '9–12 months',
    specialization: '12–18 months',
  },
]

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="foundation-section-heading">
      <p className="edge-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="foundation-section-description">{description}</p>}
    </div>
  )
}

function WideCards({ items, renderCard, label }) {
  return (
    <div className="foundation-wide-cards" aria-label={label}>
      {items.map((item) => renderCard(item))}
    </div>
  )
}

function DataTable({ caption, headings, rows, className = '' }) {
  return (
    <div className={`foundation-table-scroll ${className}`}>
      <table className="foundation-table">
        <caption>{caption}</caption>
        <thead>
          <tr>{headings.map((heading) => <th scope="col" key={heading}>{heading}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join('-')}>
              {row.map((cell, index) => (
                index === 0
                  ? <th scope="row" key={index}>{cell}</th>
                  : <td key={index}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ModuleCarousel() {
  const trackRef = useRef(null)
  const [canScrollBack, setCanScrollBack] = useState(false)
  const [canScrollForward, setCanScrollForward] = useState(true)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined

    const updateControls = () => {
      setCanScrollBack(track.scrollLeft > 1)
      setCanScrollForward(track.scrollLeft + track.clientWidth < track.scrollWidth - 1)
    }

    updateControls()
    track.addEventListener('scroll', updateControls, { passive: true })
    const resizeObserver = new ResizeObserver(updateControls)
    resizeObserver.observe(track)

    return () => {
      track.removeEventListener('scroll', updateControls)
      resizeObserver.disconnect()
    }
  }, [])

  const scroll = (direction) => {
    const track = trackRef.current
    const firstCard = track?.querySelector('.foundation-module-card')
    if (!track || !firstCard) return

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0
    track.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }

  return (
    <div className="foundation-carousel-shell">
      <div className="foundation-carousel-controls">
        <span>Scroll to explore all 8 modules</span>
        <div>
          <button
            type="button"
            className="foundation-carousel-button"
            aria-label="Scroll to previous modules"
            onClick={() => scroll(-1)}
            disabled={!canScrollBack}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            className="foundation-carousel-button"
            aria-label="Scroll to next modules"
            onClick={() => scroll(1)}
            disabled={!canScrollForward}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      <div className="foundation-carousel-viewport">
        <div className="foundation-module-track" ref={trackRef} aria-label="Foundation module cards">
          {modules.map((module, index) => (
            <article className="foundation-module-card" id={`module-card-${module.number}`} key={module.number}>
              <div className="foundation-module-card-top">
                <span>MODULE {module.number}</span>
                <span>{module.week}</span>
              </div>
              <div className="foundation-module-card-mark" aria-hidden="true">
                <span>{String(index).padStart(2, '0')}</span>
                <i />
              </div>
              <h3>{module.title}</h3>
              <p>{module.summary}</p>
              <div className="foundation-module-focus">
                <span>Core focus</span>
                <p>{module.focus}</p>
              </div>
              <span className="foundation-board-label">
                <span aria-hidden="true">{module.board.startsWith('No') ? '○' : '●'}</span>
                {module.board}
              </span>
              {module.number === '0' && (
                <a className="foundation-module-open" href="/foundation-module-0.html">
                  Start Module 0 <span aria-hidden="true">→</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

function FoundationOverviewPage() {
  return (
    <div className="edge-page foundation-page">
      <a className="edge-skip-link" href="#foundation-main">Skip to content</a>

      <header className="edge-topbar">
        <a className="edge-brand" href="/" aria-label="NandFlow home">
          <img src={logo} alt="" width="34" height="34" />
          <span>NandFlow</span>
        </a>
        <nav className="edge-platform-nav" aria-label="Platform navigation">
          <a href="/">Home</a>
          <a href="/edge-ai.html">Edge AI</a>
          <a href="/#branches">Learning paths</a>
        </nav>
        <a className="edge-nav-cta" href="#module-cards">Explore modules</a>
      </header>

      <main className="foundation-main" id="foundation-main">
        <section className="foundation-hero">
          <a className="foundation-back-link" href="/edge-ai.html">← Edge AI</a>
          <div className="foundation-hero-copy">
            <p className="edge-eyebrow">The learning roadmap · 8 modules</p>
            <h1>Edge AI &amp; <span>TinyML</span><br />Foundation</h1>
            <p className="foundation-hero-lede">
              A free, self-paced, project-first path from the fundamentals to building and shipping TinyML on real hardware.
            </p>
            <p className="foundation-hero-note">
              No deadlines. No job guarantees. Just a clear path, practical projects, and the skills to explain your engineering choices.
            </p>
            <a className="edge-primary-button" href="#modules">
              See the module roadmap <span className="foundation-button-arrow" aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="foundation-hero-art" aria-hidden="true">
            <div className="foundation-orbit foundation-orbit-one" />
            <div className="foundation-orbit foundation-orbit-two" />
            <div className="foundation-hero-chip">
              <span>AI</span>
              <i>ON DEVICE</i>
            </div>
            <div className="foundation-hero-flow">
              <span>Sense</span><b>→</b><span>Learn</span><b>→</b><span>Act</span>
            </div>
          </div>
        </section>

        <div className="edge-content foundation-content">
          <section className="edge-section foundation-how-section" id="how-it-works">
            <SectionHeading
              eyebrow="How this whole thing works"
              title="A clear rhythm, from first idea to working system."
              description="Each module follows the same predictable sequence. The curriculum explains why each topic matters and when to tackle it; the linked resources teach you how."
            />
            <ol className="foundation-rhythm-list">
              <li><span>01</span><div><strong>Prerequisites &amp; objectives</strong><p>Know what you need and what you’ll be able to do.</p></div></li>
              <li><span>02</span><div><strong>Lesson overview</strong><p>See why each core idea matters, in plain English.</p></div></li>
              <li><span>03</span><div><strong>Learning resources</strong><p>Choose what to study, with candid difficulty notes.</p></div></li>
              <li><span>04</span><div><strong>Hands-on projects</strong><p>Build something real—and look things up in a datasheet.</p></div></li>
              <li><span>05</span><div><strong>Check yourself</strong><p>Move on when you can honestly clear the bar.</p></div></li>
            </ol>
            <div className="foundation-difficulty">
              <p className="foundation-difficulty-title">Difficulty notes</p>
              <span><i className="difficulty-gentle" /> <strong>Gentle</strong> — minimal prior friction</span>
              <span><i className="difficulty-steady" /> <strong>Steady</strong> — takes practice and patience</span>
              <span><i className="difficulty-stretch" /> <strong>Stretch</strong> — genuinely difficult; take your time</span>
            </div>
          </section>

          <section className="edge-section" id="release-plan">
            <SectionHeading
              eyebrow="Release plan"
              title="One module a week. No deadlines."
              description="Once a module is live, it stays live. Late joiners simply start at Week 0."
            />
            <WideCards
              label="Weekly module release plan"
              items={weeklyModules}
              renderCard={(item) => (
                <article className="foundation-data-card foundation-release-card" key={item.week}>
                  <span className="foundation-data-kicker">WEEK {item.week}</span>
                  <h3>Module {item.module}</h3>
                  <p>{item.theme}</p>
                  <span className="foundation-data-foot">{item.board}</span>
                </article>
              )}
            />
            <DataTable
              className="foundation-release-table"
              caption="Weekly module release plan"
              headings={['Week', 'Module', 'Theme', 'Board needed']}
              rows={weeklyModules.map((item) => [item.week, item.module, item.theme, item.board])}
            />
          </section>

          <section className="edge-section foundation-modules-section" id="modules">
            <SectionHeading
              eyebrow="The roadmap at a glance"
              title="Eight modules. One foundation."
              description="A concise map of what you’ll take on, in order."
            />
            <ol className="foundation-module-list">
              {modules.map((module) => (
                <li key={module.number}>
                  <a href={`#module-card-${module.number}`}>
                    <span className="foundation-module-list-number">MODULE {module.number}</span>
                    <strong>{module.title}</strong>
                    <span>{module.summary}</span>
                    <span className="foundation-list-arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ol>
          </section>

          <section className="edge-section foundation-cards-section" id="module-cards">
            <div className="foundation-carousel-heading">
              <div>
                <p className="edge-eyebrow">Take a closer look</p>
                <h2>The modules</h2>
              </div>
              <p>Follow the path from your first questions to a tested, real-time model on silicon.</p>
            </div>
            <ModuleCarousel />
          </section>

          <section className="edge-section" id="after-foundation">
            <SectionHeading
              eyebrow="After the foundation"
              title="Ready to go further?"
              description="An optional Track B adds Linux edge and an NPU: cross-compilation, Docker, camera pipelines, and one vendor runtime—TensorRT, OpenVINO, or Hailo."
            />
            <div className="foundation-track-panel">
              <span className="foundation-track-index">OPTIONAL · TRACK B</span>
              <div>
                <h3>Linux edge + NPU</h3>
                <p>Choose one vendor runtime and learn the tradeoffs that come with it.</p>
              </div>
              <span className="foundation-track-options">TensorRT <i>·</i> OpenVINO <i>·</i> Hailo</span>
            </div>
            <p className="foundation-specialization-intro">From there, choose one specialization to go deeper.</p>
            <WideCards
              label="Foundation specializations"
              items={specializations}
              renderCard={(item) => (
                <article className="foundation-data-card foundation-specialization-card" key={item.title}>
                  <h3>{item.title}</h3>
                  <p><span>Extra rigor</span>{item.rigor}</p>
                  <p><span>Target junior roles</span>{item.roles}</p>
                </article>
              )}
            />
            <DataTable
              className="foundation-specialization-table"
              caption="Optional foundation specializations"
              headings={['Specialization', 'Extra rigor', 'Target junior roles']}
              rows={specializations.map((item) => [item.title, item.rigor, item.roles])}
            />
          </section>

          <section className="edge-section" id="pacing">
            <SectionHeading
              eyebrow="Pacing guide"
              title="Ballpark estimates, not binding contracts."
              description="Take the time you need. These are rough estimates, not deadlines."
            />
            <WideCards
              label="Estimated study timelines"
              items={pacing}
              renderCard={(item) => (
                <article className="foundation-data-card foundation-pacing-card" key={item.pace}>
                  <span className="foundation-data-kicker">STUDY PACE</span>
                  <h3>{item.pace}</h3>
                  <div><span>Foundation only</span><strong>{item.foundation}</strong></div>
                  <div><span>Plus one specialization</span><strong>{item.specialization}</strong></div>
                </article>
              )}
            />
            <DataTable
              className="foundation-pacing-table"
              caption="Estimated study timelines"
              headings={['Study pace', 'Foundation only', 'Foundation + one specialization']}
              rows={pacing.map((item) => [item.pace, item.foundation, item.specialization])}
            />
          </section>

          <section className="edge-section foundation-free-section" id="free-and-paid">
            <div className="foundation-free-mark" aria-hidden="true">0<span>∞</span></div>
            <div>
              <p className="edge-eyebrow">Free and paid</p>
              <h2>The curriculum, project briefs, and self-assessments are free. Full stop.</h2>
              <p>Paid options may arrive down the road: project reviews, mentoring, mock interviews, graded assessments, platform extras, and hardware kits. Until then, take the free lunch with our compliments.</p>
            </div>
          </section>

          <footer className="edge-footer">
            <a className="edge-brand" href="/" aria-label="NandFlow home">
              <img src={logo} alt="" width="30" height="30" />
              <span>NandFlow</span>
            </a>
            <span>Making AI in hardware easier to learn, one project at a time.</span>
            <a href="/edge-ai.html">Back to Edge AI</a>
          </footer>
        </div>
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<FoundationOverviewPage />)

export default FoundationOverviewPage
