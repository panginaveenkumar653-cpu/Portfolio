import { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Braces,
  BriefcaseBusiness,
  Code2,
  Database,
  GraduationCap,
  Layers3,
  Lightbulb,
  Mail,
  MapPin,
  Quote,
  SendHorizontal,
  Sparkles,
} from 'lucide-react'
import { motion } from 'framer-motion'
import profileImage from './assets/naveen-profile.png'
import discoverAmazonImage from './assets/discover-amazon.png'
import aarogyaDristiImage from './assets/aarogya-dristi.png'
import invoiceGeneratorImage from './assets/invoice-generator.png'
import studentGradePortalImage from './assets/student-grade-portal.png'
import './App.css'

const skillGroups = [
  {
    title: 'Frontend',
    icon: Code2,
    skills: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'React'],
  },
  {
    title: 'Backend',
    icon: Braces,
    skills: ['Node.js', 'Express.js'],
  },
  {
    title: 'Database',
    icon: Database,
    skills: ['MongoDB', 'MySQL'],
  },
  {
    title: 'Tools & workflow',
    icon: Layers3,
    skills: ['Git', 'GitHub', 'VS Code', 'Postman'],
  },
  {
    title: 'AI & emerging tech',
    icon: Lightbulb,
    skills: ['AI Enthusiast', 'AI Project Development'],
  },
]

const projects = [
  {
    number: '01',
    title: 'Discover-the-Amazon',
    description:
      'A 20-page responsive website inspired by the Amazon rainforest, with gallery-ready layouts and a shared contact experience.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    visual: 'amazon',
    image: discoverAmazonImage,
    imageAlt: 'Discover the Amazon website homepage',
    live: 'https://discover-the-amazon.onrender.com',
    github: 'https://github.com/panginaveenkumar653-cpu/Discover-the-Amazon',
  },
  {
    number: '02',
    title: 'Invoice Generator',
    description:
      'A practical JavaScript application for creating clear, professional invoices and organizing billing details.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    visual: 'invoice',
    image: invoiceGeneratorImage,
    imageAlt: 'Invoice Generator website homepage',
    github: 'https://github.com/panginaveenkumar653-cpu/Invoice-generator',
  },
  {
    number: '03',
    title: 'AAROGYA-DRISTI',
    description:
      'An AI-assisted oral cancer early-detection concept supporting telemedicine, doctor consultations, and digital health records.',
    tags: ['JavaScript'],
    visual: 'health',
    image: aarogyaDristiImage,
    imageAlt: 'AAROGYA-DRISTI healthcare website homepage',
    live: 'https://aarogya-dristi-1.onrender.com',
    github: 'https://github.com/ganeshpetla231-source/AAROGYA-DRISTI',
  },
  {
    number: '04',
    title: 'Student Grade Portal',
    description:
      'A user-friendly web application for helping students and teachers manage grades and academic records.',
    tags: ['JavaScript'],
    visual: 'education',
    image: studentGradePortalImage,
    imageAlt: 'Student Grade Portal website homepage',
    live: 'https://student-grade-portal-frontend.onrender.com/',
    github: 'https://github.com/petlaclarckkar/student-grade-portal',
  },
]

const contactEmail = 'panginaveenkumar653@gmail.com'
const githubUrl = 'https://github.com/panginaveenkumar653-cpu'
const linkedinUrl = 'https://www.linkedin.com/feed/'

function App() {
  const [formStatus, setFormStatus] = useState('')
  const [activeJourney, setActiveJourney] = useState(null)

  function handleContactSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = `Portfolio message from ${formData.get('name')}`
    const body = [
      `Name: ${formData.get('name')}`,
      `Email: ${formData.get('email')}`,
      '',
      formData.get('message'),
    ].join('\n')
    setFormStatus('Opening your email app with this message. It is not sent until you press Send there.')
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Pangi Naveen, home">
          <span className="wordmark-box">PN</span><span className="wordmark-dot">.</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#journey">Journey</a>
          <a href="#projects">Projects</a>
          <a className="nav-contact" href="#contact">
            Contact <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow"><span className="status-dot" /> MERN Stack · AI Enthusiast</p>
          <h1>
            Pangi
            <br />
            <span>Naveen</span>
          </h1>
          <p className="hero-role">Developer turning ideas into <span>useful digital experiences.</span></p>
          <p className="hero-intro">
            MERN Stack Developer, aspiring software developer, and AI
            enthusiast. I love learning by building things for the web.
          </p>
          <div className="hero-actions">
            <motion.a className="button button-primary" href="#projects" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              Explore my work <ArrowRight size={16} aria-hidden="true" />
            </motion.a>
            <a className="text-link" href="#about">
              A little about me <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-meta">
            <span className="hero-meta-line" />
            <span>Curious mind. Thoughtful code. Always growing.</span>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            <a href={githubUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={12} /></a>
            <a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={12} /></a>
            <a href={`mailto:${contactEmail}`}>Email <ArrowUpRight size={12} /></a>
          </div>
        </motion.div>
        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="orbit orbit-one" aria-hidden="true" />
          <div className="orbit orbit-two" aria-hidden="true" />
          <span className="portrait-index" aria-hidden="true">01 — NAVEEN</span>
          <div className="hero-portrait-frame">
            <img className="hero-portrait" src={profileImage} alt="Pangi Naveen at work" />
            <span className="portrait-mark" aria-label="Pangi Naveen">PN</span>
          </div>
          <div className="float-card float-card-top"><Code2 size={17} /><span><strong>Full-stack</strong><small>Building for the web</small></span></div>
          <div className="float-card float-card-bottom"><MapPin size={16} /><span><strong>Visakhapatnam</strong><small>Based in</small></span></div>
          <span className="art-star star-one" aria-hidden="true">✳</span>
          <span className="art-star star-two" aria-hidden="true">✳</span>
        </motion.div>
        <a className="scroll-cue" href="#about">
          <span>Scroll to discover</span>
          <ArrowDown size={15} aria-hidden="true" />
        </a>
      </section>

      <section className="about section-wrap section-border" id="about">
        <div className="section-heading">
          <p className="eyebrow">01 / About</p>
          <h2>A little about <span>me.</span></h2>
        </div>
        <div className="about-content">
          <p className="about-lead">
            I’m Pangi Naveen — a lifelong learner making the move from Botany
            into software development.
          </p>
          <p className="body-copy">
            I hold an M.Sc. in Botany from Visakhapatnam and am building my
            software skills through hands-on MERN projects and an AI
            Fellowship. My goal is to grow into a software developer who makes
            useful, thoughtful digital experiences.
          </p>
          <div className="about-note">
            <Sparkles size={17} aria-hidden="true" />
            <p><strong>My motto</strong> — Keep learning. Keep building. Stay curious.</p>
          </div>
        </div>
      </section>

      <section className="journey section-wrap section-border" id="journey">
        <div className="section-heading">
          <p className="eyebrow">02 / My journey</p>
          <h2>Different roots.<br /><span>New direction.</span></h2>
          <p className="body-copy journey-intro">
            A learning journey shaped by curiosity, practice, and a willingness
            to start somewhere new.
          </p>
        </div>
        <div className="timeline">
          <article className="timeline-item">
            <span className="timeline-marker"><GraduationCap size={17} /></span>
            <div className="timeline-card">
              <button
                className="timeline-toggle"
                type="button"
                aria-expanded={activeJourney === 0}
                onClick={() => setActiveJourney(activeJourney === 0 ? null : 0)}
              >
                <span className="timeline-label">Education</span>
                <h3>M.Sc. Botany</h3>
                <span className="timeline-place"><MapPin size={14} /> Visakhapatnam</span>
                <ArrowDown className="timeline-chevron" size={15} />
              </button>
              {activeJourney === 0 && (
                <p className="timeline-detail">A postgraduate background in Botany, bringing a scientific perspective to a new path in technology.</p>
              )}
            </div>
          </article>
          <article className="timeline-item">
            <span className="timeline-marker"><Code2 size={17} /></span>
            <div className="timeline-card">
              <button
                className="timeline-toggle"
                type="button"
                aria-expanded={activeJourney === 1}
                onClick={() => setActiveJourney(activeJourney === 1 ? null : 1)}
              >
                <span className="timeline-label">Hands-on learning</span>
                <h3>MERN Stack Development</h3>
                <span className="timeline-place">Learning by building</span>
                <ArrowDown className="timeline-chevron" size={15} />
              </button>
              {activeJourney === 1 && (
                <p className="timeline-detail">Practicing frontend, backend, and database skills through projects with React, Node.js, Express, and MongoDB.</p>
              )}
            </div>
          </article>
          <article className="timeline-item">
            <span className="timeline-marker"><Lightbulb size={17} /></span>
            <div className="timeline-card">
              <button
                className="timeline-toggle"
                type="button"
                aria-expanded={activeJourney === 2}
                onClick={() => setActiveJourney(activeJourney === 2 ? null : 2)}
              >
                <span className="timeline-label">Experience & training</span>
                <h3>AI Fellowship</h3>
                <span className="timeline-place">Practical learning experience</span>
                <ArrowDown className="timeline-chevron" size={15} />
              </button>
              {activeJourney === 2 && (
                <p className="timeline-detail">Exploring AI and building practical skills. Fellowship provider, curriculum, and dates can be added when available.</p>
              )}
            </div>
          </article>
        </div>
      </section>

      <div className="tech-ribbon" aria-label="Technologies: React, JavaScript, Node.js, Express, MongoDB, Git">
        <div className="tech-ribbon-track" aria-hidden="true">
          {[0, 1].map((repeat) => (
            <span className="tech-ribbon-set" key={repeat}>
              {['React', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'Git'].map((tech) => (
                <span className="tech-ribbon-item" key={`${repeat}-${tech}`}>
                  <i />{tech}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <section className="skills section-wrap section-border" id="skills">
        <div className="section-heading">
          <p className="eyebrow">03 / Technical skills</p>
          <h2>My growing <span>toolkit.</span></h2>
        </div>
        <div className="skill-grid">
          {skillGroups.map(({ title, icon: Icon, skills: items }, index) => (
            <motion.article
              className="skill-card"
              key={title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.48, delay: index * 0.08 }}
            >
              <div className="skill-card-heading">
                <span className="skill-icon"><Icon size={18} aria-hidden="true" /></span>
                <h3>{title}</h3>
              </div>
              <div className="tag-list">
                {items.map((skill) => <span className="tag" key={skill}>{skill}</span>)}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="projects section-wrap section-border" id="projects">
        <div className="projects-heading">
          <div className="section-heading">
            <p className="eyebrow">04 / Featured projects</p>
            <h2>My <span>Portfolio.</span></h2>
          </div>
          <p className="body-copy projects-intro">
            A few ideas shaped into practical, user-friendly web projects.
          </p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: Number(project.number) * 0.1 }}
            >
              <div className={`project-visual project-visual-${project.visual}`} aria-hidden="true">
                <div className={`preview-window${project.image ? ' preview-window-image' : ''}`}>
                  {project.image ? (
                    <img className="project-screenshot" src={project.image} alt={project.imageAlt} />
                  ) : (
                    <>
                      <div className="preview-topbar">
                        <span /><span /><span />
                        <i />
                      </div>
                      {project.visual === 'invoice' ? (
                        <div className="invoice-preview">
                          <div className="preview-greeting"><span>INVOICE</span><b>+</b></div>
                          <div className="preview-title">Create an invoice</div>
                          <div className="preview-field"><span>Client name</span><i /></div>
                          <div className="preview-field"><span>Project details</span><i /></div>
                          <div className="preview-total"><span>Total</span><b>Ready to send</b></div>
                        </div>
                      ) : (
                        <div className="expense-preview">
                          <div className="preview-greeting"><span>OVERVIEW</span><b>•••</b></div>
                          <div className="preview-title">Your spending</div>
                          <div className="expense-chart">
                            {[34, 56, 42, 74, 50, 88, 62, 100, 68, 84, 55, 76].map((height, index) => (
                              <i className={index === 7 ? 'highlight-bar' : ''} key={height} style={{ height: `${height}%` }} />
                            ))}
                          </div>
                          <div className="expense-legend"><i /><span>Monthly overview</span><b>↗</b></div>
                        </div>
                      )}
                    </>
                  )}
                </div>
                <span className="visual-glow" />
              </div>
              <div className="project-info">
                <div className="project-title-line">
                  <span className="project-number">{project.number}</span>
                  <h3>{project.title}</h3>
                </div>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                </div>
                <div className="project-links" aria-label={`${project.title} project links`}>
                  {project.forkedFrom && <span>Forked from {project.forkedFrom}</span>}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer">
                      <ArrowUpRight size={13} /> Live demo
                    </a>
                  )}
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <Code2 size={13} /> View on GitHub <ArrowUpRight size={12} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="experience section-wrap section-border" id="experience">
        <div className="section-heading">
          <p className="eyebrow">05 / Experience & training</p>
          <h2>Learning through <span>practice.</span></h2>
        </div>
        <article className="experience-card">
          <span className="experience-icon"><BriefcaseBusiness size={20} /></span>
          <div className="experience-copy">
            <span className="timeline-label">Fellowship</span>
            <h3>AI Fellowship</h3>
            <p>Exploring AI through a practical learning experience. Provider and dates can be added when available.</p>
          </div>
          <span className="experience-status"><span className="status-dot" /> Learning</span>
        </article>
      </section>

      <section className="credentials section-wrap section-border" id="certifications">
        <div className="section-heading">
          <p className="eyebrow">06 / Certifications</p>
          <h2>Learning worth <span>sharing.</span></h2>
          <p className="body-copy">Certificate previews will appear here as you add verified credentials.</p>
        </div>
        <div className="empty-credential">
          <span className="empty-credential-icon"><Award size={22} /></span>
          <div>
            <h3>Certificate gallery</h3>
            <p>Add a certificate title, issuer, date, and image or verification link to feature it here.</p>
          </div>
          <span className="empty-state-label">Ready for your credentials</span>
        </div>
      </section>

      <section className="achievements section-wrap section-border" id="achievements">
        <div className="section-heading">
          <p className="eyebrow">07 / Achievements</p>
          <h2>Milestones in <span>progress.</span></h2>
        </div>
        <div className="achievement-card">
          <span className="achievement-icon"><Sparkles size={20} /></span>
          <div>
            <h3>Your next milestone goes here.</h3>
            <p>Share a hackathon, award, or accomplishment and it can take the spotlight here.</p>
          </div>
        </div>
      </section>

      <section className="services section-wrap section-border" id="services">
        <div className="section-heading">
          <p className="eyebrow">08 / My services</p>
          <h2>Ideas into <span>experiences.</span></h2>
        </div>
        <div className="service-grid">
          <article className="service-card">
            <span className="service-number">01</span>
            <Code2 size={20} />
            <h3>Web development</h3>
            <p>Responsive web experiences built with modern frontend and MERN stack tools.</p>
          </article>
          <article className="service-card">
            <span className="service-number">02</span>
            <Layers3 size={20} />
            <h3>UI development</h3>
            <p>Clean, accessible interfaces with thoughtful layout, details, and interactions.</p>
          </article>
          <article className="service-card">
            <span className="service-number">03</span>
            <Lightbulb size={20} />
            <h3>AI project development</h3>
            <p>Exploring practical ways to bring AI ideas into useful digital projects.</p>
          </article>
        </div>
      </section>

      <section className="testimonials section-wrap section-border" id="testimonials">
        <div className="section-heading">
          <p className="eyebrow">09 / Testimonials</p>
          <h2>Kind words, <span>when ready.</span></h2>
        </div>
        <div className="testimonial-empty">
          <Quote size={22} />
          <p>Mentor and collaborator feedback will be featured here with permission.</p>
        </div>
      </section>

      <section className="contact section-wrap" id="contact">
        <div>
          <p className="eyebrow">10 / Contact me</p>
          <h2>Let’s start a <span>conversation.</span></h2>
          <p className="body-copy contact-intro">
            Have an opportunity, a project idea, or just want to connect? Leave
            a note and send it directly through your email app.
          </p>
          <div className="contact-socials">
            <a href={`mailto:${contactEmail}`}><Mail size={15} /> {contactEmail} <ArrowUpRight size={13} /></a>
            <a href={githubUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a>
            <a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleContactSubmit}>
          <label>
            Your name
            <input autoComplete="name" name="name" placeholder="How should I address you?" required />
          </label>
          <label>
            Email address
            <input autoComplete="email" name="email" placeholder="you@example.com" required type="email" />
          </label>
          <label>
            Your message
            <textarea name="message" placeholder="Tell me a little about what’s on your mind..." required rows="4" />
          </label>
          <button className="button button-primary contact-submit" type="submit">
            Send via email <SendHorizontal size={15} />
          </button>
          <p className="form-note" aria-live="polite">
            {formStatus || 'Your email app will open with the message ready to send.'}
          </p>
        </form>
      </section>

      <footer className="site-footer section-wrap">
        <a className="wordmark" href="#home" aria-label="Back to top"><span className="wordmark-box">PN</span><span className="wordmark-dot">.</span></a>
        <p>Designed with curiosity. Built by Pangi Naveen.</p>
        <a className="footer-top" href="#home">Back to top <ArrowUpRight size={14} /></a>
      </footer>
    </main>
  )
}

export default App

