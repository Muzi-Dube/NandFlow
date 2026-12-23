import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import confetti from 'canvas-confetti'
import { AnimatePresence, motion } from 'motion/react'
import './index.css'
import './edge-ai.css'
import './foundation-module-0.css'
import logo from './assets/logo_colored.svg'
import rulesVsLearning from './assets/traditional_approach_vs_AI.png'
import aiUmbrella from './assets/AI_umbrella.png'
import cloudVsEdge from './assets/cloud_vs_edge.png'
import factoryDataPipeline from './assets/data_pipeline.jpg'
import wearableExample from './assets/smart-wearable.jpeg'
import whyNowIllustration from './assets/why_now.jpeg'
import sideBarOpen from './assets/sidebar-open-svgrepo-com.svg'
import sideBarClose from './assets/sidebar-close-svgrepo-com.svg'
import { trackEvent } from './lib/db'

void trackEvent('foundation_module_0_page_view')

const contents = [
  ['what-you-need', 'What You Need to Walk In'],
  ['outcomes', 'What You’ll Be Able to Do'],
  ['everyday-ai', 'AI in Everyday Life (or: The Quiet Takeover)'],
  ['all-new', "Wait, but isn't this all new?"],
  ['why-now', 'Why Now? Three Things Finally Caught Up'],
  ['ai-family', 'AI Is an Umbrella'],
  ['machine-learning', 'What Is Machine Learning?'],
  ['ml-vs-dl', 'Machine Learning vs. Deep Learning'],
  ['words-you-need', 'The Words You Need'],
  ['sensor-to-action', 'From Sensor to Action'],
  ['cloud-or-edge', 'Cloud or Edge?'],
  ['where-edge-ai-is-used', 'Where Edge AI Is Used'],
  ['projects', 'Projects'],
  ['project-one', 'Project 1: Rules vs. Learning (Part One)'],
  ['project-two', 'Project 2: Edge or Cloud?'],
  ['before-move-on', 'Before You Move On'],
  ['recap', 'Recap'],
  ['check-yourself', 'Check Yourself'],
  ['references', 'References'],
]

const courseModules = [
  { number: '0', title: 'Orientation', href: '/foundation-module-0.html' },
  { number: '1', title: 'Data', href: '/foundation-overview.html#module-card-1' },
  { number: '2', title: 'Machine learning', href: '/foundation-overview.html#module-card-2' },
  { number: '3', title: 'Deep learning', href: '/foundation-overview.html#module-card-3' },
  { number: '4a', title: 'Edge AI engineering', href: '/foundation-overview.html#module-card-4a' },
  { number: '4b', title: 'Embedded foundations', href: '/foundation-overview.html#module-card-4b' },
  { number: '5', title: 'TinyML on hardware', href: '/foundation-overview.html#module-card-5' },
  { number: '6', title: 'Ship: the capstone', href: '/foundation-overview.html#module-card-6' },
]

const milestones = [
  ['1950', <>Alan Turing asks the question that refuses to die: <em>"Can machines think?"</em></>],
  ['1956', <>The Dartmouth workshop officially names the field "Artificial Intelligence" and modestly assumes it’ll mostly be wrapped up over a summer.</>],
  ['1958', <>Frank Rosenblatt builds the perceptron, an early machine that actually learns from examples instead of waiting for orders.</>],
  ['1970s–1990s', <><strong>The AI Winters.</strong> Overpromises collide with slow computers and tiny datasets. Funding packs its bags and leaves, twice.</>],
  ['2012', <>AlexNet crushes a major image-recognition competition using a deep neural network. The room gets very quiet, then very loud.</>],
  ['2017', <>Researchers publish the Transformer architecture—the quiet blueprint behind today’s large language models.</>],
  ['2022', <>ChatGPT drops, turning AI from a niche research hobby into a household utility overnight.</>],
]

const terms = [
  ['Data', 'The raw examples you collect', 'Accelerometer recordings'],
  ['Feature', 'A measurable signal you pull out of the data', 'How much the motion varies'],
  ['Label', 'The ground-truth answer attached to an example', '"walking" or "sitting"'],
  ['Model', 'The function that maps inputs to a prediction', 'The classifier guessing your activity'],
  ['Parameters', 'The internal knobs tuned during learning', 'The threshold value it settles on'],
  ['Training', 'Adjusting parameters against examples to reduce error', 'Fitting on your pocket recordings'],
  ['Inference', 'Running a trained model on fresh input', 'Guessing what you’re doing right now'],
]

const pipeline = [
  ['Sensor', 'The accelerometer turns physical motion into a tiny electrical signal, sampled into numbers many times a second.'],
  ['Preprocessing', 'The signal gets cleaned, filtered, and chopped into short windows.'],
  ['Model', 'Each window goes in for evaluation.'],
  ['Prediction', 'The system makes a call, such as "walking".'],
  ['Action', 'The device increments your step count and buzzes a motor when you hit your goal.'],
]

const cloudEdgeTradeoffs = [
  ['Response speed', 'Zero network hop, though local silicon can bottleneck', 'Serious compute, hostage to latency'],
  ['Privacy', 'Raw signals can stay in your pocket', 'Data leaves your device'],
  ['Power', 'Inference burns local energy', 'Transmitting data burns radio energy'],
  ['Cost', 'Mostly upfront hardware', 'Recurring bandwidth and server rent'],
  ['Connectivity', 'Survives offline dead zones', 'Needs a live link'],
  ['Model size', 'Tightly capped', 'Room for giants'],
]

const applications = [
  {
    domain: 'Agriculture',
    scenario: 'A phone checks a maize leaf for signs of disease',
    example: <><strong>PlantVillage / Nuru-style field apps</strong> using on-device vision models to flag crop pests and leaf issues</>,
    reason: 'Fields routinely have weak or nonexistent cellular signal',
  },
  {
    domain: 'Health',
    scenario: 'A wearable flags an unusual heart rhythm',
    example: <><strong>Apple Watch</strong> irregular rhythm / AFib detection running on-device sensor analysis</>,
    reason: 'Sensitive biometrics plus immediate local alerts',
    image: wearableExample,
    imageAlt: 'A smart wearable recording health data',
  },
  {
    domain: 'Manufacturing',
    scenario: 'A sensor hears a bearing start to fail',
    example: <><strong>STMicroelectronics NanoEdge AI</strong>: motor anomaly detection that learns “normal” vibration and flags faults on a microcontroller</>,
    reason: 'Spots trouble on site without streaming raw vibration data to a server',
  },
  {
    domain: 'Consumer devices',
    scenario: 'A speaker listens for its wake word',
    example: <><strong>Smart speakers &amp; voice assistants</strong> (e.g., local keyword spotting on Echo/Nest hardware)</>,
    reason: 'Always-on low power, with less raw audio leaving the room',
  },
]

const references = [
  {
    before: 'Rovai, M. J. ',
    title: 'Embedded ML (TinyML): Intro & Applications',
    after: ' (slides).',
    href: 'https://tinyml.seas.harvard.edu/SustainableDev-24/assets/slides/03-rovai-TinyML_Introduction.pdf',
  },
  {
    before: 'Edge Impulse. ',
    title: 'What is Edge AI',
    after: ' (video).',
    href: 'https://www.youtube.com/watch?v=QXuvUW4B7jU',
  },
  {
    title: 'Machine Learning vs Deep Learning',
    after: ' (video).',
    href: 'https://www.youtube.com/watch?v=q6kJ71tEYqM',
  },
  {
    before: 'DigitalOcean. ',
    title: 'Edge computing vs cloud computing',
    after: '.',
    href: 'https://www.digitalocean.com/resources/articles/edge-computing-vs-cloud-computing',
  },
  {
    before: 'EngineersGarage. ',
    title: 'Building AI for embedded and edge devices, Part 1',
    after: ' (optional).',
    href: 'https://www.engineersgarage.com/building-ai-for-embedded-and-edge-devices-part-1/',
  },
]

const checkQuestions = [
  {
    question: 'A thermostat turns on the heating below 18°C and is sold as "AI-powered". What is it doing?',
    options: [
      'Machine learning, because it reacts to sensor data',
      'Following a rule that a human wrote',
      'Deep learning, because it decides without help',
      'Training a model each time the temperature changes',
    ],
    answer: 1,
    correct: 'Nothing was learned from examples. Reacting to a sensor or acting automatically does not make something machine learning.',
    explanations: [
      'Sensor input can trigger a rule, but the thermostat has not learned a pattern from examples.',
      'This is the right answer: the threshold below 18°C is a hand-written rule.',
      'Deep learning is a type of machine learning and would require a trained neural network, not a fixed thermostat threshold.',
      'The temperature changing does not train a model; the thermostat simply applies the threshold.',
    ],
  },
  {
    question: 'In a walking vs. sitting classifier, which is the label?',
    options: [
      'The raw accelerometer readings in a recording',
      'The average magnitude calculated from a clip',
      'The activity name attached to an example',
      'The threshold value that separates the clips',
    ],
    answer: 2,
    correct: 'The label is the known answer: "walking" or "sitting".',
    explanations: [
      'Raw accelerometer readings are the input data, not the answer attached to an example.',
      'Average magnitude is a feature calculated from the data.',
      'This is the right answer: "walking" or "sitting" is the known answer used to train the classifier.',
      'A threshold is a learned or chosen decision boundary, not the label.',
    ],
  },
  {
    question: 'Which of these is inference?',
    options: [
      'Using your chosen threshold to classify a new clip',
      'Recording labelled clips of sitting and walking',
      'Adjusting the threshold after seeing labelled mistakes',
      'Calculating the average that sets your threshold',
    ],
    answer: 0,
    correct: 'Inference applies a finished rule to fresh input.',
    explanations: [
      'This is the right answer: a chosen threshold is applied to a new clip to make a prediction.',
      'Recording labelled clips is data collection for the example set used in training.',
      'Adjusting the threshold from labelled mistakes is part of choosing or tuning the rule.',
      'Calculating the average that sets the threshold is part of training or model setup.',
    ],
  },
  {
    question: 'Which statement is correct?',
    options: [
      'All machine learning is deep learning',
      'All AI systems learn from examples',
      'All Edge AI runs on microcontrollers',
      'All deep learning is machine learning',
    ],
    answer: 3,
    correct: 'Deep learning sits inside machine learning, which sits inside AI.',
    explanations: [
      'Deep learning is only one branch of machine learning; classic methods can be machine learning too.',
      'Some AI follows written rules, as the thermostat example shows.',
      'Edge AI can run on phones, cameras, gateways and microcontrollers, not only microcontrollers.',
      'This is the right answer: every deep learning system is a machine learning system.',
    ],
  },
]

function ModuleQuiz() {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [result, setResult] = useState(null)
  const [openAnswer, setOpenAnswer] = useState('')
  const [showOpenAnswer, setShowOpenAnswer] = useState(false)

  const question = checkQuestions[questionIndex]

  const checkAnswer = () => {
    if (selectedOption === null) return

    if (selectedOption === question.answer) {
      setResult('correct')
      if (questionIndex === checkQuestions.length - 1) {
        confetti({
          particleCount: 180,
          spread: 100,
          startVelocity: 42,
          origin: { y: 0.6 },
          colors: ['#77f2a9', '#a99cff', '#ff91c8', '#ffd56a', '#72baff'],
        })
      }
    } else {
      setResult('wrong')
    }
  }

  const nextQuestion = () => {
    setQuestionIndex((current) => current + 1)
    setSelectedOption(null)
    setResult(null)
  }

  return (
    <div className="module0-check-card">
      {questionIndex < checkQuestions.length ? (
        <div className="module0-quiz-question" role="group" aria-labelledby="module0-question-heading">
          <div className="module0-quiz-progress">
            <span>Question {questionIndex + 1} of {checkQuestions.length}</span>
            <div aria-hidden="true">
              {checkQuestions.map((_, index) => (
                <i className={index <= questionIndex ? 'is-active' : ''} key={index} />
              ))}
            </div>
          </div>

          <h4 id="module0-question-heading">{question.question}</h4>

          <div className="module0-quiz-options">
            {question.options.map((option, index) => (
              <div className="module0-option-block" key={option}>
                <label
                  className={`module0-quiz-option${selectedOption === index ? ' is-selected' : ''}${result === 'correct' && index === question.answer ? ' is-answer' : ''}`}
                >
                  <input
                    type="radio"
                    name={`module0-question-${questionIndex}`}
                    checked={selectedOption === index}
                    disabled={result === 'correct'}
                    onChange={() => {
                      setSelectedOption(index)
                      setResult(null)
                    }}
                  />
                  <span className="module0-option-letter">{String.fromCharCode(65 + index)}</span>
                  <span>{option}</span>
                </label>

                <AnimatePresence>
                  {result && selectedOption === index && (
                    <motion.div
                      className={`module0-quiz-feedback ${result}`}
                      role="status"
                      initial={{ opacity: 0, y: -8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                    >
                      <strong>{result === 'correct' ? 'Correct' : 'Not quite'}</strong>
                      <p>
                        {result === 'correct'
                          ? question.correct
                          : question.explanations[index]}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {result === 'correct' ? (
            <motion.button
              className="module0-check-button is-correct"
              type="button"
              onClick={nextQuestion}
              initial={{ scale: 0.94 }}
              animate={{ scale: [0.94, 1.04, 1] }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              {questionIndex === checkQuestions.length - 1 ? 'Finish quiz' : 'Next question'}
              <span aria-hidden="true">→</span>
            </motion.button>
          ) : (
            <motion.button
              className={`module0-check-button${result === 'wrong' ? ' is-wrong' : ''}`}
              type="button"
              onClick={checkAnswer}
              disabled={selectedOption === null}
              animate={result === 'wrong' ? { x: [0, -5, 5, -3, 0] } : { x: 0 }}
              transition={{ duration: 0.38 }}
            >
              Check answer
            </motion.button>
          )}
        </div>
      ) : (
        <div className="module0-open-question">
          <div className="module0-quiz-progress">
            <span>Open reflection</span>
          </div>
          <h4>Water pump scenario</h4>
          <p>
            A water pump switches on when soil moisture drops below a set level. Describe one case where a written rule is the better fit, and one case where a learned model could be useful instead.
          </p>
          <label htmlFor="module0-pump-answer">Write your answer</label>
          <textarea
            id="module0-pump-answer"
            value={openAnswer}
            onChange={(event) => setOpenAnswer(event.target.value)}
            placeholder="Consider thresholds, sensor noise, soil types and field conditions..."
          />
          <button
            className="module0-check-button"
            type="button"
            onClick={() => setShowOpenAnswer(true)}
          >
            Reveal a strong answer
          </button>
          {showOpenAnswer && (
            <div className="module0-quiz-feedback correct" role="status">
              <strong>One strong answer</strong>
              <p>
                A written rule is a good fit for a single, reliable moisture sensor with a well-tested threshold. A learned model could help if several sensors and environmental factors change across soil types, locations or seasons; however, it should still be validated against safety limits so the pump cannot run continuously.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function ModuleZeroPage() {
  const [menuOpen, setMenuOpen] = useState(() => window.matchMedia('(min-width: 861px)').matches)
  const [activeSection, setActiveSection] = useState('what-you-need')

  useEffect(() => {
    const breakpoint = window.matchMedia('(min-width: 861px)')
    const updateMenuForViewport = (event) => setMenuOpen(event.matches)

    breakpoint.addEventListener('change', updateMenuForViewport)
    return () => breakpoint.removeEventListener('change', updateMenuForViewport)
  }, [])

  useEffect(() => {
    const targets = contents
      .map(([id]) => document.getElementById(id))
      .filter(Boolean)
    const intersectingTargets = new Map()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            intersectingTargets.set(entry.target.id, entry)
          } else {
            intersectingTargets.delete(entry.target.id)
          }
        })

        const activeEntry = [...intersectingTargets.values()]
          .sort((a, b) => b.boundingClientRect.top - a.boundingClientRect.top)[0]

        if (activeEntry) {
          setActiveSection(activeEntry.target.id)
        }
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 },
    )

    targets.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const closeMenuOnMobile = () => {
    if (window.matchMedia('(max-width: 860px)').matches) {
      setMenuOpen(false)
    }
  }

  return (
    <div className="edge-page foundation-module-page">
      <a className="edge-skip-link" href="#module0-main">Skip to content</a>

      <header className="edge-topbar">
        <a className="edge-brand" href="/" aria-label="NandFlow home">
          <img src={logo} alt="" width="34" height="34" />
          <span>NandFlow</span>
        </a>
        <nav className="edge-platform-nav" aria-label="Platform navigation">
          <a href="/">Home</a>
          <a href="/edge-ai.html">Edge AI</a>
          <a href="/foundation-overview.html">Foundation</a>
        </nav>
        <a className="edge-nav-cta" href="#projects">Jump to projects</a>
      </header>

      <nav className="module0-section-bar" aria-label="On this page">
        <span className="module0-section-bar-label">On this page</span>
        {contents.map(([id, label]) => (
          <a
            className={activeSection === id ? 'is-active' : ''}
            href={`#${id}`}
            aria-current={activeSection === id ? 'location' : undefined}
            key={id}
            onClick={closeMenuOnMobile}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className={`edge-layout${menuOpen ? ' edge-layout-with-menu' : ''}`}>
        <aside className="edge-toc module0-sidebar" id="module0-sidebar" hidden={!menuOpen} aria-label="Course navigation">
          <div className="edge-toc-heading">
            <span>Foundation modules</span>
            <button
              className="edge-toc-close"
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close course menu"
              aria-controls="module0-sidebar"
              aria-expanded="true"
            >
              <img src={sideBarClose} alt="" width="20" height="20" />
            </button>
          </div>
          <nav className="module0-course-nav" aria-label="Foundation modules">
            {courseModules.map((module) => (
              <a
                className={`edge-toc-link module0-course-link${module.number === '0' ? ' is-active' : ''}`}
                href={module.href}
                aria-current={module.number === '0' ? 'page' : undefined}
                key={module.number}
                onClick={closeMenuOnMobile}
              >
                <span>MODULE {module.number}</span>
                <strong>{module.title}</strong>
              </a>
            ))}
          </nav>
        </aside>

        {!menuOpen && (
          <button
            className="edge-toc-open"
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-controls="module0-sidebar"
            aria-expanded="false"
            aria-label="Open course menu"
          >
            <img src={sideBarOpen} alt="" width="20" height="20" />
          </button>
        )}

        {menuOpen && (
          <button
            className="edge-toc-scrim"
            type="button"
            aria-label="Close course menu"
            onClick={() => setMenuOpen(false)}
          />
        )}

        <main className="edge-main module0-main" id="module0-main">
          <header className="module0-hero">
            <div className="module0-hero-copy">
              <p className="module0-course-name">NandFlow Edge AI &amp; TinyML Foundation</p>
              <h1>Module 0: Orientation</h1>
              <p className="module0-hero-lede">
                For the last decade, AI lived in air-conditioned cathedrals of GPUs—expensive, loud, and permanently chained to the cloud. That era isn’t over; it just has to share the stage. These days, useful intelligence also runs on pocket hardware, wristwatches, and sensors that sip milliwatts. This phase is your map: no calculus, no terminal windows, just mental models that survive contact with reality.
              </p>
            </div>
          </header>

          <div className="module0-content">
            <section className="module0-section" id="what-you-need">
              <h2>Prerequisite For This Module</h2>
              <ul className="module0-prerequisites">
                <li><strong>Curiosity</strong> (the only prerequisite I refuse to waive)</li>
                <li><strong>A phone and a browser</strong></li>
                <li><strong>A spreadsheet app</strong> (Google Sheets, Excel, or whatever you already tolerate)</li>
              </ul>
            </section>

            <section className="module0-section" id="outcomes">
              <h2>What You’ll Be Able to Do</h2>
              <p>By the end of Phase 0, you won’t just nod solemnly at buzzwords—you’ll be able to:</p>
              <ul>
                <li>Explain the real forces behind AI’s current sprint (and separate hype from physics)</li>
                <li>Place AI, machine learning, and deep learning on the same family tree without embarrassing yourself</li>
                <li>Use <em>model</em>, <em>parameters</em>, <em>training</em>, <em>inference</em>, <em>data</em>, <em>features</em>, and <em>labels</em> accurately in a sentence</li>
                <li>Trace a signal from raw sensor voltage to a physical decision</li>
                <li>Defend a cloud vs. edge call using latency, power, privacy, and cost—not dogma</li>
              </ul>
            </section>

            <section className="module0-section" id="everyday-ai">
              <h2>AI in Everyday Life: The Quiet Takeover</h2>
              <p>Before coffee this morning, AI probably verified your face, guessed the next word in your text, and quietly buried three spam emails so you wouldn’t have to look at them. No glowing red eyes, no dramatic soundtrack—mostly just smoothing out friction.</p>

              <section className="module0-subsection" id="all-new">
                <h3>Wait, but isn't this all new?</h3>
                <p>Not remotely. The core ideas behind modern AI are older than your grandparents’ television. What changed wasn’t a sudden bolt of genius; it was a seventy-year wait for the hardware to stop yawning and catch up to the ambition.</p>
                <div className="module0-table-scroll">
                  <table className="module0-table">
                    <thead>
                      <tr><th scope="col">When</th><th scope="col">What Actually Happened</th></tr>
                    </thead>
                    <tbody>
                      {milestones.map(([year, event]) => (
                        <tr key={year}><th scope="row">{year}</th><td>{event}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="module0-subsection" id="why-now">
                <h3>Why Now? Three Things Finally Caught Up</h3>
                <p>The math had been sitting on a shelf for decades. Three bottlenecks simply broke open at once:</p>
                <ul className="module0-factor-list">
                  <li><strong>Data:</strong> Billions of phones, cameras, and sensors started generating a tidal wave of real-world examples.</li>
                  <li><strong>Compute:</strong> Chips—especially GPUs—got orders of magnitude faster and cheaper, shrinking weeks of training into hours.</li>
                  <li><strong>Open Tools:</strong> Better training techniques arrived, and remarkably, most of the foundational software was handed out for free.</li>
                </ul>
                <figure className="module0-illustration module0-why-now-illustration">
                  <img src={whyNowIllustration} alt="Data, compute, and open tools converging to make modern AI possible." loading="lazy" />
                </figure>
                <p>That trio solved something traditional programming never could: tasks you can’t neatly capture in rules. Go ahead, try writing an <code>if/then</code> statement for your grandmother’s voice or a blurry stop sign. You can’t. AI doesn’t ask for rules—it asks for examples.</p>
              </section>
            </section>

            <section className="module0-section" id="ai-family">
              <h2>AI Is an Umbrella</h2>
              <p>AI isn’t one machine or one parlor trick. It’s a family of methods for jobs that look like they require intelligence. Some follow human-written rules, others learn from examples, and your phone juggles both without making a fuss.</p>
              <pre className="module0-tree"><code>{'Artificial intelligence\n└── Machine learning\n    └── Deep learning'}</code></pre>
              <p>Two more terms describe <strong>where</strong> it runs:</p>
              <ul>
                <li><strong>Edge AI:</strong> Running AI near where the data is born (a phone, camera, or local gateway) instead of shipping every byte to a distant data centre.</li>
                <li><strong>TinyML:</strong> The scrappiest corner of Edge AI—machine learning squeezed onto tiny, low-power microcontrollers running on batteries or harvested energy.</li>
              </ul>
              <figure className="module0-illustration module0-umbrella-figure">
                <img src={aiUmbrella} alt="A diagram showing artificial intelligence, machine learning, and deep learning as nested fields." loading="lazy" />
              </figure>
              <div className="module0-traps">
                <p><strong>Two traps to avoid:</strong></p>
                <ul>
                  <li><strong>Marketing:</strong> A thermostat following a fixed rule isn’t machine learning, regardless of what the box—or the price tag—claims.</li>
                  <li><strong>Location vs. learning:</strong> "Edge" tells you <em>where</em> a model runs, not <em>how</em> it learned.</li>
                </ul>
              </div>
              <p className="module0-resource-callout"><strong>Watch:</strong> Want the visual warm-up on Edge AI before we dig into how machines learn? Check out Edge Impulse’s <a href="https://www.youtube.com/watch?v=QXuvUW4B7jU" target="_blank" rel="noreferrer">What is Edge AI</a>.</p>
            </section>

            <section className="module0-section" id="machine-learning">
              <h2>What Is Machine Learning?</h2>
              <p>In traditional programming, you’re the rule-maker: a human spells out every condition by hand. In machine learning, you flip the job—hand the computer examples and let it deduce the rules that separate them.</p>
              <ul>
                <li><strong>Rules:</strong> <em>"If the phone shakes harder than this threshold, the person is walking."</em></li>
                <li><strong>Learning:</strong> <em>"Here are recordings of sitting and walking. Find the pattern that separates them."</em></li>
              </ul>
              <figure className="module0-illustration module0-rules-figure">
                <img src={rulesVsLearning} alt="A comparison of traditional programming, which applies rules to data, and machine learning, which learns rules from examples." loading="lazy" />
              </figure>
              <p>When a clean, reliable rule already exists, use it. Don’t summon a model just to sound clever. Save machine learning for the messy boundaries where hand-written <code>if</code> statements start falling apart.</p>

              <section className="module0-subsection" id="ml-vs-dl">
                <h3>Machine Learning vs. Deep Learning</h3>
                <p>In classic machine learning, you’re the scout: you pick the measurements that matter—say, average acceleration—and hand them to the algorithm. Deep learning stacks many neural network layers to hunt for useful patterns directly in raw pixels or audio.</p>
                <p>Deep learning shines on images, speech, and complex signals, but it wants more data, more training time, and more silicon. On a constrained microcontroller, bigger is rarely better—and frequently impossible.</p>
                <p className="module0-resource-callout"><strong>Watch:</strong> For a clean boundary between machine learning and deep learning, watch <a href="https://www.youtube.com/watch?v=q6kJ71tEYqM" target="_blank" rel="noreferrer">this video</a>.</p>
              </section>
            </section>

            <section className="module0-section" id="words-you-need">
              <h2>The Words You Need</h2>
              <p>Every field guards itself with jargon—learn these seven words once and half the papers you read will stop sounding like Latin spells. Let’s anchor them to the simplest problem around: telling walking from sitting.</p>
              <div className="module0-table-scroll">
                <table className="module0-table">
                  <thead>
                    <tr><th scope="col">Word</th><th scope="col">What It Actually Means</th><th scope="col">In Our Walking vs. Sitting Example</th></tr>
                  </thead>
                  <tbody>
                    {terms.map(([word, meaning, example]) => (
                      <tr key={word}><th scope="row">{word}</th><td>{meaning}</td><td>{example}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <blockquote className="module0-quote"><strong>Mental Model:</strong> Keep training and inference separate: one is rehearsal in the studio, the other is live on stage.</blockquote>
            </section>

            <section className="module0-section" id="sensor-to-action">
              <h2>From Sensor to Action</h2>
              <p className="module0-pipeline-equation">Sensor → Preprocessing → Model → Prediction → Action</p>
              <p>Think of a step counter as a relay race—if anyone drops the baton, the race is over.</p>
              <ol className="module0-pipeline">
                {pipeline.map(([stage, detail]) => (
                  <li key={stage}><strong>{stage}:</strong> {detail}</li>
                ))}
              </ol>
              <figure className="module0-illustration module0-pipeline-illustration">
                <img src={factoryDataPipeline} alt="A pipeline showing factory sensor data moving through local processing and analytics." loading="lazy" />
              </figure>
              <p>Weakness compounds downstream: no clever model can rescue a noisy, drifting, or badly mounted sensor.</p>
              <p className="module0-resource-callout"><strong>Explore:</strong> See this pipeline in action on a wake-word example on <strong>slide 54</strong> of this <a href="https://tinyml.seas.harvard.edu/SustainableDev-24/assets/slides/03-rovai-TinyML_Introduction.pdf#page=54" target="_blank" rel="noreferrer">Harvard-hosted TinyML deck</a>.</p>
            </section>

            <section className="module0-section" id="cloud-or-edge">
              <h2>Cloud or Edge?</h2>
              <p>Cloud means shipping your data to a distant, heavy-duty server farm; edge means running the model on—or right beside—the hardware that gathered it.</p>
              <figure className="module0-illustration module0-cloud-figure">
                <img src={cloudVsEdge} alt="A comparison of centralized cloud computing and edge computing near connected devices." loading="lazy" />
              </figure>
              <div className="module0-table-scroll">
                <table className="module0-table">
                  <thead>
                    <tr><th scope="col">Dimension</th><th scope="col">Edge</th><th scope="col">Cloud</th></tr>
                  </thead>
                  <tbody>
                    {cloudEdgeTradeoffs.map(([dimension, edge, cloud]) => (
                      <tr key={dimension}><th scope="row">{dimension}</th><td>{edge}</td><td>{cloud}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>Neither side owns a permanent crown. Real products usually split the shift: a tiny edge model catches the wake word locally, and the cloud handles the monologue.</p>
              <p className="module0-resource-callout"><strong>Read:</strong> Weighing edge against cloud for your own idea? DigitalOcean lays out the trade-offs in <a href="https://www.digitalocean.com/resources/articles/edge-computing-vs-cloud-computing" target="_blank" rel="noreferrer">Edge Computing vs. Cloud Computing</a>.</p>

              <section className="module0-subsection" id="where-edge-ai-is-used">
                <h3>Where Edge AI Is Used</h3>
                <p>The best edge deployments aren’t flashy—they’re stubborn. They show up wherever physics, privacy, or connectivity makes a round trip to the cloud a terrible idea.</p>
                <div className="module0-usecase-grid">
                  {applications.map((application) => (
                    <article
                      className={`module0-usecase-card${application.image ? ' module0-usecase-featured' : ''}`}
                      key={application.domain}
                    >
                      {application.image && (
                        <img
                          className="module0-usecase-image"
                          src={application.image}
                          alt={application.imageAlt}
                          loading="lazy"
                        />
                      )}
                      <div className="module0-usecase-copy">
                        <h4>{application.domain}</h4>
                        <p><strong>Course Scenario:</strong> {application.scenario}</p>
                        <p><strong>Real-World Example:</strong> {application.example}</p>
                        <p><strong>Why It Belongs on the Edge:</strong> {application.reason}</p>
                      </div>
                    </article>
                  ))}
                </div>
                <p className="module0-resource-callout"><strong>Optional Deeper Dive:</strong> Before you build, take a look at <a href="https://www.engineersgarage.com/building-ai-for-embedded-and-edge-devices-part-1/" target="_blank" rel="noreferrer">Building AI for Embedded and Edge Devices, Part 1</a>.</p>
              </section>
            </section>

            <section className="module0-section" id="projects">
              <h2>Projects</h2>
              <p>Time to earn the badge. Slide decks won’t tell you where your assumptions break—raw data and physics will.</p>

              <section className="module0-subsection module0-project" id="project-one">
                <h3>Project 1: Rules vs. Learning (Part One)</h3>
                <ol className="module0-project-steps">
                  <li>Install a sensor app such as <strong>phyphox</strong> and open <strong>Acceleration (without g)</strong>, which strips out gravity.</li>
                  <li>Press play, sit still for 30 seconds with the phone in your pocket, then export the data. Clear it and repeat while walking.</li>
                  <li>Open both files in a spreadsheet. You’ll see a time column and three readings: <var>x</var>, <var>y</var>, and <var>z</var> (movement in three directions). Negative numbers are completely normal.</li>
                  <li>
                    Combine <var>x</var>, <var>y</var>, and <var>z</var> into one number for how strong the movement is, called the <strong>magnitude</strong>:
                    <div className="module0-formula">magnitude = √(x² + y² + z²)</div>
                    <p>For example, if <var>x</var> = 1, <var>y</var> = 2, and <var>z</var> = 2, that’s √9 = 3.</p>
                    <ul>
                      <li>If <var>x</var>, <var>y</var>, and <var>z</var> sit in columns <code>B</code>, <code>C</code>, and <code>D</code>, drop <code>=SQRT(B2^2+C2^2+D2^2)</code> into an empty column and copy it down.</li>
                      <li>If your export already includes an "absolute acceleration" column, that’s the magnitude. Check it against yours.</li>
                    </ul>
                  </li>
                  <li>Find the average magnitude of each recording with <code>=AVERAGE(E2:E1000)</code>, swapping <code>E</code> and <code>1000</code> to match your sheet. That’s your <strong>overall acceleration</strong>.</li>
                  <li>Pick a <strong>threshold</strong> halfway between the two averages. If sitting averages <code>0.2</code> and walking <code>3.0</code>, try <code>1.6</code>: above means walking, below means sitting.</li>
                  <li>Record two fresh clips, apply your threshold, and write down where it fails (try shuffling, tapping your leg, or holding the phone in your hand).</li>
                </ol>
                <ul className="module0-project-notes">
                  <li><strong>Done when:</strong> You have both original recordings, your chosen threshold, results from two fresh tests, and at least one failure explained.</li>
                  <li><strong>Save your work:</strong> Hang onto these recordings—in Phase 2 you’ll train a model on them and find out whether learned boundaries beat your hand-picked rule.</li>
                </ul>
              </section>

              <section className="module0-subsection module0-project" id="project-two">
                <h3>Project 2: Edge or Cloud?</h3>
                <p>Pick one real problem—soil monitoring, a hearing aid, or a factory motor—and write a one-page argument for <strong>edge</strong>, <strong>cloud</strong>, or a <strong>hybrid</strong> approach.</p>
                <p>New to this? Answer these four questions, one short paragraph each:</p>
                <ul className="module0-question-list">
                  <li><strong>Speed:</strong> How quickly must it react, and what happens if it’s late?</li>
                  <li><strong>Power:</strong> Is it plugged in or living off a battery?</li>
                  <li><strong>Privacy:</strong> Would anyone mind this data leaving the device?</li>
                  <li><strong>Cost and connection:</strong> Is there reliable internet, and who foots the bill?</li>
                </ul>
                <blockquote className="module0-quote"><strong>Example:</strong> A hearing aid must react almost instantly and runs on a tiny battery, which points squarely to edge.</blockquote>
                <ul className="module0-project-notes">
                  <li><strong>Engineering lookup:</strong> Look up the energy cost of sending packets over cellular or LoRa, typical cloud round-trip latency, and any local privacy rules that apply.</li>
                  <li><strong>Done when:</strong> Your page states the problem, your choice, a reason for each of latency, power, privacy, and cost, and the biggest weakness of your choice.</li>
                </ul>
              </section>
            </section>

            <section className="module0-section" id="before-move-on">
              <h2>Before You Move On</h2>

              <section className="module0-subsection" id="recap">
                <h3>Recap</h3>
                <ul>
                  <li>AI is the umbrella; machine learning sits inside it, and deep learning inside that.</li>
                  <li>Training tunes a model on examples; inference runs it on fresh input.</li>
                  <li>The pipeline runs <code>sensor → preprocessing → model → prediction → action</code>.</li>
                  <li>Edge and cloud are trade-offs, and many real products use both.</li>
                </ul>
              </section>

              <section className="module0-subsection" id="check-yourself">
                <h3>Check Yourself</h3>
                <ModuleQuiz />
              </section>

              <p className="module0-next-up"><strong>Next up:</strong> <a href="/foundation-overview.html#module-card-1">Module 1</a></p>
            </section>

            <section className="module0-section module0-references" id="references">
              <h2>References</h2>
              <ol>
                {references.map(({ before, title, after, href }) => (
                  <li key={href}>
                    {before}<a href={href} target="_blank" rel="noreferrer"><em>{title}</em></a>{after}
                  </li>
                ))}
              </ol>
            </section>

            <footer className="edge-footer">
              <a className="edge-brand" href="/" aria-label="NandFlow home">
                <img src={logo} alt="" width="30" height="30" />
                <span>NandFlow</span>
              </a>
              <a href="/foundation-overview.html">Back to the Foundation</a>
            </footer>
          </div>
        </main>
      </div>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<ModuleZeroPage />)

export default ModuleZeroPage
