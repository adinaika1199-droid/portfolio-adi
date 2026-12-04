import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Camera,
  Coffee,
  Code2,
  Mail,
  MapPin,
  Menu,
  Music,
  Plane,
  Send,
  Sparkles,
  Target,
  X,
} from 'lucide-react'
import './App.css'
import './Luxury.css'
import { translations } from './translations.js'
import adinaMainPhoto from './assets/Снимок экрана 2026-12-04 155356.png'
import adinaSidePhoto from './assets/Снимок экрана 2026-12-04 155413.png'

const skills = [
  { name: 'HTML', icon: '< />' },
  { name: 'CSS', icon: '◫' },
  { name: 'JavaScript', icon: 'JS' },
  { name: 'React', icon: '⚛' },
  { name: 'Python', icon: 'Py' },
]

const projects = [
  { number: '01', color: 'coral' },
  { number: '02', color: 'lime' },
  { number: '03', color: 'violet' },
]

function AppV2() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const [formError, setFormError] = useState('')
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('portfolio-language')
    return ['ky', 'ru', 'en'].includes(saved) ? saved : 'en'
  })

  const t = translations[language]

  useEffect(() => {
    localStorage.setItem('portfolio-language', language)
    document.documentElement.lang = language
  }, [language])

  const closeMenu = () => setMenuOpen(false)

  const switchLanguage = (nextLanguage) => {
    setLanguage(nextLanguage)
    closeMenu()
  }

  const submitForm = (event) => {
    event.preventDefault()
    if (!event.currentTarget.checkValidity()) {
      setFormError(t.errorRequired)
      event.currentTarget.reportValidity()
      return
    }
    setFormError('')
    setSent(true)
    event.currentTarget.reset()
  }

  return (
    <div className="site-shell">
      <nav className="nav" aria-label={t.navLabel || t.nav.about}>
        <a className="brand" href="#home" onClick={closeMenu}>ADINA<span>.</span></a>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? t.closeLabel : t.menuLabel}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#about" onClick={closeMenu}>{t.nav.about}</a>
          <a href="#vision" onClick={closeMenu}>{t.nav.vision}</a>
          <a href="#skills" onClick={closeMenu}>{t.nav.skills}</a>
          <a href="#projects" onClick={closeMenu}>{t.nav.projects}</a>
          <a href="#education" onClick={closeMenu}>{t.nav.education}</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>{t.nav.contact} <ArrowUpRight size={16} /></a>
        </div>

        <div className="language-switcher" aria-label={t.languageLabel}>
          <button type="button" onClick={() => switchLanguage('ky')} className={language === 'ky' ? 'active' : ''}>KY</button>
          <button type="button" onClick={() => switchLanguage('ru')} className={language === 'ru' ? 'active' : ''}>RU</button>
          <button type="button" onClick={() => switchLanguage('en')} className={language === 'en' ? 'active' : ''}>EN</button>
        </div>
      </nav>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={15} /> {t.eyebrow}</div>
            <p className="hero-kicker">{t.kicker}</p>
            <h1>{t.hello}<br /><em>Adina.</em></h1>
            <p className="hero-lead">{t.nameLead}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">{t.viewProjects} <ArrowDown size={18} /></a>
              <a className="text-link" href="#contact">{t.contactMe} <ArrowUpRight size={18} /></a>
            </div>
          </div>

          <div className="scrapbook-hero" aria-label={t.polaroidCaption}>
            <span className="tape tape-one" />
            <span className="tape tape-two" />
            <div className="photo-polaroid photo-main">
              <img src={adinaMainPhoto} alt={t.polaroidAlt} />
              <span>{t.polaroidCaption}</span>
            </div>
            <div className="photo-polaroid photo-side">
              <img src={adinaSidePhoto} alt={t.secondPortraitAlt} />
            </div>
            <div className="notebook-card">
              <span className="paperclip" />
              <p>{t.littleWorld}<br />{t.world}</p>
              <div className="notebook-icons">
                <Camera size={18} /><Coffee size={18} /><Music size={18} /><Plane size={18} /><BookOpen size={18} />
              </div>
            </div>
            <div className="stickers">
              {t.stickers.map((sticker) => <span key={sticker}>{sticker}</span>)}
            </div>
          </div>
        </section>

        <section className="marquee" aria-label={t.nav.vision}>
          <div className="marquee-track">
            {[0, 1].map((group) => (
              <div className="marquee-group" key={group}>
                {t.marquee.map((item) => <span key={item}>{item}<b> ✦</b></span>)}
              </div>
            ))}
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading">
            <p>{t.aboutLabel}</p>
            <h2>{t.aboutTitle[0]}<br />{t.aboutTitle[1]}</h2>
          </div>
          <div className="about-grid">
            <div className="about-sticker">{t.always[0]}<br />{t.always[1]}</div>
            <div className="about-copy">
              <p className="large-copy">{t.aboutLarge}</p>
              <p>{t.aboutText}</p>
              <a className="text-link" href="#skills">{t.learn} <ArrowDown size={18} /></a>
            </div>
          </div>
        </section>

        <section className="section vision-section" id="vision">
          <div className="section-heading">
            <p>{t.visionLabel}</p>
            <h2>{t.visionTitle[0]}<br />{t.visionTitle[1]}</h2>
          </div>
          <p className="vision-intro">{t.visionIntro}</p>
          <div className="vision-grid">
            {t.goals.map((goal, index) => (
              <article className="vision-item" key={goal}><span>0{index + 1}</span><p>{goal}</p></article>
            ))}
          </div>
        </section>

        <section className="section education-section" id="education">
          <div className="section-heading">
            <p>{t.educationLabel}</p>
            <h2>{t.educationTitle[0]}<br />{t.educationTitle[1]}</h2>
          </div>
          <div className="education-grid">
            <p className="education-copy">{t.educationText}</p>
            <div className="education-list">
              <h3>{t.studying}</h3>
              {t.educationItems.map((item, index) => <p key={item}><span>0{index + 1}</span>{item}</p>)}
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading light-heading">
            <p>{t.skillsLabel}</p>
            <h2>{t.skillsTitle[0]}<br />{t.skillsTitle[1]}</h2>
          </div>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <article className="skill-card" key={skill.name}>
                <span className="skill-index">0{index + 1}</span>
                <div className="skill-icon">{skill.icon}</div>
                <h3>{skill.name}</h3>
                <p>{t.skillLabels[index]}</p>
              </article>
            ))}
          </div>
          <div className="personal-skills">
            <h3>{t.personal}</h3>
            <ul>{t.personalSkills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </div>
        </section>

        <section className="section achievements-section">
          <div className="section-heading">
            <p>{t.achievementsLabel}</p>
            <h2>{t.achievementsTitle[0]}<br />{t.achievementsTitle[1]}</h2>
          </div>
          <div className="achievements-grid">
            {t.achievements.map((achievement, index) => (
              <article key={achievement}><span>0{index + 1}</span><p>{achievement}</p></article>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="projects-header">
            <div className="section-heading">
              <p>{t.projectsLabel}</p>
              <h2>{t.projectsTitle[0]}<br />{t.projectsTitle[1]}</h2>
            </div>
            <p className="projects-note">{t.projectsNote}</p>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.number}>
                <div className={`project-art ${project.color}`}>
                </div>
                <p className="project-category">{t.projectItems[index][1]}</p>
                <h3>{t.projectItems[index][0]}</h3>
                <p className="project-description">{t.projectItems[index][2]}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="goal-section">
          <div className="goal-icon"><BriefcaseBusiness /></div>
          <div><p className="goal-label">{t.goalLabel}</p><h2>{t.goalTitle[0]}<br />{t.goalTitle[1]} <em>{t.goalTitle[2]}</em></h2></div>
          <p className="goal-copy">{t.goalText}</p>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-copy">
            <p className="contact-kicker">{t.contactLabel}</p>
            <h2>{t.contactTitle[0]}<br />{t.contactTitle[1]}</h2>
            <p>{t.contactText}</p>
            <div className="contact-details">
              <a href="mailto:adina@example.com"><Mail size={18} /> adina@example.com</a>
              <span><MapPin size={18} /> {t.available}</span>
            </div>
          </div>

          <form className="contact-form" onSubmit={submitForm}>
            <label><span>{t.name}</span><input name="name" type="text" placeholder={t.name} required /></label>
            <label><span>{t.email}</span><input name="email" type="email" placeholder="you@example.com" required /></label>
            <label><span>{t.message}</span><textarea name="message" placeholder={t.messagePlaceholder} required /></label>
            <button className="button button-coral" type="submit">{sent ? t.sent : t.send} <Send size={17} /></button>
            {formError && <p className="form-error">{formError}</p>}
          </form>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#home" aria-label={t.backToTop}>ADINA<span>.</span></a>
        <p>{t.footer}</p>
        <div className="social-links">
          <a href="https://github.com" target="_blank" rel="noreferrer" aria-label={t.github}><Code2 /></a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label={t.linkedin}><BriefcaseBusiness /></a>
          <a href="#home" aria-label={t.backToTop}><ArrowUpRight /></a>
        </div>
      </footer>
    </div>
  )
}

export default AppV2
