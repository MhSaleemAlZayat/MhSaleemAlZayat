import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import ReactMarkdown from 'react-markdown';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BriefcaseBusiness, Check, Code2, ExternalLink, Github, Mail, MapPin, Menu, Moon, Sun, Monitor, X } from 'lucide-react';
import './styles.css';

const projectFiles = import.meta.glob('../content/projects/*.md', { eager: true, query: '?raw', import: 'default' });
const projects = [
  { slug: 'api-documentation-platform', number: '01', category: 'Developer experience · GACA', title: 'API documentation & version management', summary: 'A shared home for API contracts, endpoint collections, and controlled version releases across internal and external teams.', color: 'lilac', tags: ['.NET 10', 'CQRS', 'SQL Server'], metric: 'One source of truth for API contracts' },
  { slug: 'gaca-violations-management-system', number: '02', category: 'Government · GACA', title: 'Violations management, rebuilt', summary: 'A policy-heavy aviation workflow moved out of a legacy Web Forms application and into a modular, explicit process.', color: 'orange', tags: ['Clean Architecture', 'Elsa Workflow', 'CQRS'], metric: '14-step review and decision workflow' },
  { slug: 'moss-citizen-registration-platform', number: '03', category: 'Public services · MOSS', title: 'Citizen registration & supervised verification', summary: 'A remote-first service that routes citizen submissions to the right directorate and makes every review accountable.', color: 'mint', tags: ['DDD', '.NET 6', 'Case workflow'], metric: 'Remote submissions, coordinated nationwide' },
  { slug: 'real-time-market-data-platform', number: '04', category: 'Financial technology · Beltone', title: 'Real-time market data at scale', summary: 'A tightly coupled market feed transformed into a decoupled event platform for low-latency distribution.', color: 'blue', tags: ['Redis Streams', 'SignalR', 'Event-driven'], metric: '10,000+ messages per second' },
];
const experiences = [
  ['2022 — 2026', 'Connect PS', 'Senior Software Engineer', 'Enterprise and government modernization for the Ministry of Social Solidarity and GACA.'],
  ['2025 — 2026', 'Beltone Holding · via DBA Agency', 'Senior Software Engineer · Part-time contract', 'Re-architected a real-time market-data processing platform.'],
  ['2018 — 2022', 'New Innovation Technologies', 'Senior .NET Developer', 'Modernized an enterprise platform into Azure-hosted .NET microservices.'],
  ['2017 — 2018', 'Microdata-SW', 'Senior .NET Developer', 'Built and optimized hospital management modules and reporting.'],
  ['2013 — 2017', 'Z Soft', 'Co-Founder & Senior .NET Developer', 'Owned delivery of financial and point-of-sale management systems.'],
  ['2011 — 2012', 'I Art', 'Software Engineer', 'Developed clinic and medical-union management systems.'],
  ['2006 — 2009', 'Pioneers Soft', '.NET Developer', 'Built accounting, inventory, exchange-trading, and PDA systems.'],
];
const skillGroups = [
  ['Architecture & systems', 'Clean Architecture', 'Domain-Driven Design', 'Microservices', 'Event-driven systems', 'CQRS', 'HLD & UML'],
  ['Backend & .NET', 'C# · .NET 8 · .NET 6', 'ASP.NET Core', 'WCF · Windows Services', 'Entity Framework Core', 'Elsa Workflow', 'SignalR'],
  ['Data & cloud', 'SQL Server · PostgreSQL · Oracle', 'Redis · Redis Streams', 'Azure · AWS', 'Docker · Kubernetes', 'Query optimization'],
  ['Security & delivery', 'OAuth2 · OpenID Connect · JWT', 'G2G integrations', 'Security remediation', 'Technical leadership', 'Mentorship · code reviews'],
];

function ThemeControl({ mode, setMode }) {
  const options = [['system', 'System', Monitor], ['light', 'Light', Sun], ['dark', 'Dark', Moon]];
  return <div className="theme-control" role="group" aria-label="Color theme">{options.map(([value, label, Icon]) => <button key={value} className={mode === value ? 'theme-button active' : 'theme-button'} onClick={() => setMode(value)} aria-label={`${label} theme`} aria-pressed={mode === value} title={`${label} theme`}><Icon size={15} /></button>)}</div>;
}

function Header({ mode, setMode }) {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><a className="brand" href="#top" aria-label="Mouhamed Al-Zayat home"><span className="brand-mark">Mh<span>.</span></span><span className="brand-name">Mouhamed Saleem Al-Zayat<small>Software engineer & architect</small></span></a><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button><nav className={open ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">{[['Work', '#work'], ['About', '#about'], ['Writing', '#writing'], ['Contact', '#contact']].map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}<ThemeControl mode={mode} setMode={setMode} /></nav></header>;
}

function ProjectCard({ project, onOpen }) {
  return <button className={`project-card ${project.color}`} onClick={() => onOpen(project)} aria-label={`Read case study: ${project.title}`}><div className="card-topline"><span>{project.number} / CASE STUDY</span><ArrowUpRight size={19} /></div><div className="project-art" aria-hidden="true"><div className="art-window"><i /><i /><i /><span>{project.number === '04' ? 'STREAM → EVENT → LIVE' : project.number === '03' ? 'CITIZEN → REVIEW → APPROVAL' : project.number === '02' ? 'REGISTER → REVIEW → DECIDE' : 'API → VERSION → CONTRACT'}</span></div><div className="art-orbit" /></div><p className="eyebrow">{project.category}</p><h3>{project.title}</h3><p className="card-summary">{project.summary}</p><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="card-metric"><span>{project.metric}</span><ArrowRight size={16} /></div></button>;
}

function App() {
  const [mode, setMode] = useState(() => localStorage.getItem('mouhamed-theme') || 'system');
  const [activeProject, setActiveProject] = useState(null);
  useEffect(() => {
    const apply = () => { const dark = mode === 'dark' || (mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches); document.documentElement.dataset.theme = dark ? 'dark' : 'light'; document.documentElement.dataset.themeMode = mode; };
    apply(); localStorage.setItem('mouhamed-theme', mode);
    const media = window.matchMedia('(prefers-color-scheme: dark)'); media.addEventListener('change', apply); return () => media.removeEventListener('change', apply);
  }, [mode]);
  useEffect(() => { document.body.style.overflow = activeProject ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [activeProject]);
  const openProject = project => setActiveProject({ ...project, markdown: projectFiles[`../content/projects/${project.slug}.md`]?.default || '' });
  return <><a className="skip-link" href="#main">Skip to content</a><Header mode={mode} setMode={setMode} />
    <main id="main">
      <section className="hero section-wrap" id="top"><div className="hero-copy"><p className="availability"><span /> CAIRO, EGYPT</p><h1>Building software<br />that <span className="highlight-word">moves</span><br />things forward<span className="period">.</span></h1><p className="hero-intro">I’m Mouhamed — a senior software engineer and architect. I modernize complex systems and turn real-world constraints into dependable digital products.</p><div className="hero-actions"><a className="button button-dark" href="#work">Explore selected work <ArrowDown size={16} /></a><a className="text-link" href="mailto:mh.saleem.alzayat@hotmail.com">Let’s talk <ArrowUpRight size={16} /></a></div><div className="hero-proof"><span><b>20+</b> platforms modernized</span><span><b>10+</b> HLDs authored</span><span><b>100+</b> peer reviews</span></div></div><div className="hero-visual"><div className="visual-stamp">ENGINEERING<br />WITH INTENT <span>✳</span></div><div className="portrait-frame"><img src="https://raw.githubusercontent.com/MhSaleemAlZayat/MhSaleemAlZayat/main/content/my%20pic.jpg" alt="Mouhamed Saleem Housin Al-Zayat" /><div className="portrait-label"><span>THE PERSON BEHIND THE SYSTEMS</span><ArrowDown size={15} /></div></div><div className="floating-chip chip-one"><Code2 size={15} /> .NET · CLOUD · SYSTEMS</div><div className="floating-chip chip-two"><span className="pulse-dot" /> Building since 2006</div><div className="visual-scribble" aria-hidden="true">✳</div></div><a className="scroll-cue" href="#work">SCROLL TO EXPLORE <ArrowDown size={14} /></a></section>

      <section className="proof-strip"><div><span className="proof-icon"><BriefcaseBusiness size={17} /></span><span>PUBLIC SECTOR</span><i>✳</i><span>FINTECH</span><i>✳</i><span>HEALTHCARE</span><i>✳</i><span>ENTERPRISE</span></div></section>

      <section className="section-wrap work-section" id="work"><div className="section-heading"><div><p className="eyebrow">A FEW THINGS I’VE HELPED BUILD</p><h2>Selected work<span className="period">.</span></h2></div><p className="section-aside">Complex systems. Clearer workflows.<br />Measurable improvements.</p></div><div className="project-grid">{projects.map(project => <ProjectCard key={project.slug} project={project} onOpen={openProject} />)}</div></section>

      <section className="about-section" id="about"><div className="section-wrap about-layout"><div className="about-heading"><p className="eyebrow">A LITTLE ABOUT HOW I WORK</p><h2>Big systems.<br /><span>Human impact.</span></h2><p>I work where software meets operational reality: legacy platforms, critical workflows, and teams that need systems they can trust.</p><a className="button button-outline" href={`${import.meta.env.BASE_URL}content/Resume.md`} target="_blank" rel="noreferrer">Read my résumé <ArrowUpRight size={16} /></a></div><div className="about-details"><div className="stat-block"><span className="stat-number">10<span>+</span></span><span>years shaping enterprise<br />and public-service software</span></div><div className="stat-block"><span className="stat-number">45<span>%</span></span><span>higher throughput on a<br />real-time market-data pipeline</span></div><p className="stat-note">Reported project outcomes; figures are approximate where specified in the source.</p><div className="expertise-grid">{skillGroups.map(([title, ...skills]) => <div className="expertise-group" key={title}><h3>{title}</h3><p>{skills.join(' · ')}</p></div>)}</div></div></div></section>

      <section className="section-wrap experience-section"><div className="section-heading"><div><p className="eyebrow">THE JOURNEY SO FAR</p><h2>Experience<span className="period">.</span></h2></div><p className="section-aside">From hands-on delivery to technical leadership, across products built to matter.</p></div><div className="timeline">{experiences.map(([years, company, role, description]) => <article className="timeline-item" key={company}><span className="timeline-years">{years}</span><span className="timeline-node" /><div className="timeline-copy"><h3>{company}</h3><p className="timeline-role">{role}</p><p>{description}</p></div></article>)}</div></section>

      <section className="writing-section" id="writing"><div className="section-wrap writing-inner"><div className="writing-orb" aria-hidden="true">✳</div><div><p className="eyebrow">NOTES FROM THE ENGINEERING FLOOR</p><h2>Good systems<br />start with <span>good questions.</span></h2><p className="writing-copy">I’m shaping a space for practical notes on architecture, modernization, and the decisions behind reliable software. New writing is on its way.</p><span className="coming-soon">THE NOTEBOOK IS IN PROGRESS <ArrowRight size={15} /></span></div><div className="writing-index"><span>01</span><span>ARCHITECTURE</span><span>02</span><span>MODERNIZATION</span><span>03</span><span>ENGINEERING LEADERSHIP</span></div></div></section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><p className="eyebrow">HAVE A CHALLENGE WORTH SOLVING?</p><h2>Let’s make it<br /><span>work better.</span></h2><div className="contact-bottom"><a className="contact-email" href="mailto:mh.saleem.alzayat@hotmail.com">mh.saleem.alzayat@hotmail.com <ArrowUpRight size={20} /></a><div className="contact-links"><a href="https://www.linkedin.com/in/mhsaleemalzayat" target="_blank" rel="noreferrer"><ExternalLink size={15} /> LinkedIn</a><a href="https://github.com/MhSaleemAlZayat" target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a><a href="tel:+201025029799"><Mail size={15} /> +20 102 502 9799</a></div></div><div className="contact-decoration" aria-hidden="true">✳</div></div></section>
    </main><footer className="site-footer"><span>© {new Date().getFullYear()} Mouhamed Saleem Housin Al-Zayat</span><span><MapPin size={13} /> Cairo, Egypt</span><a href="#top">BACK TO TOP ↑</a></footer>
    {activeProject && <div className="modal-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setActiveProject(null); }}><section className="case-modal" role="dialog" aria-modal="true" aria-labelledby="case-title"><div className="modal-top"><span className="eyebrow">{activeProject.category} · CASE STUDY</span><button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close case study"><X /></button></div><h2 id="case-title">{activeProject.title}</h2><div className="markdown-body"><ReactMarkdown>{activeProject.markdown}</ReactMarkdown></div><button className="modal-back" onClick={() => setActiveProject(null)}><ArrowLeft size={16} /> Back to selected work</button></section></div>}
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
