/* ═══════════════════════════════════════════
   Rimjhim | Portfolio — app.js
   Requires: React 18, ReactDOM 18, Babel (standalone), EmailJS
   ═══════════════════════════════════════════ */

const { useState, useEffect, useRef } = React;

/* ─────────────────────────────────────────────
   EmailJS — initialise once, safely
───────────────────────────────────────────── */
emailjs.init("68nufDGiEdRdyUImQ");

/* ═══════════════════════════════════════════
   HOOK: Intersection Observer
═══════════════════════════════════════════ */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, visible];
}

/* ═══════════════════════════════════════════
   COMPONENT: Typewriter
═══════════════════════════════════════════ */
function Typewriter({ words }) {
  const [wordIdx, setWordIdx]   = useState(0);
  const [text, setText]         = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    const delay   = deleting ? 55 : 105;

    const timer = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setDeleting(true), 1400);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === '') {
          setDeleting(false);
          setWordIdx(i => (i + 1) % words.length);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, wordIdx, words]);

  return <span className="typewriter">{text}</span>;
}

/* ═══════════════════════════════════════════
   COMPONENT: CursorGlow
═══════════════════════════════════════════ */
function CursorGlow() {
  const ref = useRef(null);

  useEffect(() => {
    const onMove = e => {
      if (ref.current) {
        ref.current.style.left = e.clientX + 'px';
        ref.current.style.top  = e.clientY + 'px';
      }
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return <div className="cursor-glow" ref={ref} aria-hidden="true" />;
}

/* ═══════════════════════════════════════════
   SVG ICONS (inline, reusable)
═══════════════════════════════════════════ */
const GithubIcon = ({ size = 18 }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483
    0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466
    -.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832
    .092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688
    -.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004
    1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7
    1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0
    1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484
    17.522 2 12 2z"/>
  </svg>
);

const LinkedinIcon = ({ size = 18 }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136
    1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85
    3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065
    2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792
    0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227
    24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const MailIcon = ({ size = 18 }) => (
  <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

/* ═══════════════════════════════════════════
   COMPONENT: Nav
═══════════════════════════════════════════ */
function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = id =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <nav style={{
      position:     'fixed',
      top: 0, left: 0, right: 0,
      zIndex:       100,
      padding:      '18px 0',
      background:   scrolled ? 'rgba(5,8,16,0.88)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
      transition:   'all 0.3s ease',
    }}>
      <div style={{
        maxWidth: 1100, margin: '0 auto', padding: '0 28px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{
          fontFamily: 'Syne', fontWeight: 800, fontSize: 20,
          color: 'var(--accent)', letterSpacing: '-0.02em',
        }}>
          RM.
        </span>

        <div className="nav-desktop" style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
          {['About', 'Skills', 'Projects', 'Contact'].map(l => (
            <button key={l} className="nav-link" onClick={() => scrollTo(l.toLowerCase())}>
              {l}
            </button>
          ))}
          <a
            href="https://github.com/rimjhim-27"
            target="_blank" rel="noreferrer"
            className="btn-accent"
            style={{ padding: '9px 20px', fontSize: 13 }}
          >
            Hire Me ↗
          </a>
        </div>
      </div>
    </nav>
  );
}

/* ═══════════════════════════════════════════
   COMPONENT: Hero
═══════════════════════════════════════════ */
function Hero() {
  const [ref, visible] = useInView(0.1);

  const socials = [
    {
      href:  'https://github.com/rimjhim-27',
      label: 'GitHub',
      icon:  <GithubIcon />,
    },
    {
      href:  'https://www.linkedin.com/in/rimjhim-rani-9225bb315',
      label: 'LinkedIn',
      icon:  <LinkedinIcon />,
    },
    {
      href:  'https://mail.google.com/mail/?view=cm&to=rimjhim58096@gmail.com',
      label: 'Email',
      icon:  <MailIcon />,
    },
  ];

  const scrollToProjects = e => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      position: 'relative', padding: '120px 0 80px',
    }}>
      <div className="dot-grid" aria-hidden="true" />
      <div className="orb orb1"  aria-hidden="true" />
      <div className="orb orb2"  aria-hidden="true" />

      <div
        ref={ref}
        className={`stagger${visible ? ' visible' : ''}`}
        style={{
          maxWidth: 1100, margin: '0 auto', padding: '0 28px',
          position: 'relative', zIndex: 1, width: '100%',
        }}
      >
        {/* University tag */}
        <div className="section-tag" style={{ marginBottom: 32 }}>
          <span>B.Tech CSE · SR University, Warangal</span>
        </div>

        {/* Name */}
        <h1 style={{
          fontSize: 'clamp(54px,9vw,100px)', fontWeight: 800,
          lineHeight: 0.92, letterSpacing: '-0.03em', marginBottom: 28,
        }}>
          <span style={{
            display: 'block', color: 'rgba(255,255,255,0.15)', fontSize: '0.55em',
            fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 8,
          }}>
            Hi, I'm
          </span>
          <span className="glow">Rimjhim</span>
        </h1>

        {/* Typewriter line */}
        <div style={{
          fontSize: 'clamp(18px,3vw,26px)', color: 'rgba(255,255,255,0.7)',
          marginBottom: 36, fontWeight: 300,
          display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap',
        }}>
          <span>I build</span>
          <Typewriter words={[
            'Mobile Apps',
            'Full-Stack Products',
            'Web Applications',
            'React Native Apps',
            'Real-Time Systems',
          ]} />
        </div>

        {/* Bio */}
        <p style={{
          maxWidth: 520, color: 'rgba(255,255,255,0.5)',
          lineHeight: 1.7, fontSize: 16, marginBottom: 48,
        }}>
          Passionate CSE student at SR University with a love for building sleek,
          functional software. From real-time mobile apps to full-stack web products —
          I craft solutions that matter.
        </p>

        {/* CTA buttons */}
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center', marginBottom: 60 }}>
          <a href="#projects" onClick={scrollToProjects} className="btn-accent">
            View Projects →
          </a>
          <a href="https://github.com/rimjhim-27" target="_blank" rel="noreferrer" className="btn-outline">
            <GithubIcon size={16} /> GitHub
          </a>
        </div>

        {/* Social icons */}
        <div style={{ display: 'flex', gap: 12 }}>
          {socials.map(s => (
            <a
              key={s.label}
              href={s.href}
              target="_blank" rel="noreferrer"
              className="social-icon"
              aria-label={s.label}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Floating "Latest" card */}
      <div
        className="hero-float"
        style={{
          position: 'absolute', right: '6%', top: '38%',
          background: 'var(--surface)', border: '1px solid rgba(0,255,178,0.2)',
          borderRadius: 14, padding: '20px 26px', zIndex: 2,
          animation: 'float 5s ease-in-out infinite',
          boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
        }}
        aria-hidden="true"
      >
        <div style={{
          fontSize: 11, color: 'var(--accent)', letterSpacing: '0.15em',
          marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)',
            display: 'inline-block', animation: 'pulse 1.4s infinite',
          }} />
          LATEST
        </div>
        <div style={{ fontFamily: 'Syne', fontSize: 13, fontWeight: 700 }}>Daily Wage Worker</div>
        <div style={{ fontFamily: 'Syne', fontSize: 13, fontWeight: 700 }}>Hiring System 👷</div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>Currently building...</div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   COMPONENT: About
═══════════════════════════════════════════ */
function About() {
  const [ref, visible]             = useInView();
  const [statsRef, statsVisible]   = useInView();

  const stats = [
    { val: '8+',   label: 'Projects Built' },
    { val: '2K26', label: 'Expo Finalist'  },
    { val: 'Dev',  label: 'Specialization' },
    { val: '∞',    label: 'Curiosity'      },
  ];

  return (
    <section id="about" style={{ padding: '120px 0', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 28px' }}>

        <div ref={ref} className={`fade-up${visible ? ' visible' : ''}`}>
          <div className="section-tag" style={{ marginBottom: 20 }}><span>About Me</span></div>
          <h2 style={{
            fontSize: 'clamp(36px,5vw,56px)', fontWeight: 800,
            letterSpacing: '-0.03em', marginBottom: 60, lineHeight: 1,
          }}>
            Where code<br />
            <span style={{ color: 'var(--accent)' }}>meets creativity.</span>
          </h2>
        </div>

        <div className="two-col" style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start',
        }}>
          {/* Bio text */}
          <div ref={ref} className={`fade-up${visible ? ' visible' : ''}`} style={{ transitionDelay: '0.15s' }}>
            <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.9, fontSize: 15.5, marginBottom: 20 }}>
              I'm <strong style={{ color: '#fff' }}>Rimjhim</strong>, a B.Tech Computer Science student
              at SR University, Warangal. My passion lives at the intersection of mobile development,
              full-stack web apps, and building real-world software products.
            </p>
            <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.9, fontSize: 15.5, marginBottom: 20 }}>
              Most recently, I built and presented a{' '}
              <strong style={{ color: 'var(--accent)' }}>Real-Time ECG Monitoring System</strong> at the
              PRAGATHI 2K26 National Level Project Expo — featuring live ECG graphing, BPM detection,
              arrhythmia alerts, and PDF report sharing, powered by React Native, Python Flask, and ThingSpeak IoT.
            </p>
            <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.9, fontSize: 15.5 }}>
              I thrive under pressure, love presenting technical work, and am always hunting for the next
              challenging problem to solve.
            </p>
          </div>

          {/* Stats + availability */}
          <div>
            <div
              ref={statsRef}
              className={`stagger${statsVisible ? ' visible' : ''}`}
              style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 28 }}
            >
              {stats.map(s => (
                <div key={s.val} style={{
                  background: 'var(--surface)', border: '1px solid var(--border)',
                  borderRadius: 12, padding: '24px 20px', textAlign: 'center',
                }}>
                  <div style={{ fontFamily: 'Syne', fontSize: 32, fontWeight: 800, color: 'var(--accent)', lineHeight: 1 }}>
                    {s.val}
                  </div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 6, letterSpacing: '0.08em' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              background: 'var(--surface)', border: '1px solid rgba(0,255,178,0.15)',
              borderRadius: 12, padding: '20px 24px',
              display: 'flex', gap: 16, alignItems: 'center',
            }}>
              <div style={{
                width: 10, height: 10, borderRadius: '50%', background: 'var(--accent)',
                flexShrink: 0, boxShadow: '0 0 10px var(--accent)', animation: 'pulse 1.5s infinite',
              }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>Open to Opportunities</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>
                  Internships · Freelance · Collaborations
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   COMPONENT: Skills
═══════════════════════════════════════════ */
function Skills() {
  const [ref, visible] = useInView();

  const categories = [
    {
      title: 'Languages',
      icon: '⌨️', color: '#00FFB2',
      skills: ['Java','C','Python','JavaScript','Dart','C++','SQL','HTML','CSS'],
    },
    {
      title: 'Frameworks & Libraries',
      icon: '🧩', color: '#7B61FF',
      skills: ['React JS','React Native','Flutter','Expo Router','Flask','Tailwind CSS','Bootstrap'],
    },
    {
      title: 'Database & Backend',
      icon: '🗄️', color: '#FF6B6B',
      skills: ['MySQL','SQLite','Firebase Firestore','REST APIs','Python Flask','JSON'],
    },
    {
      title: 'Tools & DevOps',
      icon: '🛠️', color: '#4ECDC4',
      skills: ['Git','GitHub','VS Code','Postman','ngrok','Figma','Android Studio'],
    },
    {
      title: 'Concepts',
      icon: '🧠', color: '#A8E6CF',
      skills: ['OOP','Data Structures','DBMS','Computer Networks','OS','Agile','UI/UX Basics'],
    },
  ];

  return (
    <section id="skills" style={{ padding: '120px 0', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 28px' }}>

        <div ref={ref} className={`fade-up${visible ? ' visible' : ''}`} style={{ marginBottom: 60 }}>
          <div className="section-tag" style={{ marginBottom: 20 }}><span>Skills</span></div>
          <h2 style={{ fontSize: 'clamp(36px,5vw,56px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1 }}>
            My <span style={{ color: 'var(--accent)' }}>tech stack.</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px,1fr))', gap: 20 }}>
          {categories.map((cat, i) => (
            <div
              key={cat.title}
              style={{
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: 16, padding: '28px 24px', position: 'relative', overflow: 'hidden',
                opacity:   visible ? 1 : 0,
                transform: visible ? 'none' : 'translateY(24px)',
                transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`,
              }}
            >
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                background: `linear-gradient(90deg, ${cat.color}, transparent)`,
                borderRadius: '16px 16px 0 0',
              }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <span style={{ fontSize: 20 }}>{cat.icon}</span>
                <span style={{
                  fontSize: 11, color: cat.color, letterSpacing: '0.18em',
                  textTransform: 'uppercase', fontWeight: 600,
                }}>
                  {cat.title}
                </span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {cat.skills.map(s => (
                  <span key={s} className="skill-pill" style={{ borderColor: `${cat.color}44` }}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   DATA: Projects
═══════════════════════════════════════════ */
const PROJECTS = [
  {
    id: 'wage-worker',
    title: 'Daily Wage Worker Hiring System',
    desc:  'Currently building — a platform connecting daily wage workers with local employers. Features worker profiles, real-time job listings, location-based matching, and instant hiring flow.',
    tags:  ['React JS','Node.js','MySQL','REST API','Tailwind CSS'],
    github: 'https://github.com/rimjhim-27',
    icon: '👷', featured: true, progress: 60,
  },
  {
    id: 'ecg',
    title: 'Real-Time ECG Monitor',
    desc:  'Full-stack biomedical app for live ECG monitoring with BPM detection, arrhythmia alerts, and PDF report sharing. Presented at PRAGATHI 2K26 National Level Expo.',
    tags:  ['React Native','Python Flask','ThingSpeak','Expo Router'],
    github: 'https://github.com/rimjhim-27/ECG-project',
    icon: '🫀', expo: true,
  },
  {
    id: 'pathology',
    title: 'Pathology Project',
    desc:  'A digital pathology management system to streamline lab test bookings, patient records, and report generation for diagnostic centres.',
    tags:  ['React JS','Python','SQL','REST API'],
    github: 'https://github.com/rimjhim-27/pathology-project',
    icon: '🧬',
  },
  {
    id: 'diagnostic-backend',
    title: 'Patna Diagnostic Backend',
    desc:  'Robust backend system for a diagnostic lab platform — handles appointments, test data, patient management, and report delivery.',
    tags:  ['Python','Flask','MySQL','REST API'],
    github: 'https://github.com/rimjhim-27/patna-diagonstic-backend',
    icon: '🏥',
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio Web',
    desc:  'A personal portfolio website built to showcase projects, skills, and experience with clean design and responsive layout.',
    tags:  ['React JS','Tailwind CSS','JavaScript','HTML/CSS'],
    github: 'https://github.com/rimjhim-27/personal-portfolio-web',
    icon: '🌐',
  },
  {
    id: 'knowledge-graph',
    title: 'Handwritten Notes Knowledge Graph',
    desc:  'An AI-powered tool that converts handwritten notes into structured knowledge graphs — making study material searchable and connected.',
    tags:  ['Python','NLP','React JS','Graph Visualization'],
    github: 'https://github.com/rimjhim-27/handwritten-notes-knowledge-graph',
    icon: '🧠',
  },
  {
    id: 'frontend-battle',
    title: 'Frontend Battle',
    desc:  'A competitive frontend challenge showcasing pixel-perfect UI implementation, animations, and responsive design skills.',
    tags:  ['HTML','CSS','JavaScript','Animation'],
    github: 'https://github.com/rimjhim-27/frontend-battle',
    icon: '⚔️',
  },
  {
    id: 'chatbot',
    title: 'AI ChatBot',
    desc:  'A conversational AI chatbot with a clean interface, context-aware responses, and smooth user experience.',
    tags:  ['React JS','JavaScript','AI API','CSS'],
    github: 'https://github.com/rimjhim-27/AI-ChatBot',
    icon: '🤖',
  },
  {
    id: 'schemesense',
    title: 'SchemeSense',
    desc:  'A smart platform that helps users discover and understand government schemes relevant to them based on their profile and needs.',
    tags:  ['React JS','Python','SQL','REST API'],
    github: 'https://github.com/rimjhim-27/schemeSense',
    icon: '📋',
  },
];

/* ─────────────────────────────────────────────
   Sub-component: FeaturedCard (progress ring)
───────────────────────────────────────────── */
function FeaturedCard({ project }) {
  const r    = 32;
  const circ = 2 * Math.PI * r;
  const dash = circ - (project.progress / 100) * circ;

  return (
    <div className="project-card" style={{ marginBottom: 24, padding: '36px 40px', borderColor: 'rgba(0,255,178,0.2)' }}>
      {/* Badge */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <div style={{
          background: 'rgba(0,255,178,0.1)', border: '1px solid rgba(0,255,178,0.3)',
          borderRadius: 999, padding: '4px 14px', fontSize: 11,
          color: 'var(--accent)', fontFamily: 'Syne', letterSpacing: '0.15em',
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)',
            display: 'inline-block', animation: 'pulse 1.4s infinite',
          }} />
          LATEST PROJECT · CURRENTLY BUILDING
        </div>
      </div>

      <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 32, alignItems: 'start' }}>
        {/* Info */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
            <span style={{ fontSize: 38 }}>{project.icon}</span>
            <h3 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }}>{project.title}</h3>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, fontSize: 15, marginBottom: 24, maxWidth: 540 }}>
            {project.desc}
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
            {project.tags.map(t => <span key={t} className="skill-pill">{t}</span>)}
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href={project.github} target="_blank" rel="noreferrer"
               className="btn-outline" style={{ fontSize: 13, padding: '10px 22px' }}>
              <GithubIcon size={15} /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/rimjhim-rani-9225bb315"
               target="_blank" rel="noreferrer"
               className="btn-accent" style={{ fontSize: 13, padding: '10px 22px' }}>
              <LinkedinIcon size={15} /> LinkedIn Pe Dekho ↗
            </a>
          </div>
        </div>

        {/* SVG progress ring */}
        <div style={{ textAlign: 'center', minWidth: 110 }}>
          <svg viewBox="0 0 80 80" width="80" height="80">
            <circle cx="40" cy="40" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
            <circle
              cx="40" cy="40" r={r} fill="none" stroke="var(--accent)" strokeWidth="6"
              strokeDasharray={circ} strokeDashoffset={dash}
              strokeLinecap="round" transform="rotate(-90 40 40)"
              style={{ filter: 'drop-shadow(0 0 6px var(--accent))' }}
            />
            <text x="40" y="45" textAnchor="middle" fill="var(--accent)"
                  fontSize="14" fontFamily="Syne" fontWeight="800">
              {project.progress}%
            </text>
          </svg>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 8, letterSpacing: '0.1em' }}>
            IN PROGRESS
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Sub-component: ExpoCard (animated ECG)
───────────────────────────────────────────── */
function ExpoCard({ project }) {
  return (
    <div className="project-card" style={{
      marginBottom: 24, padding: '32px 36px',
      borderColor: 'rgba(123,97,255,0.25)',
      background: 'linear-gradient(135deg, rgba(123,97,255,0.06) 0%, var(--surface) 60%)',
    }}>
      <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 20, alignItems: 'flex-start' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <span style={{ fontSize: 30 }}>{project.icon}</span>
            <div>
              <div style={{ fontSize: 10, color: '#7B61FF', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 4 }}>
                🏆 PRAGATHI 2K26 · National Expo
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 700 }}>{project.title}</h3>
            </div>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 14, lineHeight: 1.7, marginBottom: 20, maxWidth: 500 }}>
            {project.desc}
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
            {project.tags.map(t => (
              <span key={t} className="skill-pill" style={{ borderColor: 'rgba(123,97,255,0.3)' }}>{t}</span>
            ))}
          </div>
          <a href={project.github} target="_blank" rel="noreferrer"
             className="btn-accent" style={{ fontSize: 13, padding: '10px 22px' }}>
            <GithubIcon size={15} /> GitHub →
          </a>
        </div>

        {/* Animated ECG line */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          paddingTop: 8, overflow: 'hidden',
        }} aria-hidden="true">
          <svg viewBox="0 0 200 80" width="180" height="80"
               style={{ filter: 'drop-shadow(0 0 8px rgba(123,97,255,0.6))' }}>
            <polyline
              fill="none" stroke="#7B61FF" strokeWidth="2" strokeLinecap="round"
              points="0,50 20,50 30,50 40,8 50,65 60,50 80,50 90,50 100,50 110,8 120,65 130,50 150,50 160,50 170,8 180,65 190,50 200,50"
            >
              <animateTransform attributeName="transform" type="translate"
                from="0 0" to="-80 0" dur="1.5s" repeatCount="indefinite" />
            </polyline>
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Sub-component: SmallCard (grid of remaining projects)
───────────────────────────────────────────── */
function SmallCard({ project, visible, index }) {
  return (
    <div
      className="project-card"
      style={{
        padding: '26px',
        opacity:   visible ? 1 : 0,
        transform: visible ? 'none' : 'translateY(24px)',
        transition: `opacity 0.6s ease ${0.2 + index * 0.08}s, transform 0.6s ease ${0.2 + index * 0.08}s`,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
        <span style={{ fontSize: 26 }}>{project.icon}</span>
        <a
          href={project.github} target="_blank" rel="noreferrer"
          style={{ color: 'rgba(255,255,255,0.35)', textDecoration: 'none', fontSize: 18, transition: 'color 0.2s' }}
          onMouseOver={e  => e.currentTarget.style.color = 'var(--accent)'}
          onMouseOut={e   => e.currentTarget.style.color = 'rgba(255,255,255,0.35)'}
          aria-label={`View ${project.title} on GitHub`}
        >
          ↗
        </a>
      </div>
      <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 10, letterSpacing: '-0.01em' }}>{project.title}</h3>
      <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13.5, lineHeight: 1.65, marginBottom: 18 }}>
        {project.desc}
      </p>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {project.tags.map(t => <span key={t} className="skill-pill sm">{t}</span>)}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   COMPONENT: Projects
═══════════════════════════════════════════ */
function Projects() {
  const [ref, visible] = useInView();

  const featured = PROJECTS.filter(p =>  p.featured);
  const expo     = PROJECTS.filter(p =>  p.expo);
  const rest     = PROJECTS.filter(p => !p.featured && !p.expo);

  return (
    <section id="projects" style={{ padding: '120px 0', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 28px' }}>

        <div ref={ref} className={`fade-up${visible ? ' visible' : ''}`}
             style={{ marginBottom: 60, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 24 }}>
          <div>
            <div className="section-tag" style={{ marginBottom: 20 }}><span>Projects</span></div>
            <h2 style={{ fontSize: 'clamp(36px,5vw,56px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1 }}>
              Things I've <span style={{ color: 'var(--accent)' }}>built.</span>
            </h2>
          </div>
          <a href="https://github.com/rimjhim-27" target="_blank" rel="noreferrer" className="btn-outline">
            All Projects →
          </a>
        </div>

        {featured.map(p => <FeaturedCard key={p.id} project={p} />)}
        {expo.map(p     => <ExpoCard    key={p.id} project={p} />)}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px,1fr))', gap: 20 }}>
          {rest.map((p, i) => (
            <SmallCard key={p.id} project={p} visible={visible} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   COMPONENT: Contact
═══════════════════════════════════════════ */
function Contact() {
  const [ref, visible] = useInView();
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleSubmit = e => {
    e.preventDefault();
    setStatus('sending');
    emailjs
      .sendForm('service_oymg5ou', 'template_j9tfnvn', e.target)
      .then(()  => setStatus('sent'))
      .catch(() => setStatus('error'));
  };

  const contactLinks = [
    {
      label:   'EMAIL',
      display: 'rimjhim58096@gmail.com',
      href:    'https://mail.google.com/mail/?view=cm&to=rimjhim58096@gmail.com',
    },
    {
      label:   'LINKEDIN',
      display: 'View Profile →',
      href:    'https://www.linkedin.com/in/rimjhim-rani-9225bb315',
    },
    {
      label:   'GITHUB',
      display: 'GitHub Profile →',
      href:    'https://github.com/rimjhim-27',
    },
  ];

  return (
    <section id="contact" style={{ padding: '120px 0 80px', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 28px' }}>
        <div ref={ref} className={`fade-up${visible ? ' visible' : ''}`}>

          <div className="section-tag" style={{ marginBottom: 20 }}><span>Contact</span></div>
          <h2 style={{ fontSize: 'clamp(40px,6vw,70px)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 20 }}>
            Let's build <span className="glow">something real.</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 16, marginBottom: 40, maxWidth: 520 }}>
            Have a project or opportunity? I'm open to internships, freelance work, and collaborations.
          </p>

          {/* Availability badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            border: '1px solid rgba(0,255,178,0.2)', padding: '10px 16px',
            borderRadius: 10, marginBottom: 50,
          }}>
            <span style={{
              width: 8, height: 8, background: 'var(--accent)', borderRadius: '50%',
              boxShadow: '0 0 10px var(--accent)', animation: 'pulse 1.5s infinite',
            }} />
            <span style={{ fontSize: 13 }}>Available for Internships &amp; Freelance</span>
          </div>

          <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>

            {/* Left — CTA + contact cards */}
            <div>
              <div style={{ display: 'flex', gap: 14, marginBottom: 30, flexWrap: 'wrap' }}>
                <a href="https://mail.google.com/mail/?view=cm&to=rimjhim58096@gmail.com"
                   target="_blank" rel="noreferrer" className="btn-accent">
                  🚀 Hire Me
                </a>
                <a href="https://www.linkedin.com/in/rimjhim-rani-9225bb315"
                   target="_blank" rel="noreferrer" className="btn-outline">
                  💼 Let's Connect
                </a>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {contactLinks.map(cl => (
                  <div key={cl.label} className="project-card" style={{ padding: 20 }}>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 6 }}>{cl.label}</div>
                    <a href={cl.href} target="_blank" rel="noreferrer"
                       style={{ fontSize: 15, color: '#fff', textDecoration: 'none' }}>
                      {cl.display}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Contact form */}
            <div className="anim-border">
              <div className="anim-border-inner" style={{ padding: 24 }}>
                {status === 'sent' ? (
                  <div style={{ textAlign: 'center', padding: 40 }}>
                    <div style={{ fontSize: 40, marginBottom: 16 }}>🎉</div>
                    <h3 style={{ marginBottom: 8 }}>Message Sent!</h3>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>
                      I'll get back to you within a day.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div>
                      <h3 style={{ marginBottom: 4 }}>Start a Project 💬</h3>
                      <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>
                        Tell me your idea — I'll respond within 24 hours.
                      </p>
                    </div>

                    <input
                      className="form-input" name="user_name"
                      type="text" placeholder="Your Name" required
                    />
                    <input
                      className="form-input" name="user_email"
                      type="email" placeholder="Your Email" required
                    />
                    <textarea
                      className="form-input" name="message"
                      rows="4" placeholder="Your Message..." required
                      style={{ resize: 'vertical' }}
                    />

                    <button
                      type="submit" className="btn-accent"
                      disabled={status === 'sending'}
                      style={{ opacity: status === 'sending' ? 0.7 : 1 }}
                    >
                      {status === 'sending' ? 'Sending...' : 'Send Message 🚀'}
                    </button>

                    {status === 'error' && (
                      <p style={{ color: '#FF6B6B', fontSize: 13 }}>
                        ❌ Failed to send. Please try emailing directly.
                      </p>
                    )}

                    <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>
                      ⚡ Usually replies within a day
                    </span>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   COMPONENT: Footer
═══════════════════════════════════════════ */
function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '32px 28px', textAlign: 'center',
      position: 'relative', zIndex: 1,
    }}>
      <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.2)', fontFamily: 'Syne' }}>
        Designed &amp; built by <span style={{ color: 'var(--accent)' }}>Rimjhim</span> · 2026
      </span>
    </footer>
  );
}

/* ═══════════════════════════════════════════
   COMPONENT: App (root)
═══════════════════════════════════════════ */
function App() {
  return (
    <>
      <CursorGlow />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

/* ── Mount ── */
ReactDOM.createRoot(document.getElementById('root')).render(<App />);