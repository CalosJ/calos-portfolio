import { useState } from 'react';
import { Mail, ExternalLink, MessageCircle, X, Send, Download, ArrowUpRight, Terminal } from 'lucide-react';

const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const LinkedinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const InstagramIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
);

const NAV = ['Home', 'About', 'Projects', 'Skills', 'Contact'];

const PROJECTS = [
  {
    id: 1,
    title: 'Sample Backend API',
    category: 'Backend',
    description: 'A RESTful API service handling authentication, data persistence, and real-time updates. Replace with your own project.',
    tech: ['Java', 'Spring Boot', 'PostgreSQL'],
    demo: '#',
    github: '#',
  },
  {
    id: 2,
    title: 'Sample Web App',
    category: 'Web',
    description: 'A full-stack web application demonstrating modern frontend patterns and state management. Replace with your own.',
    tech: ['React', 'Node.js', 'MongoDB'],
    demo: '#',
    github: '#',
  },
  {
    id: 3,
    title: 'Sample CLI Tool',
    category: 'Tools',
    description: 'A command-line utility for automating repetitive developer tasks. Built for personal workflow improvement.',
    tech: ['Python', 'Click', 'Docker'],
    demo: '#',
    github: '#',
  },
  {
    id: 4,
    title: 'Sample Algorithm Project',
    category: 'Backend',
    description: 'Implementation of pathfinding and graph algorithms with visualization. A learning exercise turned reusable library.',
    tech: ['C++', 'CMake'],
    demo: '#',
    github: '#',
  },
];

const FILTERS = ['All', 'Backend', 'Web', 'Tools'];

const SKILLS = {
  Languages: [
    { name: 'C++', level: 80 },
    { name: 'Java', level: 75 },
    { name: 'Python', level: 70 },
  ],
  'Frameworks & Libraries': [
    { name: 'React', level: 60 },
    { name: 'Node.js', level: 55 },
    { name: 'Spring Boot', level: 50 },
  ],
  Tools: [
    { name: 'Git', level: 85 },
    { name: 'Docker', level: 45 },
    { name: 'Linux', level: 70 },
  ],
};

export default function Portfolio() {
  const [tab, setTab] = useState('Home');
  const [filter, setFilter] = useState('All');
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hi, I'm Calos's AI assistant. Ask me anything about his work or skills." },
  ]);
  const [input, setInput] = useState('');

  const filtered = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages([
      ...messages,
      { role: 'user', text: input },
      { role: 'bot', text: '[Connect the Claude API to enable real responses]' },
    ]);
    setInput('');
  };

  return (
    <>
      <style>{`
        :root {
          --bg: #0a0a0a;
          --surface: #141414;
          --surface-2: #1a1a1a;
          --border: #262626;
          --border-light: #333;
          --text: #ededed;
          --text-dim: #888;
          --text-faint: #555;
          --accent: #ff9c41;
          --accent-dim: rgba(255, 156, 65, 0.12);
          --accent-glow: rgba(255, 156, 65, 0.25);
        }

        .portfolio-root {
          font-family: 'Sora', sans-serif;
          background: var(--bg);
          color: var(--text);
          min-height: 100vh;
          font-weight: 400;
        }
        .portfolio-root * { box-sizing: border-box; }
        .mono { font-family: 'JetBrains Mono', monospace; }

        /* page fade */
        .page-fade { animation: fadeUp 0.4s ease-out; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* nav */
        .nav-link {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          color: var(--text-dim);
          padding: 6px 0;
          border-bottom: 1px solid transparent;
          transition: color 0.15s, border-color 0.15s;
          cursor: pointer;
          background: none;
          border-left: none;
          border-right: none;
          border-top: none;
        }
        .nav-link:hover { color: var(--text); }
        .nav-link.active { color: var(--accent); border-bottom-color: var(--accent); }

        /* status pill */
        .status-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          border: 1px solid var(--border);
          border-radius: 999px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: var(--text-dim);
          letter-spacing: 0.5px;
        }
        .status-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #4ade80;
          box-shadow: 0 0 8px #4ade80;
          animation: pulse 2s ease-in-out infinite;
        }
        @keyframes pulse { 50% { opacity: 0.5; } }

        /* hero */
        .hero-title {
          font-family: 'JetBrains Mono', monospace;
          font-weight: 700;
          font-size: clamp(48px, 8vw, 96px);
          line-height: 0.95;
          letter-spacing: -0.04em;
          margin: 0;
        }
        .hero-accent { color: var(--accent); }
        .hero-sub {
          font-family: 'JetBrains Mono', monospace;
          font-size: 14px;
          color: var(--text-dim);
          letter-spacing: 0.5px;
        }

        /* buttons */
        .btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          border: 1px solid var(--border-light);
          background: transparent;
          color: var(--text);
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s;
          text-decoration: none;
        }
        .btn:hover {
          border-color: var(--accent);
          color: var(--accent);
        }
        .btn-primary {
          background: var(--accent);
          color: #0a0a0a;
          border-color: var(--accent);
          font-weight: 600;
        }
        .btn-primary:hover {
          background: transparent;
          color: var(--accent);
        }

        /* filter chips */
        .chip {
          padding: 6px 14px;
          border: 1px solid var(--border);
          background: transparent;
          color: var(--text-dim);
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          cursor: pointer;
          transition: all 0.15s;
        }
        .chip:hover { color: var(--text); border-color: var(--border-light); }
        .chip.active {
          background: var(--accent-dim);
          color: var(--accent);
          border-color: var(--accent);
        }

        /* project card */
        .project-card {
          background: var(--surface);
          border: 1px solid var(--border);
          padding: 28px;
          transition: border-color 0.2s, transform 0.2s;
          cursor: pointer;
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        .project-card:hover {
          border-color: var(--accent);
          transform: translateY(-2px);
        }
        .tech-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          padding: 3px 8px;
          background: var(--surface-2);
          color: var(--text-dim);
          border: 1px solid var(--border);
        }

        /* skill bar */
        .skill-row { margin-bottom: 18px; }
        .skill-track {
          height: 4px;
          background: var(--surface-2);
          border-radius: 2px;
          overflow: hidden;
        }
        .skill-fill {
          height: 100%;
          background: var(--accent);
          border-radius: 2px;
          transform-origin: left;
          animation: grow 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
          transform: scaleX(0);
        }
        @keyframes grow { to { transform: scaleX(1); } }

        /* form */
        .input, .textarea {
          width: 100%;
          background: var(--surface);
          border: 1px solid var(--border);
          color: var(--text);
          padding: 12px 14px;
          font-family: 'Sora', sans-serif;
          font-size: 14px;
          outline: none;
          transition: border-color 0.15s;
        }
        .input:focus, .textarea:focus { border-color: var(--accent); }
        .label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: var(--text-dim);
          text-transform: uppercase;
          letter-spacing: 1px;
          display: block;
          margin-bottom: 6px;
        }

        /* chatbot */
        .chat-fab {
          position: fixed;
          bottom: 24px;
          right: 24px;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: var(--accent);
          color: #0a0a0a;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 20px var(--accent-glow);
          transition: transform 0.2s;
          z-index: 100;
        }
        .chat-fab:hover { transform: scale(1.08); }
        .chat-panel {
          position: fixed;
          bottom: 96px;
          right: 24px;
          width: 360px;
          max-width: calc(100vw - 48px);
          height: 480px;
          background: var(--surface);
          border: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          box-shadow: 0 8px 40px rgba(0,0,0,0.5);
          animation: slideUp 0.25s ease-out;
          z-index: 100;
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .msg { padding: 10px 14px; margin-bottom: 8px; font-size: 14px; max-width: 85%; line-height: 1.5; }
        .msg-bot { background: var(--surface-2); color: var(--text); align-self: flex-start; }
        .msg-user { background: var(--accent); color: #0a0a0a; align-self: flex-end; }

        /* social */
        .social-icon {
          width: 38px;
          height: 38px;
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-dim);
          transition: all 0.15s;
          text-decoration: none;
        }
        .social-icon:hover { color: var(--accent); border-color: var(--accent); }

        /* helpers */
        .container-x { max-width: 1100px; margin: 0 auto; padding: 0 32px; }

        /* mobile nav scroll */
        .nav-scroll { display: flex; gap: 28px; overflow-x: auto; scrollbar-width: none; -webkit-overflow-scrolling: touch; }
        .nav-scroll::-webkit-scrollbar { display: none; }

        @media (max-width: 640px) {
          .container-x { padding: 0 20px; }
          .nav-scroll { gap: 18px; }
          .chat-panel { width: calc(100vw - 32px); right: 16px; height: 70vh; }
          .chat-fab { right: 16px; bottom: 16px; }
        }

        /* about grid stacks on mobile */
        .about-grid {
          display: grid;
          grid-template-columns: minmax(0,1fr) minmax(0,2fr);
          gap: 48px;
          align-items: start;
        }
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="portfolio-root">
        {/* NAV */}
        <header style={{ borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, background: 'rgba(10,10,10,0.85)', backdropFilter: 'blur(12px)', zIndex: 50 }}>
          <div className="container-x" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 64 }}>
            <div className="mono" style={{ fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Terminal size={16} style={{ color: 'var(--accent)' }} />
              calos.dev
            </div>
            <nav className="nav-scroll">
              {NAV.map((item) => (
                <button key={item} className={`nav-link ${tab === item ? 'active' : ''}`} onClick={() => setTab(item)}>
                  {item.toLowerCase()}
                </button>
              ))}
            </nav>
          </div>
        </header>

        {/* MAIN */}
        <main className="container-x" style={{ paddingTop: 64, paddingBottom: 96, minHeight: 'calc(100vh - 64px - 80px)' }}>
          {tab === 'Home' && (
            <section key="home" className="page-fade">
              <div className="status-pill" style={{ marginBottom: 32 }}>
                <span className="status-dot"></span>
                AVAILABLE FOR OPPORTUNITIES
              </div>
              <h1 className="hero-title">
                Calos<br/>
                Lucero<span className="hero-accent">.</span>
              </h1>
              <p className="hero-sub" style={{ marginTop: 24, maxWidth: 520 }}>
                Software engineer &amp; backend developer — building innovative solutions to complex problems.
              </p>
              <div style={{ display: 'flex', gap: 12, marginTop: 40, flexWrap: 'wrap' }}>
                <button className="btn btn-primary" onClick={() => setTab('Projects')}>
                  View my work <ArrowUpRight size={14} />
                </button>
                <button className="btn" onClick={() => setTab('Contact')}>
                  Contact me
                </button>
                <a className="btn" href="/resume.pdf" download>
                  <Download size={14} /> Resume
                </a>
              </div>
            </section>
          )}

          {tab === 'About' && (
            <section key="about" className="page-fade">
              <p className="mono" style={{ color: 'var(--accent)', fontSize: 12, letterSpacing: 1, marginBottom: 8 }}>// 01</p>
              <h2 className="mono" style={{ fontSize: 36, fontWeight: 600, margin: '0 0 48px', letterSpacing: '-0.02em' }}>About me</h2>

              <div className="about-grid">
                <div style={{ aspectRatio: '1', background: 'var(--surface)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-faint)', fontFamily: 'JetBrains Mono, monospace', fontSize: 11 }}>
                  [your photo]
                </div>
                <div>
                  <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--text)', marginBottom: 20 }}>
                    [Paragraph 1 — write a short intro about yourself: who you are, where you're studying or based, and what kind of problems you like to solve.]
                  </p>
                  <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--text-dim)', marginBottom: 32 }}>
                    What drives me is the passion to learn and create new innovations.
                  </p>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <a className="social-icon" href="https://github.com/CalosJ" aria-label="GitHub"><GithubIcon size={16} /></a>
                    <a className="social-icon" href="https://www.linkedin.com/in/calos-lucero-b25a71264" aria-label="LinkedIn"><LinkedinIcon size={16} /></a>
                    <a className="social-icon" href="https://www.instagram.com/2.calos.1/" aria-label="Instagram"><InstagramIcon size={16} /></a>
                    <a className="social-icon" href="mailto:cjoellucero@gmail.com" aria-label="Email"><Mail size={16} /></a>
                  </div>
                </div>
              </div>
            </section>
          )}

          {tab === 'Projects' && (
            <section key="projects" className="page-fade">
              <p className="mono" style={{ color: 'var(--accent)', fontSize: 12, letterSpacing: 1, marginBottom: 8 }}>// 02</p>
              <h2 className="mono" style={{ fontSize: 36, fontWeight: 600, margin: '0 0 32px', letterSpacing: '-0.02em' }}>Projects</h2>

              <div style={{ display: 'flex', gap: 8, marginBottom: 32, flexWrap: 'wrap' }}>
                {FILTERS.map((f) => (
                  <button key={f} className={`chip ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                    {f}
                  </button>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
                {filtered.map((p) => (
                  <article key={p.id} className="project-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                      <span className="mono" style={{ fontSize: 11, color: 'var(--accent)', letterSpacing: 1 }}>{p.category.toUpperCase()}</span>
                      <a href={p.github} className="social-icon" style={{ width: 30, height: 30 }} aria-label="GitHub"><GithubIcon size={13} /></a>
                    </div>
                    <h3 className="mono" style={{ fontSize: 18, fontWeight: 600, margin: '0 0 12px' }}>{p.title}</h3>
                    <p style={{ fontSize: 14, color: 'var(--text-dim)', lineHeight: 1.6, marginBottom: 20, flexGrow: 1 }}>{p.description}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                      {p.tech.map((t) => <span key={t} className="tech-tag">{t}</span>)}
                    </div>
                    <a href={p.demo} className="mono" style={{ fontSize: 12, color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: 4, textDecoration: 'none' }}>
                      View project <ExternalLink size={12} />
                    </a>
                  </article>
                ))}
              </div>
            </section>
          )}

          {tab === 'Skills' && (
            <section key="skills" className="page-fade">
              <p className="mono" style={{ color: 'var(--accent)', fontSize: 12, letterSpacing: 1, marginBottom: 8 }}>// 03</p>
              <h2 className="mono" style={{ fontSize: 36, fontWeight: 600, margin: '0 0 48px', letterSpacing: '-0.02em' }}>Skills</h2>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 48 }}>
                {Object.entries(SKILLS).map(([category, items]) => (
                  <div key={category}>
                    <h3 className="mono" style={{ fontSize: 13, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 24, fontWeight: 500 }}>
                      {category}
                    </h3>
                    {items.map((s, i) => (
                      <div key={s.name} className="skill-row">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                          <span className="mono" style={{ fontSize: 13 }}>{s.name}</span>
                          <span className="mono" style={{ fontSize: 12, color: 'var(--text-dim)' }}>{s.level}%</span>
                        </div>
                        <div className="skill-track">
                          <div className="skill-fill" style={{ width: `${s.level}%`, animationDelay: `${i * 0.1}s` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </section>
          )}

          {tab === 'Contact' && (
            <section key="contact" className="page-fade">
              <p className="mono" style={{ color: 'var(--accent)', fontSize: 12, letterSpacing: 1, marginBottom: 8 }}>// 04</p>
              <h2 className="mono" style={{ fontSize: 36, fontWeight: 600, margin: '0 0 16px', letterSpacing: '-0.02em' }}>Get in touch</h2>
              <p style={{ color: 'var(--text-dim)', marginBottom: 48, maxWidth: 480, lineHeight: 1.6 }}>
                Open to opportunities, collaborations, or just a good conversation. Drop a message below or use one of the channels.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 48 }}>
                <div>
                  <div style={{ marginBottom: 24 }}>
                    <p className="label">Email</p>
                    <a href="mailto:cjoellucero@gmail.com" className="mono" style={{ fontSize: 14, color: 'var(--text)', textDecoration: 'none' }}>cjoellucero@gmail.com</a>
                  </div>
                  <div style={{ marginBottom: 24 }}>
                    <p className="label">GitHub</p>
                    <a href="https://github.com/CalosJ" className="mono" style={{ fontSize: 14, color: 'var(--text)', textDecoration: 'none' }}>github.com/CalosJ</a>
                  </div>
                  <div>
                    <p className="label">LinkedIn</p>
                    <a href="https://www.linkedin.com/in/calos-lucero-b25a71264" className="mono" style={{ fontSize: 14, color: 'var(--text)', textDecoration: 'none' }}>linkedin.com/in/calos-lucero</a>
                  </div>
                </div>

                <div>
                  <div style={{ marginBottom: 16 }}>
                    <label className="label" htmlFor="cname">Name</label>
                    <input className="input" id="cname" type="text" />
                  </div>
                  <div style={{ marginBottom: 16 }}>
                    <label className="label" htmlFor="cemail">Email</label>
                    <input className="input" id="cemail" type="email" />
                  </div>
                  <div style={{ marginBottom: 20 }}>
                    <label className="label" htmlFor="cmsg">Message</label>
                    <textarea className="textarea" id="cmsg" rows="4"></textarea>
                  </div>
                  <button className="btn btn-primary" onClick={(e) => { e.preventDefault(); alert('Form ready — wire up to a service like Formspree or your own API.'); }}>
                    Send message <Send size={14} />
                  </button>
                </div>
              </div>
            </section>
          )}
        </main>

        {/* FOOTER */}
        <footer style={{ borderTop: '1px solid var(--border)', padding: '24px 0' }}>
          <div className="container-x mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-faint)' }}>
            <span>© 2026 Calos Lucero</span>
            <span>Built with care</span>
          </div>
        </footer>

        {/* CHATBOT */}
        {!chatOpen && (
          <button className="chat-fab" onClick={() => setChatOpen(true)} aria-label="Open chat">
            <MessageCircle size={22} />
          </button>
        )}
        {chatOpen && (
          <div className="chat-panel">
            <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p className="mono" style={{ fontSize: 13, fontWeight: 600, margin: 0 }}>Ask about Calos</p>
                <p className="mono" style={{ fontSize: 10, color: 'var(--text-dim)', margin: 0 }}>powered by AI</p>
              </div>
              <button onClick={() => setChatOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer' }} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column' }}>
              {messages.map((m, i) => (
                <div key={i} className={`msg ${m.role === 'bot' ? 'msg-bot' : 'msg-user'}`}>{m.text}</div>
              ))}
            </div>
            <form onSubmit={sendMessage} style={{ padding: 12, borderTop: '1px solid var(--border)', display: 'flex', gap: 8 }}>
              <input
                className="input"
                style={{ flex: 1, padding: '8px 12px', fontSize: 13 }}
                placeholder="Type a question..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '8px 14px' }} aria-label="Send">
                <Send size={14} />
              </button>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
