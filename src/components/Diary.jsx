import { useState, useRef, useCallback, useMemo, useLayoutEffect } from "react"
import HTMLFlipBook from "react-pageflip"
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "framer-motion"
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Feather,
  Mail,
  ExternalLink, 
  Bookmark,
} from "lucide-react"

import "../diary.css"

const projects = [
  {
    name: "Security Monitoring Dashboard",
    category: "Cybersecurity",
    description:
      "A security monitoring application that processes uploaded log files, identifies suspicious login activity using rule-based detection, and presents the results through a dashboard.",
    details: [
      "Built a backend using Python and FastAPI with MySQL for storing and retrieving event data.",
      "Implemented CSV log upload and parsing to process login events.",
      "Added rule-based brute-force detection by identifying repeated failed login attempts from an IP address.",
      "Created a React dashboard to display event statistics and security alerts.",
    ],
    technologies: ["Python", "FastAPI", "MySQL", "React", "Vite"],
  },
  {
    name: "LUNA-IRIS",
    category: "Research Project",
    description:
      "A lunar image registration research project focused on exploring and evaluating feature-matching approaches for aligning lunar images.",
    details: [
      "Worked as part of a four-member project team.",
      "Explored algorithms including Efficient LoFTR, RoMa v2 and PWIFT.",
      "Focused on testing and comparing individual algorithms during the initial research stage.",
      "Evaluated approaches using measures such as matching accuracy, RMSE and execution time.",
      "The work is currently focused on algorithm evaluation rather than a completed combined system.",
    ],
    technologies: ["Computer Vision", "Python", "Efficient LoFTR", "RoMa v2", "PWIFT"],
  },
  {
    name: "Emoji Mosaic Generator",
    category: "AI & Image Processing",
    description:
      "A web application that transforms uploaded images or webcam captures into emoji-based mosaics, with different visual themes and customization options.",
    details: [
      "Developed the application interface using React.",
      "Integrated a FastAPI backend for image processing.",
      "Added multiple themes, including pastel, spooky, ocean and Y2K.",
      "Included controls for adjusting resolution and visual variation.",
      "The project also explored ML-based image segmentation using a PatchCNN model.",
    ],
    technologies: ["React", "FastAPI", "Python", "PyTorch", "PatchCNN"],
  },
  {
    name: "Speech-to-Text Application",
    category: "AI & Machine Learning",
    description:
      "A speech-to-text project developed during the AICTE–Shell–Edunet Skills4Future AI and Data Analytics internship.",
    details: [
      "Worked with the Whisper speech recognition model.",
      "Fine-tuned the model using a custom speech dataset.",
      "Prepared audio and transcription data for model training.",
      "Evaluated model performance using accuracy and precision-related measures.",
      "Explored speech transcription for multilingual use cases.",
    ],
    technologies: ["Python", "Whisper", "Machine Learning", "Data Analytics"],
  },
  {
    name: "GameGen",
    category: "Generative AI",
    description:
      "An AI-assisted game creation platform that uses predefined game templates and generated visual assets to help create game experiences.",
    details: [
      "Worked on a platform that combines game templates with AI-generated assets.",
      "Integrated Clipdrop and Segmind APIs for generating visual elements.",
      "Generated separate assets for game sprites and backgrounds.",
      "Explored how generative AI can simplify parts of the game creation workflow.",
    ],
    technologies: ["AI", "API Integration", "Clipdrop", "Segmind"],
  },
  {
    name: "Campus Connect",
    category: "Web Development",
    description:
      "A student-focused platform designed to make it easier to share academic resources and ask or answer questions within a campus community.",
    details: [
      "Built authentication using Firebase Authentication.",
      "Used Cloud Firestore to manage application data.",
      "Developed features for sharing learning resources and community Q&A.",
      "Focused on making academic collaboration more accessible.",
    ],
    technologies: ["React", "Firebase", "Firestore", "JavaScript"],
  },
  {
    name: "Chronicle",
    category: "Web Development",
    description:
      "A task calendar interface designed to help users organize their schedules and keep track of tasks.",
    details: [
      "Created the interface using HTML, CSS and JavaScript.",
      "Designed a calendar-based layout for organizing tasks.",
      "Focused on a simple and accessible task-management experience.",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
  },
  {
    name: "Algorand Testnet Demo",
    category: "Blockchain",
    description:
      "A testnet transaction demo developed during Build with Bharat at NIT Delhi, using Algorand and Pera Wallet.",
    details: [
      "Used Pera Wallet to interact with the Algorand testnet.",
      "Demonstrated blockchain transactions on the testnet without using real funds.",
      "Advanced to Round 2 of Build with Bharat.",
    ],
    technologies: ["Algorand", "Pera Wallet", "Blockchain"],
  },
]

const pages = [
  {
    type: "intro",
    label: "About me",
    title: "Triveni Jadhav",
  },
  {
    type: "education",
    label: "Education",
    title: "My education",
  },
  {
    type: "experience",
    label: "Experience",
    title: "Internship experience",
  },
  {
    type: "skills",
    label: "Skills",
    title: "Things I work with",
  },
  {
    type: "chapter",
    label: "Projects",
    title: "Ideas, brought to life.",
  },
  ...projects.map((project) => ({
    type: "project",
    label: project.name,
    title: project.name,
    project,
  })),
  {
    type: "contact",
    label: "Contact",
    title: "Let's connect.",
  },
]

const skillGroups = [
  {
    heading: "Programming",
    items: ["C++", "Python", "JavaScript"],
  },
  {
    heading: "Web Development",
    items: ["HTML", "CSS", "React", "FastAPI"],
  },
  {
    heading: "AI & Data",
    items: ["Artificial Intelligence", "Machine Learning", "Data Science", "PyTorch"],
  },
  {
    heading: "Databases",
    items: ["MySQL"],
  },
  {
    heading: "Other Interests",
    items: ["Cybersecurity", "Problem Solving", "DSA"],
  },
]

// The fixed page size equals the available host size, forcing one visible
// page even on widescreen displays. Recreate the engine only on host resize.
function JournalDeck({ bookRef, currentPage, onFlip, reducedMotion, children }) {
  const hostRef = useRef(null)
  const [size, setSize] = useState(null)

  useLayoutEffect(() => {
    const host = hostRef.current
    if (!host) return
    const measure = () => {
      const width = Math.floor(host.clientWidth)
      const height = Math.floor(host.clientHeight)
      if (width < 1 || height < 1) return
      setSize(previous => previous?.width === width && previous?.height === height
        ? previous : { width, height })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(host)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="flipbook-host" ref={hostRef}>
      {size && (
        <HTMLFlipBook
          key={`${size.width}x${size.height}-${Boolean(reducedMotion)}`}
          ref={bookRef}
          width={size.width}
          height={size.height}
          size="fixed"
          autoSize={false}
          usePortrait={true}
          startPage={currentPage}
          showCover={false}
          drawShadow={true}
          maxShadowOpacity={0.36}
          flippingTime={reducedMotion ? 1 : 1250}
          useMouseEvents={false}
          showPageCorners={false}
          disableFlipByClick={false}
          mobileScrollSupport={false}
          clickEventForward={true}
          renderOnlyPageLengthChange={true}
          onFlip={onFlip}
          className="journal-flipbook"
          style={{ width: size.width, height: size.height }}
        >
          {children}
        </HTMLFlipBook>
      )}
    </div>
  )
}

const isInteractive = (target) => Boolean(
  target.closest("a, button, input, select, textarea, label, [role='button'], .page-navigation")
)

function Diary() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(0)
  const [contentsOpen, setContentsOpen] = useState(false)
  const contentsButtonRef = useRef(null)
  const isIOS = typeof navigator !== "undefined" && (
    /iPad|iPhone|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  )

  const bookRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const pointerStart = useRef(null)

  const goToPage = useCallback((page) => {
    const engine = bookRef.current?.pageFlip()
    if (!engine || engine.getState() !== "read") return
    const from = engine.getCurrentPageIndex()
    const target = Math.max(0, Math.min(page, pages.length - 1))
    if (target === from) return

    // Large jumps in the index should be immediate, not a long series of flips.
    if (reducedMotion || Math.abs(target - from) > 1) {
      engine.turnToPage(target)
    } else if (target > from) {
      engine.flipNext("top")
    } else {
      engine.flipPrev("top")
    }
  }, [reducedMotion])

  const handlePointerDown = useCallback((event) => {
    if (!event.isPrimary || event.button !== 0 || isInteractive(event.target)) {
      pointerStart.current = null
      return
    }
    pointerStart.current = {
      x: event.clientX, y: event.clientY, id: event.pointerId,
      type: event.pointerType, scrolled: false,
    }
  }, [])

  const handlePointerUp = useCallback((event, index) => {
    const start = pointerStart.current
    if (!start || start.id !== event.pointerId || start.type !== "touch" || start.scrolled) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      // Consume the gesture so the synthetic click cannot turn another page.
      pointerStart.current = null
      if (!isInteractive(event.target) && !window.getSelection()?.toString()) {
        goToPage(index + (dx < 0 ? 1 : -1))
      }
    }
  }, [goToPage])

  const handlePageClick = useCallback((event, index) => {
    const start = pointerStart.current
    pointerStart.current = null
    if (isInteractive(event.target) || window.getSelection()?.toString()) return
    if (!start || start.scrolled || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8) return
    goToPage(index + 1)
  }, [goToPage])

  const handleFlip = useCallback((event) => {
    setCurrentPage(event.data)
  }, [])

  const indexItems = pages.map((page, index) => ({
    label: page.label,
    page: index,
    subItem: page.type === "project",
  }))

  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.15)
  const [audioError, setAudioError] = useState("")

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (!audio.paused) {
      audio.pause()
      return
    }
    if (!isIOS) audio.volume = volume
    setAudioError("")
    try {
      await audio.play()
    } catch {
      setAudioError("Music unavailable. Please try again.")
    }
  }

  const changeVolume = (event) => {
    const value = Number(event.target.value)
    setVolume(value)
    if (audioRef.current && !isIOS) audioRef.current.volume = value
  }

  const sheets = useMemo(() => pages.map((activePage, index) => (
    <div key={index} className="flip-sheet" data-density="soft">
      <div
        className={`page-paper ${index < pages.length - 1 ? "page-turnable" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerUp={(event) => handlePointerUp(event, index)}
        onPointerCancel={() => { pointerStart.current = null }}
        onScrollCapture={() => { if (pointerStart.current) pointerStart.current.scrolled = true }}
        onClick={(event) => handlePageClick(event, index)}
      >
                  <div className="page-top">
                    <span>TRIVENI JADHAV</span>
                    <span>MY PORTFOLIO</span>
                  </div>

                  <article className="first-page">
                      <div className="page-content" tabIndex={0} aria-label={activePage.title}>
                        {activePage.type === "intro" && (
                          <div className="intro-page">
                            <p className="handwritten">A little about me...</p>
                            <h1 className="intro-name">
                              Triveni Jadhav<span>.</span>
                            </h1>
                            <p className="intro-role">
                              Computer Engineering Student
                            </p>
                            <div className="intro-rule" />
                            <p className="page-paragraph">
                              Hey, I'm Triveni, a final-year Computer Engineering
                              student at AISSMS College of Engineering, Pune.
                              I enjoy exploring technology and turning ideas into
                              working projects.
                            </p>
                            <p className="page-paragraph">
                              I like understanding how things work, experimenting
                              with new tools and learning by building. I'm interested
                              in software development, AI, machine learning,
                              data science and cybersecurity.
                            </p>
                            <div className="intro-tags">
                              <span>Software Development</span>
                              <span>AI &amp; ML</span>
                              <span>Cybersecurity</span>
                              <span>Data Science</span>
                            </div>
                            <a className="resume-link"
                               href={`${import.meta.env.BASE_URL}Triveni_Jadhav_Resume.pdf`}
                               target="_blank" rel="noopener noreferrer">
                              View my resume <ExternalLink size={15} />
                            </a>
                          </div>
                        )}

                        {activePage.type === "education" && (
                          <div className="standard-page">
                            <p className="handwritten">Where it all began</p>
                            <h1 className="page-heading">Education</h1>

                            <div className="education-card">
                              <span className="education-label">
                                UNDERGRADUATE
                              </span>
                              <h2>AISSMS College of Engineering</h2>
                              <p className="education-degree">
                                B.E. in Computer Engineering
                              </p>
                              <p className="education-detail">
                                Final-year student
                              </p>
                              <div className="education-divider" />
                              <p className="education-specialization">
                                Honours Specialization
                              </p>
                              <h3>
                                Artificial Intelligence &amp; Machine Learning
                              </h3>
                              <div className="education-score">
                                <span>Current CGPA</span>
                                <strong>9.1</strong>
                              </div>
                            </div>
                          </div>
                        )}

                        {activePage.type === "experience" && (
                          <div className="standard-page">
                            <h1 className="page-heading">Experience</h1>
                            <div className="education-card experience-card">
                              <span className="education-label">OCT – NOV 2025</span>
                              <h2>AI &amp; Data Analytics Intern</h2>
                              <p className="education-degree">AICTE · Shell · Edunet Foundation</p>
                              <p className="education-detail">Skills4Future internship</p>
                              <div className="education-divider" />
                              <ul className="project-details-list">
                                <li>Fine-tuned the Whisper base model for speech-to-text transcription.</li>
                                <li>Prepared speech and transcription data for model training.</li>
                                <li>Developed a Flask API to serve the model and worked on real-time microphone transcription.</li>
                              </ul>
                              <div className="project-tech experience-tech">
                                {["Python", "Whisper", "Flask", "Speech Recognition"].map(tech => <span key={tech}>{tech}</span>)}
                              </div>
                            </div>
                          </div>
                        )}

                        {activePage.type === "skills" && (
                          <div className="standard-page">
                            <p className="handwritten">Tools in my toolkit</p>
                            <h1 className="page-heading">Things I work with</h1>

                            <div className="skills-grid">
                              {skillGroups.map((group) => (
                                <div className="skill-group" key={group.heading}>
                                  <h3>{group.heading}</h3>
                                  <div className="skill-list">
                                    {group.items.map((item) => (
                                      <span className="skill-pill" key={item}>
                                        {item}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>

                            <p className="page-note">
                              Tools change. The willingness to learn stays.
                            </p>
                          </div>
                        )}

                        {activePage.type === "chapter" && (
                          <div className="chapter-page">
                            <span className="chapter-number">CHAPTER 01</span>
                            <div className="chapter-decoration">
                              <Feather size={30} strokeWidth={1.2} />
                            </div>
                            <p className="handwritten">A collection of work</p>
                            <h1>Ideas, brought to life.</h1>
                            <p>
                              A few things I've explored, built, tested and
                              learned along the way.
                            </p>
                            <div className="chapter-count">
                              <strong>{String(projects.length).padStart(2, "0")}</strong>
                              <span>PROJECTS</span>
                            </div>
                          </div>
                        )}

                        {activePage.type === "project" && (
                          <div className="standard-page project-detail">
                            <p className="handwritten">
                              From an idea to an implementation
                            </p>
                            <span className="project-category">
                              {activePage.project.category}
                            </span>
                            <h1 className="page-heading project-heading">
                              {activePage.project.name}
                            </h1>
                            <h3 className="detail-heading">Tech stack</h3>
                            <div className="project-tech">
                              {activePage.project.technologies.map((tech) => (
                                <span key={tech}>{tech}</span>
                              ))}
                            </div>

                            <p className="page-paragraph project-description">
                              {activePage.project.description}
                            </p>

                            <h3 className="detail-heading">What I explored</h3>
                            <ul className="project-details-list">
                              {activePage.project.details.map((detail, index) => (
                                <li key={index}>{detail}</li>
                              ))}
                            </ul>

                          </div>
                        )}

                        {activePage.type === "contact" && (
                          <div className="standard-page contact-page">
                            <p className="handwritten">The next chapter?</p>
                            <h1 className="page-heading">Let's connect.</h1>
                            <p className="page-paragraph">
                              Have an opportunity, an idea, or simply want to
                              talk about technology? I'd be happy to connect.
                            </p>

                            <div className="contact-list">
                              <a href="mailto:tj8726@gmail.com">
                                <span className="contact-icon">
                                  <Mail size={18} />
                                </span>
                                <span className="contact-text">
                                  <small>EMAIL</small>
                                  tj8726@gmail.com
                                </span>
                                <ExternalLink size={15} />
                              </a>

                              <a
                                href="https://github.com/Silvereagle09"
                                target="_blank"
                                rel="noreferrer"
                              >
                                <span className="contact-icon">
                                  <span className="github-symbol">GH</span>
                                </span>
                                <span className="contact-text">
                                  <small>GITHUB</small>
                                  Silvereagle09
                                </span>
                                <ExternalLink size={15} />
                              </a>

                              <a
                                href="https://www.linkedin.com/in/triveni-jadhav/"
                                target="_blank"
                                rel="noreferrer"
                              >
                                <span className="contact-icon">
                                  <span className="linkedin-symbol">in</span>
                                </span>
                                <span className="contact-text">
                                  <small>LINKEDIN</small>
                                  triveni-jadhav
                                </span>
                                <ExternalLink size={15} />
                              </a>
                            </div>

                            <p className="contact-signoff">
                              Thank you for turning these pages.
                            </p>
                          </div>
                        )}
                      </div>
                  </article>

                  <div className="page-navigation">
                    <button
                      onClick={() => goToPage(index - 1)}
                      disabled={index === 0}
                      aria-label="Previous page"
                    >
                      <ArrowLeft size={16} />
                      <span>Previous</span>
                    </button>

                    <span className="page-counter">
                      {String(index + 1).padStart(2, "0")} /{" "}
                      {String(pages.length).padStart(2, "0")}
                    </span>

                    <button
                      onClick={() => goToPage(index + 1)}
                      disabled={index === pages.length - 1}
                      aria-label="Next page"
                    >
                      <span>Next</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>

                  <div className="page-bottom">
                    <span>PERSONAL PORTFOLIO</span>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
      </div>
    </div>
  )), [goToPage, handlePageClick, handlePointerDown, handlePointerUp])

  return (
    <main className="diary-background">
      <div className="tech-background" aria-hidden="true">
        {["top-left", "bottom-right", "top-right", "bottom-left"].map((corner) => (
          <svg key={corner} className={`circuit circuit-${corner}`} viewBox="0 0 320 250" fill="none">
            <g stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
              <path d="M0 24 H86 L120 58 H220 L252 90 H290" />
              <path d="M0 44 H65 L99 78 H185 L220 113" />
              <path d="M0 92 H42 L80 130 H145 L176 161 H245" />
              <path d="M0 112 H28 L66 150 H112 L145 183" />
              <path d="M30 0 V15 L65 50" />
              <path d="M0 192 H50 L80 222 H130" />
              {[[290,90],[220,113],[245,161],[145,183],[65,50],[130,222]].map(([x,y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="#eae4d8" />
              ))}
            </g>
          </svg>
        ))}
      </div>

      <div className="diary-layout">
        {isOpen && (
          <button type="button" ref={contentsButtonRef} className="contents-toggle"
            aria-expanded={contentsOpen} aria-controls="journal-contents"
            onClick={() => setContentsOpen(open => !open)}>
            <Bookmark size={17} /> {contentsOpen ? "Close contents" : "Contents"}
          </button>
        )}
        {isOpen && (
          <motion.aside
            id="journal-contents"
            className={`diary-index ${contentsOpen ? "contents-open" : ""}`}
            initial={{ opacity: 0, x: reducedMotion ? 0 : -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.45 }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && contentsOpen) {
                setContentsOpen(false)
                contentsButtonRef.current?.focus()
              }
            }}
          >
            <div className="index-heading">
              <Bookmark size={17} strokeWidth={1.6} />
              <span>INDEX</span>
            </div>

            <p className="index-subtitle">A guide to these pages</p>

            <nav className="index-list">
              {indexItems.map((item) => (
                <button
                  key={item.label}
                  className={`index-link ${item.subItem ? "index-subitem" : ""} ${
                    currentPage === item.page ? "active" : ""
                  }`}
                  aria-current={currentPage === item.page ? "page" : undefined}
                  onClick={() => {
                    goToPage(item.page)
                    if (contentsOpen) contentsButtonRef.current?.focus()
                    setContentsOpen(false)
                  }}
                >
                  <span>{item.label}</span>
                  {currentPage === item.page && (
                    <span className="index-active-dot" />
                  )}
                </button>
              ))}
            </nav>

            <div className="index-footer">TRIVENI JADHAV · PORTFOLIO</div>
          </motion.aside>
        )}

        <section className={`diary-book ${isOpen ? "book-open" : "book-closed"}`}
          onClickCapture={() => { if (!isOpen) setIsOpen(true) }}>
          <div className="book-spine" />

          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="cover"
                className="diary-cover"
                initial={{ rotateY: 0 }}
                exit={reducedMotion ? { opacity: 0, transition: { duration: 0 } } : {
                  rotateY: -105,
                  opacity: 0,
                  x: -80,
                  transition: { duration: 0.75, ease: [0.7, 0, 0.3, 1] },
                }}
              >
                <div className="cover-border">
                  <div className="cover-top">
                    <Feather size={22} strokeWidth={1.3} />
                    <span>A PERSONAL COLLECTION</span>
                  </div>

                  <div className="cover-center">
                    <p className="cover-eyebrow">A collection of</p>
                    <h1>Ideas &amp;</h1>
                    <h1>Experiences</h1>
                    <div className="cover-divider">
                      <span />
                      <BookOpen size={18} />
                      <span />
                    </div>
                    <p className="cover-name">Triveni Jadhav</p>
                  </div>

                  <div className="cover-bottom">
                    <span>COMPUTER ENGINEERING</span>
                    <span>EST. 2026</span>
                  </div>
                </div>

                <button
                  className="open-diary-button"
                  type="button"
                >
                  Explore my world
                  <ArrowRight size={17} />
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="pages"
                className="diary-pages"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: reducedMotion ? 0 : 0.3 }}
              >
                <JournalDeck bookRef={bookRef} currentPage={currentPage}
                  onFlip={handleFlip} reducedMotion={reducedMotion}>
                  {sheets}
                </JournalDeck>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>

      {isOpen && (
        <button
          className="close-book-button"
          onClick={() => {
            setIsOpen(false)
            setCurrentPage(0)
            setContentsOpen(false)
          }}
        >
          <BookOpen size={15} />
          <span>Close journal</span>
        </button>
      )}

      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}audio/piano.mp3`}
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false)
          setAudioError("Music unavailable. Please try again.")
        }}
      />
      <aside className="music-player" aria-label="Background music">
        <button type="button" className="music-toggle" onClick={toggleMusic}
          aria-label={isPlaying ? "Pause background music" : "Play background music"}>
          <span aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span>
        </button>
        <div className="music-info">
          <strong>Quiet melodies</strong>
          <small>{isPlaying ? "Soft piano · Playing" : "Soft piano · Paused"}</small>
          {!isIOS && (
            <input type="range" min="0" max="1" step="0.01"
              value={volume} onChange={changeVolume} aria-label="Music volume" />
          )}
          {audioError && <small role="status">{audioError}</small>}
        </div>
      </aside>

      <div className="outside-note">
        <span>✳</span>
        <p>Made with curiosity &amp; a little creativity.</p>
      </div>
    </main>
  )
}

export default function PortfolioDiary() {
  return <MotionConfig reducedMotion="user"><Diary /></MotionConfig>
}
