import { useState } from 'react';
import './App.css';
import portrait from './assets/shashikant-portrait.jpg';
import GithubPage from './GithubPage';

const EMAIL = 'nshashikant919@gmail.com';
const PHONE = '+91-9356716443';
const GITHUB = 'https://github.com/Shashi2682';
const LINKEDIN = 'https://www.linkedin.com/in/shashikant-nalawade';
// ShashikantNalawadeJavaDeveloperResume.pdf in the shared Google Drive folder.
const RESUME_ID = '1pdFcbAAN6uDNG_o_76n7q2dRuz55NNks';
const RESUME_VIEW = `https://drive.google.com/file/d/${RESUME_ID}/view`;
const RESUME_DOWNLOAD = `https://drive.google.com/uc?export=download&id=${RESUME_ID}`;
const WHATSAPP = 'https://wa.me/919356716443?text=Hi%20Shashikant%2C%20I%20found%20your%20portfolio.';

const proof = [
  { value: '97%', label: 'faster API in production' },
  { value: '80%+', label: 'unit test coverage' },
  { value: '100%', label: 'protected endpoints secured' },
  { value: '20+', label: 'sprints shipped on time' },
];

const stack = [
  'Java 21', 'Spring Boot', 'Spring Security', 'Microservices', 'Spring Data JPA', 'Hibernate',
  'PostgreSQL', 'AWS S3', 'AWS Lambda', 'Terraform', 'Docker', 'Kubernetes', 'JUnit', 'Mockito', 'React',
];

const reasons = [
  {
    num: '01',
    title: 'Proven in production',
    text: 'I spent a year at S&P Global building Spring Boot APIs and microservices for a live Global Trade Application, used by real people on real data.',
  },
  {
    num: '02',
    title: 'Results with numbers',
    text: 'I cut an API from 5 minutes to 8 seconds, secured every protected endpoint with OAuth2 and RBAC, and exposed zero credentials to clients.',
  },
  {
    num: '03',
    title: 'Tested before it ships',
    text: 'My code has 80%+ JUnit and Mockito coverage, follows SOLID and Clean Architecture, and goes through code review before it merges.',
  },
  {
    num: '04',
    title: 'From the backend to the browser',
    text: 'Spring Boot, PostgreSQL, AWS and Terraform, plus React when it’s needed. I designed, built and launched dharvexa.com on my own.',
  },
];

const askAnswers = [
  {
    q: 'What do you build?',
    a: 'Java backends: Spring Boot REST APIs and microservices with Spring Data JPA, Hibernate and Spring Security, running on PostgreSQL and AWS, with infrastructure written in Terraform. I build React frontends too when a product needs one.',
  },
  {
    q: 'Where have you worked?',
    a: 'S&P Global Technology Resources in Hyderabad, as a Software Technical Apprentice (Java Backend Developer) from June 2025 to June 2026, on the Global Trade Application.',
  },
  {
    q: 'What’s your best result?',
    a: 'I built Spring Boot APIs that read state machine metadata from S3 with the AWS SDK for Java and saved the results to PostgreSQL. Response time dropped from 5 minutes to 8–40 seconds, up to 97% faster.',
  },
  {
    q: 'Can you relocate?',
    a: 'Yes. I can relocate anywhere in India, or work remotely. I’m looking for Java Backend or Java Full Stack Developer roles and can start soon.',
  },
];

const work = [
  {
    tag: 'Enterprise · Global Trade',
    client: 'S&P Global: Global Trade Application',
    outcome: 'A production API that went from 5 minutes to 8 seconds.',
    detail: 'Java · Spring Boot · AWS S3 & Lambda · AWS SDK for Java · PostgreSQL · Terraform · OAuth2 + RBAC',
    link: null,
    tone: 'emerald',
    big: '97%',
  },
  {
    tag: 'E-commerce · Agriculture',
    client: 'Dharvexa Global Trade',
    outcome: 'A live export storefront that sends every enquiry to Sheets and WhatsApp, with no server to pay for.',
    detail: 'React · React Router · Vite · CSS3 · Google Sheets webhook · WhatsApp',
    link: 'https://dharvexa.com',
    tone: 'gold',
    big: 'Live',
  },
  {
    tag: 'Education · Backend',
    client: 'Exam & Question Paper System',
    outcome: '8+ REST endpoints that return the correct HTTP status for every error.',
    detail: 'Java 21 · Spring Boot · Spring Data JPA · Hibernate · PostgreSQL · DTOs',
    link: 'https://github.com/Shashi2682/SpringBootPractice',
    tone: 'slate',
    big: '8+',
  },
  {
    tag: 'Productivity · AI',
    client: 'AI Habit Tracker',
    outcome: 'Streaks, dashboards and AI suggestions behind secure JWT auth.',
    detail: 'React · Spring Boot · PostgreSQL · JWT · BCrypt',
    link: GITHUB,
    tone: 'emerald',
    big: 'AI',
  },
  {
    tag: 'Careers · AI',
    client: 'AI Resume Analyzer',
    outcome: 'Scores resumes for ATS fit and returns specific feedback.',
    detail: 'React · Spring Boot · PostgreSQL · AI processing pipeline',
    link: GITHUB,
    tone: 'gold',
    big: 'ATS',
  },
  {
    tag: 'Automotive · Web',
    client: 'Mechichs',
    outcome: 'Connects customers with mechanics, garages and vehicle rentals.',
    detail: 'HTML5 · CSS3 · JavaScript · Responsive booking flows',
    link: GITHUB,
    tone: 'slate',
    big: 'Web',
  },
];

const help = [
  {
    pain: '“Our API is slow and nobody knows why.”',
    answer: 'I find the bottleneck and redesign the data path. At S&P Global that took a 5-minute API down to 8 seconds.',
    link: '#work',
    label: 'See the result',
  },
  {
    pain: '“We can’t ship this until it’s secure.”',
    answer: 'Spring Security with OAuth2, IdP integration, RBAC and token refresh flows. Pre-signed S3 URLs keep credentials away from clients.',
    link: '#experience',
    label: 'How I secure APIs',
  },
  {
    pain: '“Our cloud setup was clicked together by hand.”',
    answer: 'I write Terraform for S3, IAM, Lambda, encryption and lifecycle rules, so every environment is repeatable, versioned and compliant.',
    link: '#skills',
    label: 'Cloud & DevOps toolkit',
  },
  {
    pain: '“The backend is one tangled service.”',
    answer: 'I split it into microservices with clear contracts and layered Controller–Service–Repository code that follows SOLID and Clean Architecture.',
    link: '#experience',
    label: 'Architecture work',
  },
  {
    pain: '“Every release breaks something.”',
    answer: 'JUnit and Mockito on API and service layers to 80%+ coverage, Bean Validation, and consistent error responses.',
    link: '#experience',
    label: 'Quality practices',
  },
  {
    pain: '“We need a site that actually brings in leads.”',
    answer: 'Responsive React frontends with reusable components and real enquiry flows, like the live site at dharvexa.com.',
    link: '#work',
    label: 'See Dharvexa',
  },
];

const experiencePoints = [
  { metric: '97% faster', text: 'Built Spring Boot REST APIs that read state machine metadata from AWS S3 (AWS SDK for Java) and store results in PostgreSQL. Response time dropped from 5 min to 8–40 s.' },
  { metric: '0 creds exposed', text: 'Enabled secure upload and download of large trade documents with time-limited S3 pre-signed URLs.' },
  { metric: '100% secured', text: 'Integrated OAuth2 with an Identity Provider and added RBAC with access and refresh tokens in Spring Security.' },
  { metric: '80%+ coverage', text: 'Wrote JUnit and Mockito tests for Spring Boot REST endpoints and service classes.' },
  { metric: '3+ APIs', text: 'Delivered CRUD endpoints with Bean Validation, exception handling and passing database consistency checks.' },
  { metric: '2 databases', text: 'Configured dual PostgreSQL data sources with separate read and write permissions.' },
  { metric: 'Automated', text: 'Replaced hand-run backend jobs with scheduled AWS Lambda functions that call Spring Boot endpoints.' },
  { metric: '100% compliant', text: 'Wrote Terraform for S3 with IAM roles, bucket policies, encryption, lifecycle rules and security tags.' },
  { metric: 'Repeatable', text: 'Provisioned Lambda functions with Terraform, replacing manual console setup.' },
  { metric: '20+ sprints', text: 'Shipped features on time with Product, QA and DevOps in Agile/Scrum using Azure Boards.' },
];

const feed = [
  { cat: 'Languages', title: 'Java (8+, 21) · SQL · JavaScript (ES6) · HTML5 · CSS3' },
  { cat: 'Core Java', title: 'OOP · Collections · Exception Handling · Streams API · Lambdas' },
  { cat: 'Backend', title: 'Spring Boot · Spring MVC · Spring Data JPA · Hibernate · Spring Security · OAuth2 · REST · Microservices' },
  { cat: 'Frontend', title: 'React · React Router · JavaScript · Responsive Web Design' },
  { cat: 'Databases', title: 'PostgreSQL · MySQL · JPA / ORM · Database Design' },
  { cat: 'Cloud & DevOps', title: 'AWS (S3, Lambda, IAM, SDK for Java) · Terraform · Docker · Kubernetes · CI/CD · Azure DevOps' },
  { cat: 'Testing & Tools', title: 'JUnit · Mockito · Maven · Git · Postman · Swagger / OpenAPI · GitHub Copilot · Claude Code' },
  { cat: 'Practices', title: 'Agile / Scrum · SOLID · Clean Architecture · Code Review · RBAC · Secure Coding' },
];

const education = [
  { title: 'B.Tech, Computer Science & Engineering', meta: 'Lovely Professional University, Punjab', period: '2021 — 2025', result: 'CGPA 7.8' },
  { title: 'Class XII (Intermediate)', meta: 'Rashtriya Ucha Madhyamik Vidyalaya, Aurangabad', period: '2021', result: '84.50%' },
  { title: 'Class X (Matriculation)', meta: 'Gautam Public School, Kopargaon', period: '2019', result: '84.20%' },
];

function Arrow() {
  return <span className="arrow" aria-hidden="true">→</span>;
}

function AskBox({ id }) {
  const [active, setActive] = useState(null);
  return (
    <div className="ask glass" id={id}>
      <div className="ask-head">
        <span className="ask-dot" aria-hidden="true" />
        <span className="ask-label">Ask me anything</span>
      </div>
      <div className="ask-chips">
        {askAnswers.map((item, i) => (
          <button
            key={item.q}
            type="button"
            aria-pressed={active === i}
            className={`chip ${active === i ? 'is-active' : ''}`}
            onClick={() => setActive(active === i ? null : i)}
          >
            {item.q}
          </button>
        ))}
      </div>
      <div className="ask-answer" aria-live="polite">
        {active !== null ? <p key={active}>{askAnswers[active].a}</p> : <p className="muted">Pick a question for a quick answer.</p>}
      </div>
    </div>
  );
}

function SectionHead({ label, title, intro }) {
  return (
    <header className="section-head">
      <p className="label">{label}</p>
      <h2>{title}</h2>
      {intro && <p className="intro">{intro}</p>}
    </header>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const visibleWork = showAll ? work : work.slice(0, 3);
  const closeMenu = () => setMenuOpen(false);
  const isGithub = window.location.pathname.replace(/\/+$/, '') === '/github';
  const base = isGithub ? '/' : '';

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="page-glow" aria-hidden="true" />

      <header className="nav">
        <a className="logo" href={`${base}#top`} onClick={closeMenu}>
          <span className="logo-mark">SN</span>
          <span>Shashikant<span className="dot">.</span></span>
        </a>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        <nav id="nav-links" className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main">
          <a href={`${base}#why`} onClick={closeMenu}>Why Me</a>
          <a href={`${base}#work`} onClick={closeMenu}>Work</a>
          <a href={`${base}#experience`} onClick={closeMenu}>Experience</a>
          <a href={`${base}#skills`} onClick={closeMenu}>Skills</a>
          <a href="/github" className={isGithub ? 'is-current' : undefined} aria-current={isGithub ? 'page' : undefined} onClick={closeMenu}>GitHub</a>
          <a href={LINKEDIN} className="nav-ext" target="_blank" rel="noreferrer" aria-label="LinkedIn profile (opens in a new tab)" onClick={closeMenu}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" /></svg>
            <span>LinkedIn</span>
          </a>
          <a href={`${base}#contact`} className="nav-cta" onClick={closeMenu}>Hire Me</a>
        </nav>
      </header>

      {isGithub ? <GithubPage /> : (
      <main id="main">
        {/* Hero */}
        <div className="hero-wrap" id="top">
          <div className="blob blob-1" aria-hidden="true" />
          <div className="blob blob-2" aria-hidden="true" />
          <div className="blob blob-3" aria-hidden="true" />
          <div className="grid-lines" aria-hidden="true" />

          <section className="hero">
            <div className="hero-copy">
              <span className="status glass">
                <i aria-hidden="true" /> Available now · Relocate anywhere in India or remote
              </span>
              <p className="hero-role">Java Backend Developer · ex-S&amp;P Global</p>
              <h1>
                I took a <span className="strike">5-minute</span> API down to{' '}
                <span className="grad">8&nbsp;seconds.</span>
              </h1>
              <p className="lede">
                I’m <strong>Shashikant Kiran Nalawade</strong>. I build Spring Boot APIs and microservices on AWS that are
                <em> fast</em>, <em>secure</em> and <em>tested</em>, and I’m ready to do the same for your team.
              </p>
              <div className="hero-ctas">
                <a className="btn btn-primary" href={RESUME_VIEW} target="_blank" rel="noreferrer">View my resume <Arrow /></a>
                <a className="btn btn-glass" href={`mailto:${EMAIL}?subject=Interview%20opportunity`}>Let’s talk</a>
                <a className="link" href={RESUME_DOWNLOAD} target="_blank" rel="noreferrer">Download resume ↓</a>
              </div>

              <ul className="proof">
                {proof.map((p) => (
                  <li className="glass proof-item" key={p.label}>
                    <strong>{p.value}</strong>
                    <span>{p.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hero-visual">
              <div className="portrait-ring" aria-hidden="true" />
              <figure className="portrait">
                <img src={portrait} alt="Shashikant Kiran Nalawade in a black suit" />
              </figure>

              <div className="float float-stat glass">
                <span className="float-kicker">API response time</span>
                <strong>5 min <span className="grad">→ 8 s</span></strong>
                <span className="float-sub">Global Trade App · S&amp;P Global</span>
              </div>

              <div className="float float-code glass" aria-hidden="true">
                <div className="code-dots"><i /><i /><i /><span>DocumentController.java</span></div>
                <pre>
                  <span className="an">@GetMapping</span>(<span className="st">"/{'{'}id{'}'}/upload-url"</span>){'\n'}
                  <span className="kw">public</span> URL <span className="fn">uploadUrl</span>(String id) {'{'}{'\n'}
                  {'  '}<span className="kw">return</span> s3.<span className="fn">presign</span>(id, <span className="nu">15</span>);{'\n'}
                  {'}'}
                </pre>
              </div>

              <div className="float float-badge glass">
                <span className="badge-icon" aria-hidden="true">✓</span>
                <span><strong>1 year</strong> at S&amp;P Global</span>
              </div>
            </div>
          </section>

          <div className="marquee" aria-label="Tech stack">
            <div className="marquee-track">
              {[...stack, ...stack].map((s, i) => (
                <span key={`${s}-${i}`} aria-hidden={i >= stack.length}>{s}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Why hire me */}
        <section className="section" id="why">
          <SectionHead
            label="Why hire me"
            title={<>Why I’m worth <span className="serif">the interview.</span></>}
            intro="I'm a junior on paper, but I've done production work: shipped, measured and reviewed."
          />
          <div className="why-grid">
            {reasons.map((r) => (
              <article className="why-card glass" key={r.num}>
                <span className="why-num">{r.num}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </article>
            ))}
          </div>
          <AskBox id="ask" />
        </section>

        {/* Featured work */}
        <section className="section" id="work">
          <SectionHead
            label="Featured work"
            title={<>Proof, <span className="serif">not promises.</span></>}
            intro="Enterprise APIs, a live production storefront and Spring Boot builds. Each one has a result you can check."
          />

          <div className="work-grid">
            {visibleWork.map((item, i) => (
              <article className={`work-card glass tone-${item.tone}`} key={item.client}>
                <div className="work-media">
                  <span className="work-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="work-big" aria-hidden="true">{item.big}</span>
                </div>
                <div className="work-body">
                  <span className="work-tag">{item.tag}</span>
                  {item.link ? (
                    <a className="work-client" href={item.link} target="_blank" rel="noreferrer">{item.client} ↗</a>
                  ) : (
                    <span className="work-client">{item.client}</span>
                  )}
                  <h3>{item.outcome}</h3>
                  <p>{item.detail}</p>
                </div>
              </article>
            ))}
          </div>

          <button className="link link-btn" type="button" onClick={() => setShowAll(!showAll)}>
            {showAll ? 'Show less' : 'See more work'} <Arrow />
          </button>
        </section>

        {/* How I help */}
        <section className="section" id="help">
          <SectionHead
            label="How I help"
            title={<>Sound familiar? <span className="serif">I’ve fixed it before.</span></>}
          />
          <div className="help-grid">
            {help.map((item) => (
              <article className="help-card" key={item.pain}>
                <blockquote>{item.pain}</blockquote>
                <p>{item.answer}</p>
                <a className="link" href={item.link}>{item.label} <Arrow /></a>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="section" id="experience">
          <SectionHead
            label="Experience · June 2025 – June 2026"
            title={<>Java Backend Developer, <span className="serif">S&amp;P Global.</span></>}
            intro="Software Technical Apprentice · Hyderabad · Global Trade Application · Java, Spring Boot, PostgreSQL, AWS, Terraform, Azure DevOps"
          />
          <ol className="exp-list">
            {experiencePoints.map((p) => (
              <li key={p.text}>
                <span className="exp-metric">{p.metric}</span>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Skills */}
        <section className="section" id="skills">
          <SectionHead
            label="Technical skills"
            title={<>The <span className="serif">toolkit.</span></>}
            intro="What I use every day, plus where I learned it."
          />
          <div className="feed">
            {feed.map((f) => (
              <article className="feed-card glass" key={f.cat}>
                <span className="feed-cat">{f.cat}</span>
                <h3>{f.title}</h3>
              </article>
            ))}
            {education.map((e) => (
              <article className="feed-card glass feed-edu" key={e.title}>
                <span className="feed-cat">Education · {e.period}</span>
                <h3>{e.title}</h3>
                <p>{e.meta} · <strong>{e.result}</strong></p>
              </article>
            ))}
          </div>
        </section>

        {/* Closing CTA */}
        <section className="cta" id="contact">
          <div className="blob blob-cta-1" aria-hidden="true" />
          <div className="blob blob-cta-2" aria-hidden="true" />
          <div className="cta-inner glass">
            <img className="cta-avatar" src={portrait} alt="" />
            <h2>Your next backend hire is <span className="grad">one message away.</span></h2>
            <p>I’m looking for Java Backend and Java Full Stack Developer roles, anywhere in India or remote. I usually reply within a day.</p>
            <div className="cta-actions">
              <a className="btn btn-primary" href={`mailto:${EMAIL}?subject=Interview%20opportunity`}>Email me <Arrow /></a>
              <a className="btn btn-glass" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="btn btn-glass" href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a>
            </div>
          </div>
        </section>
      </main>
      )}

      <footer className="footer">
        <div className="footer-top">
          <div>
            <a className="logo" href={`${base}#top`}>
              <span className="logo-mark">SN</span>
              <span>Shashikant<span className="dot">.</span></span>
            </a>
            <p className="footer-role">Java Backend Developer · Java Full Stack Developer</p>
            <p className="footer-contact">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a><br />
              <a href={`tel:${PHONE.replace(/-/g, '')}`}>{PHONE}</a><br />
              Hyderabad, India
            </p>
          </div>
          <nav className="footer-links" aria-label="Explore">
            <p className="label">Explore</p>
            <a href={`${base}#why`}>Why Me</a>
            <a href={`${base}#work`}>Work</a>
            <a href={`${base}#help`}>How I Help</a>
            <a href={`${base}#experience`}>Experience</a>
            <a href={`${base}#skills`}>Skills</a>
            <a href="/github">GitHub Dashboard</a>
            <a href={RESUME_VIEW} target="_blank" rel="noreferrer">Resume</a>
          </nav>
          <AskBox id="ask-footer" />
        </div>
        <div className="footer-bottom">
          <span>© 2026 Shashikant Kiran Nalawade</span>
          <span className="socials">
            <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a>
            <a href={`mailto:${EMAIL}`}>Email</a>
          </span>
        </div>
      </footer>
    </>
  );
}

export default App;
