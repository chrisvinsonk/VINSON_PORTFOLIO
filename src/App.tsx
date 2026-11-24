import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const sections = ['hero','about','experience','skills','education','contact']

const experience = [
  { org:'TALENTPLOYER', role:'Program Manager', period:'Feb 2026 – Jul 2026', loc:'Bengaluru, Karnataka, India · Hybrid', desc:'Program delivery and leadership.' },
  { org:'XtraSynergy Solutions (An XtraNet Company)', role:'Program Manager', period:'Aug 2024 – Aug 2025', loc:'Bhopal, Madhya Pradesh, India', desc:'Program management across delivery portfolios.' },
  { org:'KANINI', role:'Manager – IT Application Development', period:'Jun 2022 – Sep 2023', loc:'Bengaluru, Karnataka, India', desc:'Meeting Summarization using GPT-4, Turbo and DaVinci prompts in Python. DigiPrint content management across company sectors. AnnexCloud reporting over large data volumes via Databricks. Azure DevOps for source code, deployment and monitoring under Scrum. Stakeholder management with successful quality deliveries.' },
  { org:'Wisdomleaf Technologies', role:'Project Manager', period:'Mar 2018 – Mar 2019', loc:'Bengaluru, Karnataka, India', desc:'Implemented Agile Scrum: sprint planning, backlog refinement, retrospectives and demonstrations. Removed daily impediments to sustain sprint delivery and velocity. Requirement analysis, estimation and sprint planning aligned to client priorities using Jira. Coordinated developers and operations for releases. Built a worldwide Teaching Jobs portal in .NET and SQL Server. Managed the full software development lifecycle.' },
  { org:'Accenture', role:'Team Lead', period:'Sep 2008 – Feb 2016', loc:'Bengaluru, Karnataka, India', desc:'Designated “Expert” in Project Delivery; .NET architect; team leading, mentoring, estimating and scheduling. Domains: Retail, Life Sciences, Logistics, Investment, Customised ERP and Healthcare. Managed projects/programs with management concepts under CMM quality procedures.' },
  { org:'Mphasis', role:'Software Engineer', period:'Jul 2006 – Nov 2007', loc:'Bengaluru Area, India', desc:'C#, ASP.NET 2.0, .NET 3.0, WCF, Enterprise Architect and MVC.' },
  { org:'Microsense Private Limited', role:'Senior Software Engineer', period:'Jan 2004 – Oct 2005', loc:'Bengaluru, Karnataka, India', desc:'C#, ADO.NET, ASP.NET, Windows applications and SQL Server.' },
  { org:'Contech Software', role:'Software Engineer', period:'Nov 2000 – Jul 2002', loc:'Bengaluru, Karnataka, India', desc:'C#, ADO.NET, Windows applications and SQL Server.' },
]

const skillGroups = [
  { title:'Program & Project Management', items:['Program delivery','Project lifecycle management','Estimation & scheduling','Risk & issue management','Quality (CMM) procedures'] },
  { title:'Agile & Scrum', items:['Scrum Master','Sprint planning & refinement','Retrospectives','Backlog management (Jira)','SAFe at organisational level'] },
  { title:'Delivery & Execution', items:['Lean delivery','Automated releases','Azure DevOps (CI/CD)','Cross-geographic teams (20–100)','Stakeholder management'] },
  { title:'Technical Expertise', items:['.NET / C#','SQL Server','Python (GPT prompts)','Databricks','ASP.NET, WCF, MVC'] },
  { title:'Stakeholder & Team Leadership', items:['Mentoring & coaching','Team leading','Cross-functional coordination','Client-facing delivery','Executive communication'] },
]

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in') })
    }, { threshold: 0.15 })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

export default function App() {
  const [active, setActive] = useState('hero')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  useReveal()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
    }, { threshold: 0.35, rootMargin: '-80px 0px -40% 0px' })
    sections.forEach(s => { const el = document.getElementById(s); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 72
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
    setMenuOpen(false)
  }

  return (
    <div>
      <nav className={`nav ${scrolled?'scrolled':''}`}>
        <div className="nav-inner">
          <div className="brand">Dr. Vinson Jos <span>Kunnankada</span></div>
          <button className="menu-btn" onClick={() => setMenuOpen(o=>!o)} aria-label="Menu">
            <span/><span/><span/>
          </button>
          <div className={`nav-links ${menuOpen?'open':''}`}>
            {sections.map(s => (
              <a key={s} href={`#${s}`} className={active===s?'active':''} onClick={(e)=>{e.preventDefault();scrollTo(s)}}>
                {s}
              </a>
            ))}
          </div>
          <a className="nav-cta" href="#contact" onClick={(e)=>{e.preventDefault();scrollTo('contact')}}>Get in touch</a>
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" className="hero">
        <div className="hero-grid">
          <div>
            <motion.div className="hero-eyebrow" initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{duration:.8}}>
              Program & Project Manager · Delivery Leader
            </motion.div>
            <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:1,delay:.15}}>
              Dr. Vinson Jos<br/><span className="accent">Kunnankada</span>
            </motion.h1>
            <motion.p className="hero-position" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:.4}}>
              Fellow (FPM), ISBR Business School · 16+ years leading technology programs across .NET, SQL Server and Agile delivery.
            </motion.p>
            <motion.p className="hero-intro" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:.55}}>
              Bridging engineering teams, business stakeholders and organisational leadership — turning complex delivery into dependable outcomes.
            </motion.p>
            <motion.div className="hero-ctas" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:.7}}>
              <button className="btn btn-primary" onClick={()=>scrollTo('experience')}>View Experience</button>
              <button className="btn btn-ghost" onClick={()=>scrollTo('contact')}>Get in Touch</button>
            </motion.div>
            <motion.div className="hero-highlights" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:1,delay:.9}}>
              <div className="highlight"><div className="num">16+</div><div className="lbl">Years in IT</div></div>
              <div className="highlight"><div className="num">20–100</div><div className="lbl">Team Members Led</div></div>
              <div className="highlight"><div className="num">FPM</div><div className="lbl">ISBR, 2026</div></div>
            </motion.div>
          </div>
          <motion.div className="hero-visual" initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{duration:1.1,delay:.3}}>
            <div className="photo-panel">
              <img src="/vinson.png" alt="Dr. Vinson Jos Kunnankada" />
              <div className="hero-tag">
                <span>Senior Technology Leader</span>
                <span>Bengaluru, India</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <div className="container">
          <div className="eyebrow reveal">About</div>
          <h2 className="section-title reveal">A career built at the intersection of engineering and leadership.</h2>
          <div className="about-grid">
            <div className="reveal">
              <p className="about-lead">From writing .NET and SQL Server code to leading programs of 20–100 people across geographies — the through-line has always been dependable delivery.</p>
            </div>
            <div className="about-body reveal">
              <p>With 16 years in the IT industry, Dr. Vinson Jos Kunnankada brings a technical foundation in .NET and SQL Server together with program and project management at scale. He has worked across customized ERP, e-commerce, automation, healthcare, logistics, investment and jobs portals.</p>
              <p>Certified in Prince2 Agile, ScrumAlliance Agile Leadership for Teams, Scrum Professional ScrumMaster, DevOps Leader and DevOps Fundamentals, he has applied Agile, Scrum and DevOps to fast-track delivery through lean practices and automated releases.</p>
              <p>He has implemented SAFe concepts at organisational level and manages cross-geographic teams in challenging environments — bridging engineering, business stakeholders and leadership.</p>
              <blockquote className="about-quote">"It is never too late to return to a dream." — FPM, ISBR Business School, 2026</blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section section-alt">
        <div className="container">
          <div className="eyebrow reveal">Experience</div>
          <h2 className="section-title reveal">Career progression.</h2>
          <div className="exp-list">
            {experience.map((e,i) => (
              <div key={i} className="exp-item reveal">
                <div className="exp-meta">
                  <div className="dates">{e.period}</div>
                  <div className="org">{e.org}</div>
                  <div className="loc">{e.loc}</div>
                </div>
                <div>
                  <div className="exp-role">{e.role}</div>
                  <p className="exp-desc">{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <div className="container">
          <div className="eyebrow reveal">Capabilities</div>
          <h2 className="section-title reveal">Professional strengths.</h2>
          <div className="skills-grid">
            {skillGroups.map((g,i) => (
              <div key={i} className="skill-group reveal">
                <h3>{g.title}</h3>
                <ul>{g.items.map((it,j)=><li key={j}>{it}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section section-dark">
        <div className="container">
          <div className="eyebrow reveal">Education</div>
          <h2 className="section-title reveal">Academic credentials.</h2>
          <div className="edu-grid">
            <div className="edu-item reveal">
              <div className="edu-year">2026</div>
              <div>
                <div className="edu-degree">Fellow Program in Management (FPM)</div>
                <div className="edu-school">ISBR Business School, Bengaluru</div>
              </div>
            </div>
            <div className="edu-item reveal">
              <div className="edu-year">2011</div>
              <div>
                <div className="edu-degree">General Management Programme for IT Executives (GMITE)</div>
                <div className="edu-school">Indian Institute of Management Bangalore</div>
              </div>
            </div>
            <div className="edu-item reveal">
              <div className="edu-year">1998</div>
              <div>
                <div className="edu-degree">Master of Computer Management</div>
                <div className="edu-school">Savitribai Phule Pune University</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section section-dark">
        <div className="container">
          <div className="eyebrow reveal">Contact</div>
          <h2 className="section-title reveal">Let's build dependable delivery together.</h2>
          <div className="contact-grid">
            <div className="reveal">
              <p className="contact-lead">Open to Program and Project leadership roles, advisory conversations and collaborations across technology and delivery.</p>
            </div>
            <div className="contact-info reveal">
              <div className="contact-row">
                <div className="lbl">Location</div>
                <div className="val">Greater Bengaluru Area, India</div>
              </div>
              <div className="contact-row">
                <div className="lbl">LinkedIn</div>
                <div className="val"><a href="https://www.linkedin.com/in/vinsonjosk/" target="_blank" rel="noopener noreferrer" style={{color:'var(--gold)',textDecoration:'underline'}}>linkedin.com/in/vinsonjosk</a></div>
              </div>
              <div className="contact-cta">
                <a className="btn btn-primary" href="https://www.linkedin.com/in/vinsonjosk/" target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} Dr. Vinson Jos Kunnankada · Bengaluru, India
      </footer>
    </div>
  )
}
