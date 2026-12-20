import { useState, useEffect } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Download,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  Sun,
  Moon,
  Feather,
  X,
} from 'lucide-react'
import './App.css'
import { translations } from './translations'

// ─── Assets (served from /public) ────────────────────────────────────────────

const PHOTO_MAIN = '/foto-1.png'
const PHOTO_SIDE = '/foto-2.png'
const PROJECT_IMAGE = '/med-project.png'
const PROJECT_URL = 'https://med-connect-agdq.vercel.app/'
const RESUME_URL = encodeURI('/Резюме — Омурбаева Адина.pdf')

// ─── Data ─────────────────────────────────────────────────────────────────────

const techSkills = [
  { name: 'HTML',  icon: '</>', index: '01' },
  { name: 'CSS',   icon: '◫',   index: '02' },
  { name: 'JS',    icon: 'JS',  index: '03' },
  { name: 'React', icon: '⚛',   index: '04' },
  { name: 'Py',    icon: 'Py',  index: '05' },
]

// Real project — MediConnect
const realProject = {
  title: 'MediConnect',
  url: 'https://med-connect-agdq.vercel.app/',
  image: '/med-project.png',
}

// Extra UI strings that don't belong in translations.js
const ui = {
  ky: {
    resume: 'Резюме жүктөө',
    themes: { dark: 'Күңүрт', light: 'Жарык', cream: 'Крем' },
    projectCategory: 'Веб колдонмо · Медицина',
    projectDescription: 'Ишенимдүү ооруканаларды, адистерди жана медициналык кызматтарды бир жерден табууга арналган ыңгайлуу платформа.',
    visitProject: 'Сайтты көрүү',
    projectAlt: 'MediConnect проектинин сүрөтү',
  },
  ru: {
    resume: 'Скачать резюме',
    themes: { dark: 'Тёмная', light: 'Светлая', cream: 'Крем' },
    projectCategory: 'Веб-приложение · Медицина',
    projectDescription: 'Удобная платформа для поиска надёжных больниц, специалистов и медицинских услуг в одном месте.',
    visitProject: 'Открыть сайт',
    projectAlt: 'Скриншот проекта MediConnect',
  },
  en: {
    resume: 'Download resume',
    themes: { dark: 'Dark', light: 'Light', cream: 'Cream' },
    projectCategory: 'Web application · Healthcare',
    projectDescription: 'A convenient platform for finding trusted hospitals, specialists, and medical services in one place.',
    visitProject: 'Visit website',
    projectAlt: 'MediConnect project screenshot',
  },
}

// ─── Theme Switcher ───────────────────────────────────────────────────────────

const THEMES = ['dark', 'light', 'cream']
const THEME_ICONS = {
  dark:  <Moon    size={13} />,
  light: <Sun     size={13} />,
  cream: <Feather size={13} />,
}

function ThemeSwitcher({ theme, onChange, labels }) {
  return (
    <div className="theme-switcher" role="group" aria-label="Theme">
      {THEMES.map((t) => (
        <button
          key={t}
          type="button"
          onClick={() => onChange(t)}
          className={theme === t ? 'active' : ''}
          aria-pressed={theme === t}
          title={labels[t]}
        >
          {THEME_ICONS[t]}
          <span>{labels[t]}</span>
        </button>
      ))}
    </div>
  )
}

// ─── App ─────────────────────────────────────────────────────────────────────

function App() {
  const getPageFromHash = () => {
    const hash = window.location.hash.replace('#', '')
    return ['about', 'education', 'skills', 'achievements', 'projects', 'contact'].includes(hash) ? hash : 'home'
  }

  const [activePage, setActivePage] = useState(getPageFromHash)
  const [menuOpen, setMenuOpen] = useState(false)
  const [language, setLanguage] = useState(() => localStorage.getItem('lang') || 'ky')
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')

  const t = translations[language]
  const u = ui[language]

  useEffect(() => {
    const syncPage = () => {
      setActivePage(getPageFromHash())
      setMenuOpen(false)
    }
    window.addEventListener('hashchange', syncPage)
    return () => window.removeEventListener('hashchange', syncPage)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [activePage])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem('lang', language)
  }, [language])

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [])

  const switchLang = (lang) => setLanguage(lang)

  const goToPage = (page) => {
    setActivePage(page)
    setMenuOpen(false)
    if (page === 'home') {
      history.pushState(null, '', `${window.location.pathname}${window.location.search}`)
    } else {
      history.pushState(null, '', `#${page}`)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const navItems = [
    ['about', t.nav.about],
    ['education', t.nav.education],
    ['skills', t.nav.skills],
    ['achievements', t.achievementsLabel],
    ['projects', t.nav.projects],
    ['contact', t.nav.contact],
  ]

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">

      <div className="top-bar" aria-label="Header controls">
        <a className="top-brand" href="#home" aria-label="Adina — home" onClick={(event) => { event.preventDefault(); goToPage('home') }}>
          <span className="top-brand-mark">A</span>
          <span className="top-brand-name">ADINA<span>.</span></span>
        </a>

        <nav className={`header-nav${menuOpen ? ' open' : ''}`} aria-label="Section navigation">
          {navItems.map(([page, label]) => (
            <a
              key={page}
              href={`#${page}`}
              className={activePage === page ? 'active' : ''}
              onClick={(event) => { event.preventDefault(); goToPage(page) }}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="hero-settings">
            <ThemeSwitcher theme={theme} onChange={setTheme} labels={u.themes} />
            <div className="language-switcher" role="group" aria-label={t.languageLabel}>
              {['ky', 'ru', 'en'].map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => switchLang(lang)}
                  className={language === lang ? 'active' : ''}
                  aria-pressed={language === lang}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <button
            className="header-menu-button"
            type="button"
            aria-label={menuOpen ? t.closeLabel : t.menuLabel}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <main>

        {/* ── Hero + scrapbook ── */}
        <section className="hero-section" id="home" hidden={activePage !== 'home'}>
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={14} /> {t.eyebrow}</div>
            <p className="hero-kicker">{t.kicker}</p>
            <h1>
              {t.hello}<br />
              <em>Adina.</em>
            </h1>
            <p className="hero-lead">{t.nameLead}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects" onClick={(event) => { event.preventDefault(); goToPage('projects') }}>
                {t.viewProjects} <ArrowDown size={17} />
              </a>
              <a className="button button-coral" href={RESUME_URL} download="Резюме — Омурбаева Адина.pdf">
                <Download size={16} /> {u.resume}
              </a>
            </div>
          </div>

          <div className="scrapbook-hero" aria-label="Adina creative scrapbook">
            <span className="tape tape-one" />
            <span className="tape tape-two" />

            <div className="photo-polaroid photo-main">
              <img src={PHOTO_MAIN} alt={t.polaroidAlt} />
              <span>{t.polaroidCaption}</span>
            </div>

            <div className="photo-polaroid photo-side">
              <img src={PHOTO_SIDE} alt={t.secondPortraitAlt} />
            </div>

            <div className="stickers" aria-hidden="true">
              {t.stickers.map((s) => <span key={s}>{s}</span>)}
            </div>
          </div>
        </section>

        {/* ── Marquee ── */}
        <section className="marquee" aria-label="Interests" hidden={activePage !== 'home'}>
          <div className="marquee-track" aria-hidden="true">
            {[0, 1].map((g) => (
              <div className="marquee-group" key={g}>
                {t.marquee.map((item) => (
                  <span key={`${g}-${item}`}>{item} <b>✦</b></span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ── About ── */}
        <section className="section about-section" id="about" hidden={activePage !== 'about'}>
          <div className="section-heading">
            <p className="section-label">{t.aboutLabel}</p>
            <h2>{t.aboutTitle[0]}<br />{t.aboutTitle[1]}</h2>
          </div>
          <div className="about-grid">
            <div className="about-sticker" aria-hidden="true">
              {t.always[0]}<br />{t.always[1]}
            </div>
            <div className="about-copy">
              <p className="large-copy">{t.aboutLarge}</p>
              <p>{t.aboutText}</p>
              <div className="about-actions">
                <a className="text-link" href="#education">
                  {t.learn} <ArrowDown size={17} />
                </a>
                <a className="button button-coral" href={RESUME_URL} download="Резюме — Омурбаева Адина.pdf">
                  <Download size={16} /> {u.resume}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Education ── */}
        <section className="section education-section" id="education" hidden={activePage !== 'education'}>
          <div className="section-heading">
            <p className="section-label">{t.educationLabel}</p>
            <h2>{t.educationTitle[0]}<br />{t.educationTitle[1]}</h2>
          </div>
          <div className="education-grid">
            <div className="education-copy">
              <p>{t.educationText}</p>
            </div>
            <div className="education-list">
              <h3>{t.studying}</h3>
              {t.educationItems.map((item, i) => (
                <p key={item}><span>0{i + 1}</span>{item}</p>
              ))}
            </div>
          </div>
        </section>

        {/* ── Skills ── */}
        <section className="section skills-section" id="skills" hidden={activePage !== 'skills'}>
          <div className="section-heading">
            <p className="section-label">{t.skillsLabel}</p>
            <h2>{t.skillsTitle[0]}<br />{t.skillsTitle[1]}</h2>
          </div>

          <div className="skills-grid">
            {techSkills.map((skill, i) => (
              <article className="skill-card" key={skill.name}>
                <span className="skill-index">{skill.index}</span>
                <div className="skill-icon" aria-hidden="true">{skill.icon}</div>
                <h3>{skill.name}</h3>
                <p>{t.skillLabels[i]}</p>
              </article>
            ))}
          </div>

          <div className="personal-skills">
            <h3>{t.personal}</h3>
            <div className="pills">
              {t.personalSkills.map((s) => (
                <span className="pill" key={s}>{s}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Achievements ── */}
        <section className="section achievements-section" id="achievements" hidden={activePage !== 'achievements'}>
          <div className="section-heading">
            <p className="section-label">{t.achievementsLabel}</p>
            <h2>{t.achievementsTitle[0]}<br />{t.achievementsTitle[1]}</h2>
          </div>
          <div className="achievements-grid">
            {t.achievements.map((a, i) => (
              <article key={a}>
                <span>0{i + 1}</span>
                <p>{a}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── Projects — real project only ── */}
        <section className="section projects-section" id="projects" hidden={activePage !== 'projects'}>
          <div className="projects-header">
            <div className="section-heading">
              <p className="section-label">{t.projectsLabel}</p>
              <h2>{t.projectsTitle[0]}<br /><em>{t.projectsTitle[1]}</em></h2>
            </div>
            <p className="projects-note">{t.projectsNote}</p>
          </div>

          <div className="projects-grid projects-grid-single">
            <article className="project-card project-card-featured">
              <div className="project-art project-art-photo">
                <img src={realProject.image} alt={u.projectAlt} />
                <a
                  className="project-open"
                  href={realProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${realProject.title} — ${u.visitProject}`}
                >
                  <ArrowUpRight size={22} />
                </a>
              </div>
              <div className="project-info">
                <p className="project-category">{u.projectCategory}</p>
                <h3>{realProject.title}</h3>
                <p className="project-description">{u.projectDescription}</p>
                <a
                  className="button button-coral project-visit"
                  href={realProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {u.visitProject} <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* ── Goal band ── */}
        <section className="goal-section" hidden={activePage !== 'projects'}>
          <div className="goal-icon"><BriefcaseBusiness size={34} /></div>
          <div>
            <p className="goal-label section-label">{t.goalLabel}</p>
            <h2>{t.goalTitle[0]}<br />{t.goalTitle[1]} <em>{t.goalTitle[2]}</em></h2>
          </div>
          <p className="goal-copy">{t.goalText}</p>
        </section>

        {/* ── Contact ── */}
        <section className="section contact-section" id="contact" hidden={activePage !== 'contact'}>
          <div className="contact-copy">
            <p className="section-label">{t.contactLabel}</p>
            <h2>{t.contactTitle[0]}<br /><em>{t.contactTitle[1]}</em></h2>
            <p className="contact-lead">{t.contactText}</p>
            <div className="contact-details">
              <a className="contact-link contact-phone" href="tel:+996500110714">
                <span className="contact-icon"><Phone size={18} /></span>
                <span className="contact-text"><small>Телефон</small>0500 11 07 14</span>
              </a>
              <a className="contact-link contact-whatsapp" href="https://wa.me/996500110714" target="_blank" rel="noopener noreferrer">
                <span className="contact-icon"><MessageCircle size={18} /></span>
                <span className="contact-text"><small>WhatsApp</small>Написать в WhatsApp</span>
                <ArrowUpRight className="contact-arrow" size={16} />
              </a>
              <a className="contact-link contact-telegram" href="https://t.me/adiname3" target="_blank" rel="noopener noreferrer">
                <span className="contact-icon"><Send size={18} /></span>
                <span className="contact-text"><small>Telegram</small>@adiname3</span>
                <ArrowUpRight className="contact-arrow" size={16} />
              </a>
              <span className="contact-location"><MapPin size={16} /> Bishkek, Kyrgyzstan</span>
            </div>
          </div>
        </section>

      </main>

      <footer>
        <a className="footer-brand brand" href="#home" onClick={(event) => { event.preventDefault(); goToPage('home') }}>ADINA<span>.</span></a>
        <p>{t.footer}</p>
        <div className="social-links" aria-label="Social">
          <a href="https://github.com" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.185 6.839 9.504.5.093.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.607.069-.607 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.254-4.555-1.112-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.254-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.026 2.747-1.026.546 1.378.202 2.396.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.922.678 1.858 0 1.342-.012 2.422-.012 2.751 0 .267.18.579.688.481C19.138 20.203 22 16.447 22 12.021 22 6.484 17.523 2 12 2z"/>
            </svg>
          </a>
          <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>
            </svg>
          </a>
        </div>
      </footer>

    </div>
  )
}

export default App
