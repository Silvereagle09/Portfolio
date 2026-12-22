import { useState, useRef } from "react"
import { AnimatePresence, motion } from "framer-motion"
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
    name: "Algorand / Pera Wallet Build",
    category: "Blockchain",
    description:
      "A blockchain-focused project developed as part of Build with Bharat at NIT Delhi, with participation in the x402 track.",
    details: [
      "Explored the Algorand ecosystem and Pera Wallet integration.",
      "Worked on a blockchain-based project concept as part of the event.",
      "Participated in the Round 2 stage of the Build with Bharat initiative.",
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
    heading: "Other Interests",
    items: ["Cybersecurity", "Database Management", "Problem Solving", "DSA"],
  },
]

function Diary() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(0)

  const goToPage = (page) => {
    setCurrentPage(Math.max(0, Math.min(page, pages.length - 1)))
  }

  const nextPage = () => {
    setCurrentPage((page) => Math.min(page + 1, pages.length - 1))
  }

  const previousPage = () => {
    setCurrentPage((page) => Math.max(page - 1, 0))
  }

  const activePage = pages[currentPage]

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
    audio.volume = volume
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
    if (audioRef.current) audioRef.current.volume = value
  }

  return (
    <main className="diary-background">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />

      <div className="diary-layout">
        {isOpen && (
          <motion.aside
            className="diary-index"
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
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
                  onClick={() => goToPage(item.page)}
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

        <section className={`diary-book ${isOpen ? "book-open" : "book-closed"}`}>
          <div className="book-spine" />

          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="cover"
                className="diary-cover"
                initial={{ rotateY: 0 }}
                exit={{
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
                  onClick={() => setIsOpen(true)}
                >
                  Explore my world
                  <ArrowRight size={17} />
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="pages"
                className="diary-pages"
                initial={{ opacity: 0, rotateY: 12, x: 50 }}
                animate={{ opacity: 1, rotateY: 0, x: 0 }}
                transition={{ duration: 0.65, ease: "easeOut" }}
              >
                <div className="page-paper">
                  <div className="page-top">
                    <span>TRIVENI JADHAV</span>
                    <span>MY PORTFOLIO</span>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.article
                      key={currentPage}
                      className="first-page"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="page-content">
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
                              Hey, I'm Triveni — a final-year Computer Engineering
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
                            <p className="page-paragraph project-description">
                              {activePage.project.description}
                            </p>

                            <h3 className="detail-heading">What I explored</h3>
                            <ul className="project-details-list">
                              {activePage.project.details.map((detail, index) => (
                                <li key={index}>{detail}</li>
                              ))}
                            </ul>

                            <h3 className="detail-heading">Technologies</h3>
                            <div className="project-tech">
                              {activePage.project.technologies.map((tech) => (
                                <span key={tech}>{tech}</span>
                              ))}
                            </div>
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
                    </motion.article>
                  </AnimatePresence>

                  <div className="page-navigation">
                    <button
                      onClick={previousPage}
                      disabled={currentPage === 0}
                      aria-label="Previous page"
                    >
                      <ArrowLeft size={16} />
                      <span>Previous</span>
                    </button>

                    <span className="page-counter">
                      {String(currentPage + 1).padStart(2, "0")} /{" "}
                      {String(pages.length).padStart(2, "0")}
                    </span>

                    <button
                      onClick={nextPage}
                      disabled={currentPage === pages.length - 1}
                      aria-label="Next page"
                    >
                      <span>Next</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>

                  <div className="page-bottom">
                    <span>PERSONAL PORTFOLIO</span>
                    <span>{String(currentPage + 1).padStart(2, "0")}</span>
                  </div>
                </div>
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
          <input type="range" min="0" max="1" step="0.01"
            value={volume} onChange={changeVolume} aria-label="Music volume" />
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

export default Diary
