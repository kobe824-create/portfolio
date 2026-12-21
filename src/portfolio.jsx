import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  X,
} from 'lucide-react';

const featuredProjects = [
  {
    number: '01',
    organization: 'DDIN',
    title: 'Field visits that still work offline',
    name: 'TC Visit & Reporting System',
    need: 'Field teams need to plan visits, collect evidence and report back, even when a reliable connection is not available.',
    approach: 'The React PWA saves a TC’s assigned work and visit evidence in the browser, then syncs completed visits when the connection returns. Role and territory rules keep assignments, transfers and reviews in the right hands.',
    stack: ['React PWA', 'Node.js', 'Express', 'PostgreSQL', 'Docker'],
    flow: ['Plan a route', 'Record a visit', 'Review the report'],
    source: 'https://github.com/kobe824-create/DDIN-TC-VISIT-AND-REPORTING-SYSTEM',
  },
  {
    number: '02',
    organization: 'DDIN',
    title: 'A clearer month-end review',
    name: 'Finance Reconciliation System',
    need: 'Finance teams need to bring bank and ledger records together, understand exceptions and keep a reliable history for each period.',
    approach: 'The review flow accepts CSV, Excel and text-based PDF files, normalizes transactions and offers conservative matches. Unmatched rows stay visible for follow-up, and approval, audit history and reports sit in the same workspace.',
    stack: ['Next.js', 'TypeScript', 'Neon PostgreSQL', 'Reconciliation controls'],
    flow: ['Import statements', 'Review matches', 'Approve the period'],
    source: 'https://github.com/kobe824-create/Finance-Reconciliation-System',
  },
  {
    number: '03',
    organization: 'Wellness Home Care',
    title: 'Care work needs a dependable handoff',
    name: 'Home Care Booking & Operations',
    need: 'A household request has to move through review, scheduling and service delivery before it becomes a confirmed visit.',
    approach: 'The system connects client requests to staff coordination, provider assignments, attendance review, invoices and payroll records. Availability is confirmed by the operations team instead of being assumed at booking time.',
    stack: ['React', 'Express', 'PostgreSQL', 'Prisma', 'Docker'],
    flow: ['Review a request', 'Assign a provider', 'Record the service'],
    source: 'https://github.com/kobe824-create/home-well-being',
  },
];

const otherProjects = [
  {
    number: '04',
    organization: 'DDIN',
    name: 'Public site & agent registration',
    need: 'A public website should lead interested agents into the organization’s existing registration process.',
    approach: 'Built a registration path around the DDIN KoboToolbox form. The form questions and submissions pass through a server-side service, keeping integration credentials out of the browser.',
    stack: ['React', 'Express', 'KoboToolbox API'],
  },
  {
    number: '05',
    organization: 'Financial services',
    name: 'Corporate Payment System',
    need: 'Salary payments, airtime, utilities, taxes and wallet operations were spread across separate financial workflows.',
    approach: 'Contributed to payment modules and core APIs, with a PostgreSQL and Prisma data model, role-based access, transaction logging and Redis-backed session controls.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Prisma', 'Redis'],
  },
  {
    number: '06',
    organization: 'Moola API',
    name: 'Banking & payment service integration',
    need: 'Financial actions need a predictable interface, and a timed-out bank request cannot safely be treated as a failed transaction.',
    approach: 'Worked through the GT Bank UAT integration for account inquiry, deposits, withdrawals and bill payments. Writes use idempotency keys, transaction lookup and a reconciliation-required path when a downstream confirmation needs follow-up.',
    stack: ['Node.js', 'Express', 'Axios', 'Redis', 'JWT'],
  },
  {
    number: '07',
    organization: 'Education',
    name: 'Academic Operations',
    need: 'Paper marksheets and files shared informally are hard to keep together and find again.',
    approach: 'A school records workspace for students, classes, teachers, academic documents and marksheets, with role-based access, an activity history and CSV exports.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
  {
    number: '08',
    organization: 'Education',
    name: 'School Stock Management',
    need: 'Teachers need to request materials while administrators keep stock and approval decisions in sync.',
    approach: 'Built inventory records and request workflows that make stock changes, approvals and reporting easier to follow across school roles.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Prisma'],
    source: 'https://github.com/kobe824-create/stock_managementWithReact',
  },
  {
    number: '09',
    organization: 'Community finance',
    name: 'FDF Aside · savings groups',
    need: 'Ikibina groups need a shared view of contributions, meetings and member activity instead of scattered paper records.',
    approach: 'A digital secretary for contribution tracking, meeting attendance, member management and group penalties.',
    stack: ['React', 'Node.js', 'MongoDB', 'JWT'],
    source: 'https://github.com/kobe824-create/fdf_aside',
  },
  {
    number: '10',
    organization: 'Payments',
    name: 'Payment Verification System',
    need: 'A payment should not be finalized until its confirmation has passed the required checks.',
    approach: 'Implemented a multi-step confirmation flow with time-limited codes, validation, timeout handling and transaction-safe finalization.',
    stack: ['Node.js', 'Express', 'MySQL'],
  },
];

const skillGroups = [
  {
    label: 'Frontend',
    items: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'HTML & CSS', 'Tailwind CSS'],
  },
  {
    label: 'Backend & data',
    items: ['Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'MongoDB', 'Prisma', 'Redis'],
  },
  {
    label: 'Tools & practice',
    items: ['Git & GitHub', 'Docker', 'Linux', 'Postman', 'JWT', 'RBAC', 'Audit logging'],
  },
];

const navLinks = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

function Tags({ items }) {
  return (
    <ul className="tag-list" aria-label="Technologies">
      {items.map((item) => <li className="tag" key={item}>{item}</li>)}
    </ul>
  );
}

function ProjectCard({ project, featured = false }) {
  return (
    <article className={'project-card' + (featured ? ' project-card-featured' : '')}>
      <div className="project-card-head">
        <div>
          <p className="eyebrow project-org">{project.organization} <span>·</span> {project.number}</p>
          {featured && <p className="project-kicker">{project.title}</p>}
          <h3>{project.name}</h3>
        </div>
        {project.source && (
          <a className="source-link" href={project.source} target="_blank" rel="noreferrer" aria-label={'View ' + project.name + ' on GitHub'}>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        )}
      </div>

      {featured && (
        <div className="workflow-strip" aria-label="Workflow">
          {project.flow.map((step, index) => (
            <span className="workflow-step" key={step}>
              <span className="workflow-index">0{index + 1}</span>
              {step}
            </span>
          ))}
        </div>
      )}

      <div className="project-story">
        <div>
          <p className="story-label">The situation</p>
          <p>{project.need}</p>
        </div>
        <div>
          <p className="story-label">{featured ? 'What I built' : 'My approach'}</p>
          <p>{project.approach}</p>
        </div>
      </div>

      <Tags items={project.stack} />
    </article>
  );
}

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Iradukunda Happy, home">
            IH<span>.</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          <nav id="site-navigation" className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Main navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>
            ))}
            <a className="nav-resume" href="/Iradukunda-Happy-CV.pdf" download onClick={closeMenu}>Résumé <ArrowDown size={15} /></a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="top">
          <div className="hero-copy">
            <p className="eyebrow"><span className="availability-dot" /> Software developer <span className="eyebrow-separator">/</span> Kigali, Rwanda</p>
            <h1>I build software<br />for <em>real work.</em></h1>
            <p className="hero-intro">
              I’m Iradukunda Happy, a full-stack developer who likes turning messy, everyday workflows into tools people can rely on.
            </p>
            <p className="hero-detail">
              Lately that has meant field visits, financial reconciliation and home-care operations — work where permissions, history and the next handoff matter.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">See selected work <ArrowRight size={17} /></a>
              <a className="button button-secondary" href="/Iradukunda-Happy-CV.pdf" download>Download résumé <ArrowDown size={16} /></a>
            </div>
            <div className="hero-links" aria-label="Profile links">
              <a href="https://github.com/kobe824-create" target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
              <a href="https://www.linkedin.com/in/iradukunda-happy-7873a1277/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
              <a href="mailto:iradukunda1happy1@gmail.com"><Mail size={16} /> Email</a>
            </div>
          </div>

          <div className="hero-portrait-wrap">
            <div className="portrait-frame">
              <img src="/My_image.jpeg" alt="Iradukunda Happy" className="hero-portrait" />
            </div>
            <div className="portrait-note">
              <span className="note-mark">↳</span>
              <span>Thoughtful software,<br />built one workflow at a time.</span>
            </div>
            <div className="portrait-stamp" aria-hidden="true">IH / RW</div>
          </div>

          <a href="#work" className="scroll-cue"><span>Scroll to explore</span><ArrowDown size={15} /></a>
        </section>

        <section className="intro-band" aria-label="Areas of focus">
          <div className="section-wrap intro-band-inner">
            <p>My work tends to sit where a person, a record and a decision meet.</p>
            <div className="focus-list">
              <span>Field operations</span><span>Finance</span><span>Care services</span><span>Education</span>
            </div>
          </div>
        </section>

        <section className="work-section section-wrap section-pad" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected work <span className="section-number">01 — 03</span></p>
              <h2>Projects shaped around<br /><em>how people actually work.</em></h2>
            </div>
            <p className="section-aside">A few of the situations I’ve worked through, and the decisions behind the software.</p>
          </div>

          <div className="featured-projects">
            {featuredProjects.map((project) => <ProjectCard key={project.number} project={project} featured />)}
          </div>

          <div className="other-work-heading">
            <div>
              <p className="eyebrow">More projects <span className="section-number">04 — 10</span></p>
              <h2>Other things I’ve built</h2>
            </div>
            <a className="text-link" href="https://github.com/kobe824-create" target="_blank" rel="noreferrer">
              Browse GitHub <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="other-projects">
            {otherProjects.map((project) => <ProjectCard key={project.number} project={project} />)}
          </div>
        </section>

        <section className="experience-section">
          <div className="section-wrap section-pad" id="experience">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Experience <span className="section-number">01</span></p>
                <h2>From intern to<br /><em>software developer.</em></h2>
              </div>
              <p className="section-aside">I value the small, steady parts of shipping: asking a clear question, testing the edge case and leaving a useful note for whoever picks it up next.</p>
            </div>

            <article className="experience-card">
              <div className="experience-date">
                <BriefcaseBusiness size={17} />
                <span>2025 — Present</span>
              </div>
              <div className="experience-main">
                <p className="eyebrow">DDIN Company · Kigali</p>
                <h3>Software Developer</h3>
                <p className="experience-summary">After completing my internship at DDIN (17 Mar — 17 Apr 2025), I was hired as a Software Developer and continue working with the team.</p>
                <p className="experience-summary">I contribute across frontend, backend and database work on active business applications.</p>
                <ul className="experience-points">
                  <li>Integrate third-party REST APIs, including payment and external service providers, with attention to validation and error handling.</li>
                  <li>Debug existing applications and write unit and integration tests to support stable changes.</li>
                  <li>Work with PostgreSQL and MongoDB, and use Git and GitHub in a collaborative development workflow.</li>
                </ul>
              </div>
            </article>
          </div>
        </section>

        <section className="about-section section-wrap section-pad" id="about">
          <div className="about-intro">
            <p className="eyebrow">A little about me <span className="section-number">02</span></p>
            <h2>Keep the record.<br />Make the next step <em>clear.</em></h2>
            <p className="about-copy">
              I’m based in Kigali and work across the stack. I’m especially interested in products that help teams keep track of what happened, what still needs attention and who should act next.
            </p>
            <p className="about-copy">
              Alongside product work, I’m studying cybersecurity through hands-on labs, with a focus on Linux, web application risks and secure coding.
            </p>
            <div className="about-location"><MapPin size={16} /> Kigali, Rwanda <span>·</span> Open to opportunities</div>
          </div>

          <div className="skills-panel">
            <p className="eyebrow">Tools I reach for</p>
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.label}>
                <h3>{group.label}</h3>
                <Tags items={group.items} />
              </div>
            ))}
            <p className="skills-note">Also exploring Python, Solidity, React Native, Flutter and practical web security.</p>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div>
              <p className="eyebrow">Get in touch <span className="section-number">03</span></p>
              <h2>Have a workflow<br />worth improving?</h2>
              <p className="contact-copy">I’d be glad to hear what your team is working on.</p>
            </div>
            <div className="contact-card">
              <a className="contact-email" href="mailto:iradukunda1happy1@gmail.com">
                iradukunda1happy1@gmail.com <ArrowUpRight size={19} />
              </a>
              <a className="contact-line" href="tel:+250799607599">+250 799 607 599</a>
              <div className="contact-socials">
                <a href="https://github.com/kobe824-create" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
                <a href="https://www.linkedin.com/in/iradukunda-happy-7873a1277/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
                <a href="/Iradukunda-Happy-CV.pdf" download>Résumé <ArrowDown size={14} /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <a className="wordmark" href="#top">IH<span>.</span></a>
          <p>Portfolio of Iradukunda Happy · Kigali, Rwanda</p>
          <a href="#top" className="back-to-top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default Portfolio;
