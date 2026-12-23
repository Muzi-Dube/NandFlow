import { useEffect, useState } from 'react'
import Navbar from './Navbar'
import heroImage from './assets/hero_img.jpg'
import mlImage from './assets/ML.jpg'
import designImage from './assets/design.jpg'
import embeddedImage from './assets/embedded.jpg'
import iotImage from './assets/IoT.jpg'
import roboticsImage from './assets/robotics.jpg'
import arrowDown from './assets/arrow-down.svg'
import linkOutIcon from './assets/link-out-svgrepo-com.svg'
import chipImage from './assets/chip.png'
import unlock from './assets/unlock-svgrepo-com.svg'
import { getCountdownTime } from './lib/countdown'

const specializations = [
  {
    title: 'DSP, audio, and sensor ML',
    description: 'Work with fixed-point math, filters, and real-time buffering for audio and sensor applications.',
    image: embeddedImage,
    alt: 'A microcontroller board used for embedded sensor applications',
  },
  {
    title: 'Optimization and runtimes',
    description: 'Improve inference with C++, operator debugging, and efficient edge runtimes.',
    image: designImage,
    alt: 'Digital hardware used for model acceleration',
  },
  {
    title: 'Firmware and connected hardware',
    description: 'Build low-level firmware and connected devices with RTOS, DMA, wireless, and JTAG.',
    image: roboticsImage,
    alt: 'A processor for real-time connected hardware',
  },
  {
    title: 'Edge MLOps and verification',
    description: 'Verify, package, and roll back models across Linux edge and hardware-in-the-loop fleets.',
    image: iotImage,
    alt: 'Connected electronics used in an edge deployment',
  },
]

const availableFeatures = [
  {
    number: '01',
    title: 'A clear foundation',
    description: 'Start with Applied ML → Edge AI & TinyML and build your understanding one step at a time.',
  },
  {
    number: '02',
    title: 'Step-by-step projects',
    description: 'Follow guided projects with clear prerequisites, so you always know what you need before getting started.',
  },
  {
    number: '03',
    title: 'Curated classrooms',
    description: 'Learn with clear objectives, expected outcomes, and carefully selected free resources.',
  },
]

const upcomingFeatures = [
  'Specialization paths',
  'Learning dashboard',
  'Lab dashboard',
]

const questions = [
  {
    question: 'Do I need prior knowledge?',
    answer: 'Not at all. NandFlow is designed to welcome beginners. Some experience can help, but you do not need any to get started.',
  },
  {
    question: 'Is NandFlow free?',
    answer: 'Yes. You can explore NandFlow’s learning paths, projects, and curated resource recommendations for free.',
  },
  {
    question: 'Do I need to buy hardware?',
    answer: 'Not to get started. Your first projects are designed to be accessible without purchasing hardware.',
  },
  {
    question: 'Do I need to know programming or mathematics?',
    answer: 'No prior knowledge is required. Each project explains what you should know and points you to resources to fill in any gaps.',
  },
  {
    question: 'Do I have to learn every specialization?',
    answer: 'No. Everyone starts with the foundation, then chooses the specialization that interests them. You decide where your learning journey goes.',
  },
  {
    question: 'How long does a learning path take?',
    answer: 'There is no fixed timeline. NandFlow is self-paced, so you can learn, experiment, and progress at a speed that works for you.',
  },
  {
    question: 'Do I need an account?',
    answer: 'Not currently. You can explore NandFlow’s learning resources and projects without creating an account.',
  },
  {
    question: 'Are all recommended learning resources free?',
    answer: 'We recommend resources based on their learning value. Some may be paid, and whenever possible we include free alternatives.',
  },
]

function SectionHeading({ eyebrow, title, description, centered = true }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`} data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function App() {
  const [countdown, setCountdown] = useState(getCountdownTime)

  useEffect(() => {
    const revealItems = document.querySelectorAll('[data-reveal]')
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
    if (countdown.expired) return undefined

    const timerId = window.setInterval(() => {
      setCountdown(getCountdownTime())
    }, 1000)

    return () => window.clearInterval(timerId)
  }, [countdown.expired])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />

      <main id="main-content">
        <section
          id="home"
          className="hero"
          style={{ '--hero-image': `url("${heroImage}")` }}
        >
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow" data-reveal>
              AI, meet the physical world
            </p>
            <h1 data-reveal style={{ '--reveal-delay': '120ms' }}>
              AI isn’t just something you use.
              <span> It’s something you can build.</span>
            </h1>
            <p className="hero-description" data-reveal style={{ '--reveal-delay': '240ms' }}>
              Discover how to bring intelligence into hardware through free,
              hands-on projects—from machine learning to tiny devices.
            </p>
            <div className="hero-actions" data-reveal style={{ '--reveal-delay': '360ms' }}>
              <a className="button button-primary" href="#branches">
                Start your learning path
                <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center ml-2 relative left-3">
                  <img src={arrowDown} alt="" aria-hidden="true" className="w-6 h-6" />
                </div>
              </a>
              <a className="button button-secondary" href="/edge-ai.html#early-access">
                Get early access
                <img className="hero-early-access-icon" src={unlock} alt="" aria-hidden="true" />
              </a>
            </div>
            <div className="hero-countdown" data-reveal style={{ '--reveal-delay': '480ms' }}>
              <span className="hero-countdown-label">{countdown.expired ? 'Sign-ups are closed' : 'Sign-ups close in'}</span>
              <div
                className="hero-countdown-units"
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
            <a className="hero-scroll" href="#about" aria-label="Scroll to discover NandFlow">
              Scroll to explore
            </a>
          </div>
          <div className="hero-image-caption" aria-hidden="true">
            Intelligence, beyond the screen
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="content-width">
            <SectionHeading
              eyebrow="Get to know NandFlow"
              title="A new way to explore the world of AI in hardware."
              description="Make the leap from learning how intelligence works to discovering what it can do in the physical world."
            />
            <div className="learning-journey" data-reveal style={{ '--reveal-delay': '180ms' }}>
              <div className="journey-step">
                <span className="journey-label">Start with the fundamentals</span>
                <strong>Applied ML</strong>
              </div>
              <div className="journey-step journey-step-highlight">
                <span className="journey-label">Bring intelligence to the edge</span>
                <strong>Edge AI &amp; TinyML</strong>
              </div>
              <div className="journey-step">
                <span className="journey-label">Build what you imagine</span>
                <strong>Intelligent hardware</strong>
              </div>
            </div>
          </div>
        </section>

        <section id="branches" className="section branches-section">
          <div className="content-width">
            <SectionHeading
              eyebrow="Your learning path"
              title="Start with the basics. Find your branch."
              description="Build a strong foundation in machine learning, then explore the different ways AI comes to life in hardware."
            />

            <a className="foundation-card" href="/edge-ai.html" data-reveal style={{ '--reveal-delay': '120ms' }}>
              <div className="foundation-image">
                <img src={mlImage} alt="A glowing artificial brain on a computer chip" />
                <span className="image-label">01 / THE FOUNDATION</span>
              </div>
              <div className="foundation-copy">
                <p className="eyebrow">Introduction, start here</p>
                <h3>Applied ML <span aria-hidden="true">→</span><br />Edge AI &amp; TinyML</h3>
                <p>Understand how machine learning works, then discover how to bring it to life on small, low-power devices.</p>
                <span className="text-link">
                  Explore the foundation <span aria-hidden="true">↗</span>
                </span>
              </div>
            </a>

            <div className="specialization-heading" data-reveal>
              <div>
                <p className="eyebrow">Choose your direction</p>
                <h3>Where will curiosity take you?</h3>
              </div>
              <p>Explore an area that sparks your interest.</p>
            </div>

            <div className="specialization-grid">
              {specializations.map((branch, index) => (
                <a
                  className="branch-card"
                  href="#coming-soon"
                  aria-label={`${branch.title} — coming soon`}
                  key={branch.title}
                  data-reveal
                  style={{ '--reveal-delay': `${index * 120}ms` }}
                >
                  <div className="branch-image">
                    <img src={branch.image} alt={branch.alt} loading="lazy" />
                    <span className="branch-index">0{index + 2}</span>
                  </div>
                  <div className="branch-copy">
                    <h4>{branch.title}</h4>
                    <p>{branch.description}</p>
                    <span className="branch-card-link-icon" aria-hidden="true">
                      <img src={linkOutIcon} alt="" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
            <p className="branches-caption" data-reveal>
              Every specialization is designed to take you from beginner to advanced, one project at a time.
            </p>
          </div>
        </section>

        <section id="features" className="section features-section">
          <div className="content-width">
            <SectionHeading
              eyebrow="The NandFlow experience"
              title="More than just learning. Everything you need to start building."
              description="Discover structured learning paths, hands-on projects, and curated resources designed to make AI in hardware approachable."
            />

            <div id="available-now" className="feature-group">
              <div className="feature-group-heading" data-reveal>
                <span className="feature-status status-available"> Available now</span>
                <h3>Your learning journey starts here.</h3>
              </div>
              <div className="feature-grid">
                {availableFeatures.map((feature, index) => (
                  <article
                    className="feature-card"
                    key={feature.number}
                    data-reveal
                    style={{ '--reveal-delay': `${index * 120}ms` }}
                  >
                    <span className="feature-number">{feature.number}</span>
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </article>
                ))}
              </div>
            </div>

            <div id="coming-soon" className="coming-soon-panel" data-reveal>
              <div className="coming-soon-copy">
                <span className="feature-status status-upcoming"> Coming soon</span>
                <h3>More ways to learn are on the way.</h3>
                <p>We’re building tools to help you explore, keep track, and get hands-on.</p>
              </div>
              <ul className="upcoming-list">
                {upcomingFeatures.map((feature, index) => (
                  <li key={feature} style={{ '--reveal-delay': `${index * 120}ms` }}>
                    <span aria-hidden="true">0{index + 1}</span>
                    {feature}
                    <span className="upcoming-arrow" aria-hidden="true">↗</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="vision" className="section vision-section">
          <div className="content-width">
            <div className="vision-panel" data-reveal>
              <div className="vision-copy">
                <p className="eyebrow">Our vision</p>
                <h2>Move beyond software.<br /><span>Bring creativity to hardware.</span></h2>
                <p>
                  In the AI era, the next big idea shouldn’t stop at a screen.
                  We believe learning should be free, and everyone should have
                  the chance to create, experiment, and shape what comes next.
                </p>
                <a className="button button-primary" href="#branches">
                  Find your starting point <span aria-hidden="true">→</span>
                </a>
              </div>
              <img
                className="vision-chip"
                src={chipImage}
                alt="Pink AI chip surrounded by circuit traces"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section id="faq" className="section faq-section">
          <div className="content-width faq-layout">
            <div className="faq-intro">
              <SectionHeading
                eyebrow="Good questions, honest answers"
                title="A few things you might be wondering."
                description="New to AI in hardware? That’s perfectly fine. Here’s what you should know before getting started."
                centered={false}
              />
              <a className="text-link" href="#branches">
                Find your learning path <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="faq-list">
              {questions.map((item, index) => (
                <details
                  className="faq-item"
                  key={item.question}
                  data-reveal
                  style={{ '--reveal-delay': `${index * 90}ms` }}
                >
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-width footer-main">
          <a className="footer-brand" href="#home">Nand<span>Flow</span></a>
          <p>Making AI in hardware easier to learn, one project at a time.</p>
          <div className="footer-links">
            <span>Explore NandFlow</span>
            <a href="#faq">Help</a>
            <a href="#about">About</a>
            <a href="#vision">Vision</a>
            <a href="#features">Features</a>
          </div>
        </div>
        <div className="content-width footer-bottom">
          <span>© 2026 NandFlow. All rights reserved.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}

export default App
