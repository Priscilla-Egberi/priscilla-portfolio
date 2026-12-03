import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowUpRight, ArrowRight, Code2, Palette, CalendarCheck, Lightbulb, Layers3, Sparkles, Menu, X, Mail, Linkedin, Github, Instagram, ExternalLink, Clapperboard, Braces, Atom, Zap, Database, Cloud, Network, PenTool } from 'lucide-react';
import './styles.css';
import Admin from './admin/Admin';
import { listProjects, getSettings, isSupabaseConfigured } from './lib/supabase';

/* ---------- content (unchanged data) ---------- */
const graphics = [
  { src: '/assets/graphic-01.jpg', title: 'Brand identity & business card', type: 'Business stationery' },
  { src: '/assets/graphic-02.jpg', title: 'Business strategy flyer', type: 'Promotional design' },
  { src: '/assets/graphic-03.jpg', title: 'Healthy food flyer', type: 'Product promotion' },
  { src: '/assets/graphic-04.jpg', title: 'Corporate business flyer', type: 'Print design' },
  { src: '/assets/graphic-05.jpg', title: 'Minimal business card', type: 'Brand stationery' },
];
const starterProjects = [
  { id: 'web', title: 'CV Studio', category: 'Web Development', description: 'A CV-building experience designed to help users create and preview polished resumes.', image: 'cv', link: 'https://cv-studio-4we4.vercel.app/', linkLabel: 'Visit live website' },
  { id: 'lovebeats', title: 'Lovebeats', category: 'Web Development', description: 'A romantic wedding website concept with a warm, personal digital experience.', image: 'love', link: 'https://lovebeats.vercel.app/', linkLabel: 'Visit live website' },
  { id: 'graphics', title: 'Graphic Design Collection', category: 'Graphic Design', description: 'A selection of sample branding, business stationery and promotional flyer designs.', image: 'graphics' },
  { id: 'video', title: 'AI Video Production', category: 'AI Video', description: 'An AI-assisted animated scene featuring a young man reading a script.', image: 'video' },
  { id: 'admin', title: 'Email & Calendar Management', category: 'Digital Assistance', description: 'A sample workspace concept for keeping communication, schedules and tasks organized.', image: 'admin' },
];
const defaultReasons = [
  { eyebrow: '01 / THINK', title: 'I turn ideas into reality.', description: 'From an early concept to a working website or digital product, I enjoy making useful ideas tangible.' },
  { eyebrow: '02 / CREATE', title: 'Creativity meets technology.', description: 'I bring together web development, graphic design and AI-powered content to create engaging digital experiences.' },
  { eyebrow: '03 / DELIVER', title: 'I value thoughtful execution.', description: "I'm attentive to details, open to learning and intentional about clear communication and organized work." },
];
const services = [
  { icon: Code2, tone: 'violet', title: 'Web Development', description: 'Responsive, fast websites and web apps, from portfolios and business sites to custom tools like CV Studio.', tags: ['Websites', 'Web apps'] },
  { icon: PenTool, tone: 'peach', title: 'Graphic & Logo Design', description: 'Logos, business cards and promotional flyers that give a brand a clear, memorable look.', tags: ['Logos', 'Flyers', 'Stationery'] },
  { icon: Clapperboard, tone: 'mint', title: 'AI Video Production', description: 'AI-assisted animated scenes and short videos that tell your story in an engaging way.', tags: ['AI video', 'Short scenes'] },
  { icon: CalendarCheck, tone: 'sky', title: 'Digital Assistance', description: 'Email and calendar management, plus organised workspaces that keep tasks and schedules on track.', tags: ['Email', 'Calendar', 'Organisation'] },
];
// Edit this list to match the tools you actually use. `icon` is any lucide-react icon imported above.
const tech = [
  { icon: Code2, name: 'HTML & CSS', type: 'Web' },
  { icon: Braces, name: 'JavaScript', type: 'Web' },
  { icon: Atom, name: 'React', type: 'Web' },
  { icon: Zap, name: 'Vite', type: 'Tooling' },
  { icon: Database, name: 'Supabase', type: 'Backend' },
  { icon: Cloud, name: 'Vercel', type: 'Hosting' },
  { icon: Palette, name: 'Graphic design', type: 'Design' },
  { icon: Network, name: 'Networking', type: 'IT' },
];
const softSkills = ['Problem solving', 'Attention to detail', 'Clear communication', 'Fast learner', 'Organised', 'Creative thinking', 'Computer engineering', 'Network security mindset'];
const skills = ['Web development', 'Graphic design', 'AI video', 'Digital assistance', 'Logo & brand design', 'Problem solving'];

/* ---------- motion helpers ---------- */
function useInView(options = { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, options);
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}
function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, seen] = useInView();
  return <Tag ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>{children}</Tag>;
}
function Words({ text, base = 0 }) {
  return text.split(' ').map((w, i) => <span className="w" key={i}><span style={{ '--i': base + i }}>{w}&nbsp;</span></span>);
}
function CountUp({ to, pad = 2 }) {
  const [ref, seen] = useInView({ threshold: 0.6 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let raf; const t0 = performance.now(); const dur = 900;
    const tick = t => { const p = Math.min(1, (t - t0) / dur); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return <span ref={ref}>{String(n).padStart(pad, '0')}</span>;
}
function useScrollState(ids) {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      setProgress(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
      setScrolled(h.scrollTop > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach(id => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, []);
  return { progress, scrolled, active };
}
function useSpotlight(ref) {
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const move = e => { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', `${e.clientX - r.left}px`); el.style.setProperty('--my', `${e.clientY - r.top}px`); };
    el.addEventListener('pointermove', move);
    return () => el.removeEventListener('pointermove', move);
  }, []);
}
function Tilt({ className = '', children }) {
  const ref = useRef(null);
  const onMove = e => {
    const el = ref.current; if (!el || window.matchMedia('(hover: none)').matches) return;
    const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5; const y = (e.clientY - r.top) / r.height - .5;
    el.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = ''; };
  return <div ref={ref} className={`tilt ${className}`} onPointerMove={onMove} onPointerLeave={reset}>{children}</div>;
}

/* ---------- visuals ---------- */
function AdminMockup() {
  return <div className="admin-mock"><div className="mock-top"><span className="mock-dot"/><span className="mock-dot"/><span className="mock-dot"/><b>Workspace</b><span className="mock-avatar">P</span></div><div className="mock-body"><aside><i/><i/><i/><i/></aside><div className="mock-content"><small>THIS WEEK</small><h3>Your week, in focus.</h3><div className="mock-stats"><span><b>08</b><small>Emails</small></span><span><b>04</b><small>Events</small></span></div><div className="mock-event"><strong>Today's schedule</strong><p><em/> 9:00 AM &nbsp; Team check-in</p><p><em/> 11:30 AM &nbsp; Project review</p><p><em/> 2:00 PM &nbsp; Follow-up emails</p></div></div></div></div>;
}
function ProjectVisual({ project }) {
  if (project.media_url && project.media_type === 'video') return <video className="project-video" controls preload="metadata" poster={project.cover_url || undefined}><source src={project.media_url}/>Your browser does not support video playback.</video>;
  if (project.cover_url || project.media_url) return <img className="project-cover" src={project.cover_url || project.media_url} alt={project.title} loading="lazy"/>;
  if (project.image === 'graphics') return <div className="graphic-preview">{graphics.slice(0, 4).map(g => <img key={g.src} src={g.src} alt={g.title} loading="lazy"/>)}</div>;
  if (project.image === 'video') return <video className="project-video" controls preload="metadata" poster="/assets/ai-video-poster.jpg"><source src="/assets/ai-video.mp4" type="video/mp4"/>Your browser does not support video playback.</video>;
  if (project.image === 'admin') return <AdminMockup/>;
  return <div className={`web-preview ${project.image}`}><div className="preview-bar"><i/><i/><i/><span>{project.image === 'cv' ? 'cv-studio.app' : 'lovebeats.app'}</span></div>{project.image === 'cv' ? <div className="cv-screen"><b>Build a CV that<br/>opens doors.</b><span/><span/><div className="cv-paper"><i/><i/><i/><i/><i/></div></div> : <div className="love-screen"><small>EMEKA & CHIOMA</small><b>Two hearts.<br/>One beautiful story.</b><span>OUR WEDDING DAY</span></div>}</div>;
}

function App() {
  const [filter, setFilter] = useState('All'); const [mobileOpen, setMobileOpen] = useState(false); const [selected, setSelected] = useState(null);
  const [projects, setProjects] = useState(starterProjects); const [profile, setProfile] = useState(null);
  const heroRef = useRef(null); useSpotlight(heroRef);
  const { progress, scrolled, active } = useScrollState(['home', 'reasons', 'services', 'skills', 'work', 'contact']);
  useEffect(() => { if (isSupabaseConfigured) { Promise.all([listProjects(), getSettings()]).then(([rows, settings]) => { setProjects((rows || []).filter(p => p.published)); setProfile(settings); }).catch(() => {}); } }, []);
  useEffect(() => { document.body.style.overflow = selected || mobileOpen ? 'hidden' : ''; const k = e => e.key === 'Escape' && (setSelected(null), setMobileOpen(false)); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [selected, mobileOpen]);
  const categories = ['All', ...new Set(projects.map(p => p.category).filter(Boolean))];
  const shown = projects.filter(p => filter === 'All' || p.category === filter);
  const closeMenu = () => setMobileOpen(false);
  const email = profile?.email || 'YOUR_EMAIL@example.com';
  const reasons = profile?.reasons_json?.length ? profile.reasons_json : defaultReasons;
  const links = [['home', 'Home'], ['reasons', 'Why me'], ['services', 'Services'], ['skills', 'Skills'], ['work', 'My work']];

  return <>
    <div className="progress" style={{ transform: `scaleX(${progress})` }}/>
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <a className="brand" href="#home" onClick={closeMenu}>PE<span>.</span></a>
      <button className="menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">{mobileOpen ? <X/> : <Menu/>}</button>
      <nav className={mobileOpen ? 'nav-open' : ''}>
        {links.map(([id, label]) => <a key={id} className={active === id ? 'on' : ''} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main id="home">
      <section className="hero" ref={heroRef}>
        <div className="blob b1"/><div className="blob b2"/><div className="blob b3"/><div className="spot"/>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="eyebrow pill rise" style={{ '--i': 0 }}><span className="live-dot"/> {profile?.availability || 'Open to opportunities'}</div>
            <p className="hello rise" style={{ '--i': 1 }}>{profile?.greeting || "Hello, I'm Priscilla"}</p>
            <h1 className="split">{profile?.headline ? <Words text={profile.headline} base={2}/> : <><Words text="I turn ideas into" base={2}/><em className="accent"><Words text="digital experiences." base={5}/></em></>}</h1>
            <p className="hero-lede rise" style={{ '--i': 8 }}>{profile?.introduction || 'I build thoughtful websites, create visual content and provide digital support that helps ideas and people move forward.'}</p>
            <div className="hero-actions rise" style={{ '--i': 9 }}>
              <a className="button button-primary" href="#work"><span>Explore my work</span><ArrowUpRight size={17}/></a>
              <a className="text-link" href="#contact">Get in touch <ArrowRight size={16}/></a>
            </div>
          </div>
          <div className="hero-art rise" style={{ '--i': 4 }}>
            <div className="ring"/>
            <div className="portrait-frame">
              <div className="portrait-placeholder"><span className="portrait-initials">PE</span><img className="portrait-photo" src={profile?.portrait_url || '/assets/portrait.jpg'} alt={profile?.name || 'Priscilla Egberi'} onError={e => { e.currentTarget.style.display = 'none'; }}/></div>
            </div>
            <svg className="badge" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"/></defs><text><textPath href="#circ" textLength="272" lengthAdjust="spacing">WEB • DESIGN • AI VIDEO • SUPPORT • </textPath></text><circle cx="60" cy="60" r="20"/></svg>
            <Sparkles className="badge-star" size={20}/>
            <div className="chip c1"><Code2 size={15}/> Web development</div>
            <div className="chip c2"><Palette size={15}/> Creative design</div>
            <div className="chip c3"><Layers3 size={15}/> Ideas → Impact</div>
          </div>
        </div>
        <a className="scroll-cue" href="#reasons" aria-label="Scroll to explore"><span>Scroll</span><ArrowDown size={15}/></a>
      </section>

      <div className="marquee" aria-hidden="true"><div className="track">{[0, 1].map(k => <div className="set" key={k}>{[...skills, ...skills].map((s, i) => <span key={i}>{s}<b>✦</b></span>)}</div>)}</div></div>

      <section className="reasons section-pad" id="reasons">
        <div className="wrap">
          <Reveal className="section-heading"><p className="kicker">The value I bring</p><h2>Why work <em>with me?</em></h2><p>Good work is more than getting things done. It's bringing the right mix of curiosity, creativity and care.</p></Reveal>
          <div className="reason-grid">
            {reasons.map((r, i) => <Reveal key={i} delay={i * 120} className={`reason-card ${i === 1 ? 'featured' : ''}`}>
              <div className="reason-top"><span>{r.eyebrow || `0${i + 1}`}</span><i>{i === 0 ? <Lightbulb/> : i === 1 ? <Layers3/> : <CalendarCheck/>}</i></div>
              <div className="big-num">0{i + 1}</div>
              <h3>{r.title}</h3><p>{r.description}</p>
            </Reveal>)}
          </div>
        </div>
      </section>

      <section className="services section-pad" id="services">
        <div className="wrap">
          <div className="work-heading">
            <Reveal className="section-heading"><p className="kicker">What I do</p><h2>Services <em>I offer.</em></h2><p>Practical, creative help for people and businesses getting started or growing online.</p></Reveal>
            <Reveal delay={150}><a className="text-link" href="#contact">Start a project <ArrowRight size={16}/></a></Reveal>
          </div>
          <div className="service-grid">
            {services.map((sv, i) => { const Icon = sv.icon; return <Reveal key={sv.title} delay={i * 100} as="a" href="#contact" className={`service-card tone-${sv.tone}`}>
              <span className="service-icon"><Icon/></span>
              <span className="service-no">0{i + 1}</span>
              <h3>{sv.title}</h3>
              <p>{sv.description}</p>
              <div className="service-tags">{sv.tags.map(t => <small key={t}>{t}</small>)}</div>
              <span className="service-arrow"><ArrowUpRight size={18}/></span>
            </Reveal>; })}
          </div>
        </div>
      </section>

      <section className="skills section-pad" id="skills">
        <div className="wrap">
          <Reveal className="section-heading"><p className="kicker">Tools &amp; skills</p><h2>Technologies <em>I use.</em></h2><p>The tools I build with, and the strengths I bring to every project.</p></Reveal>
          <div className="tech-panel">
            <div className="tech-grid">
              {tech.map((t, i) => { const Icon = t.icon; return <Reveal key={t.name} delay={i * 70} className="tech-tile"><span><Icon/></span><div><b>{t.name}</b><small>{t.type}</small></div></Reveal>; })}
            </div>
            <Reveal className="skill-chips" delay={200}>{softSkills.map(k => <span key={k}>{k}</span>)}</Reveal>
          </div>
        </div>
      </section>

      <section className="work section-pad" id="work">
        <div className="wrap">
          <div className="work-heading">
            <Reveal className="section-heading"><p className="kicker">A few things I've made</p><h2>Selected <em>projects.</em></h2><p>A growing collection of digital experiences and creative work.</p></Reveal>
            <Reveal delay={150} className="project-count"><CountUp to={projects.length}/> <small>Project areas</small></Reveal>
          </div>
          <Reveal className="filters" role="group" aria-label="Filter projects">{categories.map(c => <button key={c} className={filter === c ? 'active' : ''} onClick={() => setFilter(c)}>{c}</button>)}</Reveal>
          <div className="project-grid" key={filter}>
            {shown.map((p, index) => <article className={`project-card ${p.image === 'graphics' ? 'wide-card' : ''}`} key={p.id} style={{ '--i': index }}>
              <Tilt>
                <button className="project-open" onClick={() => setSelected(p)} aria-label={`View ${p.title} details`}>
                  <div className="project-visual"><ProjectVisual project={p}/><span className="open-indicator"><ArrowUpRight size={18}/></span></div>
                  <div className="project-info"><div><span className="project-category">{String(index + 1).padStart(2, '0')} — {p.category}</span><h3>{p.title}</h3></div></div>
                  <p className="project-description">{p.description}</p>
                </button>
              </Tilt>
              <div className="project-links">
                {(p.project_url || p.link) && <a className="project-live" href={p.project_url || p.link} target="_blank" rel="noreferrer">{p.linkLabel || 'Visit project'} <ExternalLink size={13}/></a>}
                {p.image === 'graphics' && <button className="project-live" onClick={() => setSelected(p)}>View design gallery <ArrowUpRight size={13}/></button>}
              </div>
            </article>)}
          </div>
          <p className="work-note">Some visuals are initial samples and will be replaced with final project work as the portfolio grows.</p>
        </div>
      </section>
    </main>

    <footer id="contact">
      <div className="blob b4"/><div className="blob b5"/>
      <div className="wrap footer-wrap">
        <Reveal className="footer-main">
          <p className="kicker light">Have a project in mind?</p>
          <h2>Let's make something <em>meaningful.</em></h2>
          <p>I'd love to hear about your ideas, collaborations or opportunities.</p>
          <a className="mail-link" href={`mailto:${email}`}><span>{email}</span><ArrowUpRight size={28}/></a>
        </Reveal>
        <div className="footer-bottom">
          <a className="brand footer-brand" href="#home">PE<span>.</span></a>
          <span>© 2026 Priscilla Egberi</span>
          <div className="socials">
            <a href={profile?.linkedin_url || '#contact'} aria-label="LinkedIn"><Linkedin/></a>
            <a href={profile?.github_url || '#contact'} aria-label="GitHub"><Github/></a>
            <a href={profile?.instagram_url || '#contact'} aria-label="Instagram"><Instagram/></a>
            <a href={`mailto:${email}`} aria-label="Email"><Mail/></a>
          </div>
        </div>
      </div>
    </footer>

    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="project-modal" role="dialog" aria-modal="true" aria-label={selected.title} onClick={e => e.stopPropagation()}>
      <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close"><X/></button>
      <span className="project-category">{selected.category}</span><h2>{selected.title}</h2><p>{selected.description}</p>
      {selected.media_url && selected.media_type === 'video' ? <video controls autoPlay className="modal-video"><source src={selected.media_url}/></video>
        : selected.cover_url || selected.media_url ? <img className="modal-cover" src={selected.cover_url || selected.media_url} alt={selected.title}/>
        : selected.image === 'graphics' ? <div className="modal-gallery">{graphics.map(g => <figure key={g.src}><img src={g.src} alt={g.title}/><figcaption>{g.title}</figcaption></figure>)}</div>
        : selected.image === 'video' ? <video controls autoPlay className="modal-video"><source src="/assets/ai-video.mp4" type="video/mp4"/></video>
        : selected.link ? <a className="button button-primary" href={selected.link} target="_blank" rel="noreferrer"><span>Visit live project</span><ArrowUpRight size={16}/></a>
        : <AdminMockup/>}
    </div></div>}
  </>;
}

const root = createRoot(document.getElementById('root'));
root.render(window.location.pathname.startsWith('/admin') ? <Admin/> : <App/>);
