import { ArrowUpRight, Code2, BriefcaseBusiness, Mail, Database, ShieldCheck, Layers3, Menu, X } from 'lucide-react'
import { useState } from 'react'

const skills = [
  { title: 'Backend development', items: ['Java', 'Spring Boot', 'ASP.NET Core', 'C#'] },
  { title: 'API development', items: ['REST APIs', 'HTTP', 'JSON', 'API integration'] },
  { title: 'Database & persistence', items: ['Oracle SQL', 'Spring Data JPA', 'Hibernate', 'Stored Procedures'] },
  { title: 'Security', items: ['Authentication', 'Authorization', 'JWT', 'OTP', 'Role-based access'] },
  { title: 'Application engineering', items: ['Business logic', 'Request validation', 'Error handling', 'Debugging'] },
  { title: 'Collaboration', items: ['Requirement analysis', 'Backend design participation', 'Team coordination', 'Stakeholder communication'] },
]

const projects = [
  {
    number: '01', name: 'Procurement Management System', type: 'Enterprise application · Java / Spring Boot',
    summary: 'A procurement application supporting tender-related activities, vendor onboarding and procurement workflows.',
    work: ['Backend REST API development', 'Login, OTP verification and JWT-based authentication', 'Role-based access control and session management', 'Oracle database integration'],
    note: 'Project description is generalized to avoid exposing confidential business information.'
  },
  {
    number: '02', name: 'Reporting Service / Transaction Inquiry', type: 'Enterprise reporting · Spring Boot / Oracle',
    summary: 'A reporting service that provides transaction inquiry capabilities using transaction identifiers or account and date-range criteria.',
    work: ['REST API and request validation', 'Spring Data JPA repository integration', 'Transaction search criteria and standardized responses', 'Error handling and authentication requirements'],
    note: 'Technical scope reflects the experience described in the supplied professional profile.'
  },
  {
    number: '03', name: 'Legacy Application Modernization', type: 'Application modernization · Spring Boot / Angular / Oracle',
    summary: 'Modernization work around an existing Spring MVC and JSP application, moving towards an Angular frontend and Spring Boot backend while retaining the Oracle database.',
    work: ['Understanding existing application workflows', 'Analyzing authentication and session flows', 'Backend enhancements and frontend integration', 'Supporting investigation of application issues'],
    note: 'Contribution is described as involvement in modernization, not sole ownership of the overall migration.'
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const close = () => setMenuOpen(false)
  const links = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Experience', '#experience'], ['Contact', '#contact']]
  return (
    <div>
      <header className="site-header">
        <a className="brand" href="#home" onClick={close}><span className="brand-mark">MS</span><span>Mohamed Suhail</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {links.map(([label, href]) => <a key={label} href={href} onClick={close}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={close}>Let’s connect <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> BACKEND-FOCUSED SOFTWARE ENGINEER</div>
            <h1>Building reliable<br /><span>backend systems.</span></h1>
            <p className="hero-lead">I’m Mohamed Suhail, a software engineer with 4 years of experience developing and maintaining enterprise web applications.</p>
            <p className="hero-detail">My work focuses on backend development, REST APIs, database integration and understanding business requirements to deliver maintainable application solutions.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-secondary" href="#contact">Contact me</a>
            </div>
            <div className="hero-meta"><span>4 years experience</span><i /> <span>Backend engineering</span><i /> <span>Enterprise applications</span></div>
          </div>
          <div className="hero-panel">
            <div className="panel-top"><span>ENGINEERING FOCUS</span><span className="panel-icon"><Code2 size={18} /></span></div>
            <div className="code-window">
              <div className="window-dots"><b /><b /><b /></div>
              <div className="code-line muted">// What I work with</div>
              <div className="code-line"><span className="code-purple">const</span> engineer = {'{'}</div>
              <div className="code-line indent"><span className="code-blue">focus</span>: <span className="code-green">'Backend'</span>,</div>
              <div className="code-line indent"><span className="code-blue">java</span>: <span className="code-green">['Spring Boot']</span>,</div>
              <div className="code-line indent"><span className="code-blue">dotnet</span>: <span className="code-green">['ASP.NET Core']</span>,</div>
              <div className="code-line indent"><span className="code-blue">database</span>: <span className="code-green">'Oracle'</span>,</div>
              <div className="code-line indent"><span className="code-blue">approach</span>: <span className="code-green">'Understand. Design. Build.'</span></div>
              <div className="code-line">{'}'}</div>
            </div>
            <div className="panel-footer"><span><Layers3 size={16} /> APIs & application design</span><span><ShieldCheck size={16} /> Secure workflows</span></div>
          </div>
          <a className="scroll-cue" href="#about">SCROLL TO DISCOVER <span>↓</span></a>
        </section>

        <section className="section about-section" id="about">
          <div className="section-kicker">01 / ABOUT</div>
          <div className="section-grid">
            <h2>Engineering with<br />the <span>business in mind.</span></h2>
            <div className="about-copy">
              <p className="large-copy">I’m a backend-focused software engineer who enjoys understanding how an application works—not just writing the code that makes it run.</p>
              <p>I have worked on enterprise applications across procurement, reporting and transaction-related workflows. My responsibilities have included understanding business requirements, participating in backend design, developing APIs, working with Oracle databases, implementing business logic and investigating application issues.</p>
              <p>I value clear communication, maintainable implementation and understanding the reason behind a technical decision. I’m continuing to strengthen my knowledge of backend architecture, system design, scalability and performance.</p>
              <div className="about-callout"><BriefcaseBusiness size={19} /><span>Career direction: Senior Backend Developer → Tech Lead → Software Architect</span></div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-kicker">02 / TECHNICAL SKILLS</div>
          <div className="section-heading"><h2>Tools I use to<br /><span>solve problems.</span></h2><p>A practical overview of the technologies and engineering areas reflected in my professional experience.</p></div>
          <div className="skill-grid">
            {skills.map((group, i) => <article className="skill-card" key={group.title}><div className="skill-number">0{i + 1}</div><h3>{group.title}</h3><div className="chips">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}
          </div>
          {/* <p className="small-note">Skills are presented as a summary of discussed experience. Individual depth varies by technology and should be understood in the context of project contributions.</p> */}
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-kicker">03 / SELECTED PROJECT EXPERIENCE</div>
          <div className="section-heading"><h2>Work shaped by<br /><span>real requirements.</span></h2>
          {/* <p>Selected enterprise application experience, described at a high level without disclosing confidential information.</p></div> */}
          </div>
          <div className="project-list">
            {projects.map(p => <article className="project-card" key={p.number}>
              <div className="project-number">{p.number}</div>
              <div className="project-content"><div className="project-type">{p.type}</div><h3>{p.name}</h3><p>{p.summary}</p><div className="project-work-title">AREAS OF CONTRIBUTION</div><ul>{p.work.map(w => <li key={w}>{w}</li>)}</ul><p className="project-note">{p.note}</p></div>
              <div className="project-arrow"><ArrowUpRight size={21} /></div>
            </article>)}
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-kicker">04 / HOW I CONTRIBUTE</div>
          <div className="section-grid">
            <h2>From understanding<br />to <span>implementation.</span></h2>
            <div className="experience-list">
              {[
                ['01','Understand','Analyze business requirements and existing application workflows.'],
                ['02','Participate in design','Contribute to API structures, service responsibilities, data interactions and validation approaches.'],
                ['03','Develop','Implement backend APIs, business logic, database integration and security-related functionality.'],
                ['04','Investigate & improve','Debug application issues, address review feedback and deliver application enhancements.'],
                ['05','Collaborate','Coordinate with frontend developers, team members and stakeholders to clarify expected behaviour.'],
              ].map(([n,t,d]) => <div className="experience-item" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></div>)}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section contact-inner">
            <div className="section-kicker">05 / CONTACT</div>
            <h2>Have a project or<br />opportunity in mind?</h2>
            <p>I’m open to professional conversations about backend engineering, enterprise application development and meaningful technical challenges.</p>
            <div className="contact-links">
              {/* <a href="mailto:ADD_YOUR_EMAIL_HERE"><Mail size={18} /> Email <ArrowUpRight size={16} /></a> */}
              <a href="https://www.linkedin.com/in/mohamed-suhail-6a39001b5/" target="_blank" rel="noreferrer"><BriefcaseBusiness size={20} /> LinkedIn profile <ArrowUpRight size={16} /></a>
              {/* <a href="https://github.com/" target="_blank" rel="noreferrer"><Code2 size={20} /> GitHub profile <ArrowUpRight size={16} /></a> */}
            </div>
            {/* <div className="contact-placeholder">Before publishing: replace the placeholder contact links with your real profile URLs.</div> */}
          </div>
        </section>
      </main>
      <footer><a className="brand" href="#home"><span className="brand-mark">MS</span><span>Mohamed Suhail</span></a><a href="#home">Back to top ↑</a></footer>
    </div>
  )
}
export default App
