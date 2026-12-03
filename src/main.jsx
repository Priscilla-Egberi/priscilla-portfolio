import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ArrowRight, Asterisk, Atom, Braces, CalendarCheck, Clapperboard, Cloud, Code2, Database, ExternalLink, Github, Instagram, Layers3, Lightbulb, Linkedin, Mail, Menu, Network, Palette, PenTool, Play, X, Zap } from 'lucide-react';
import './styles.css';
import Admin from './admin/Admin';
import { listProjects, getSettings, isSupabaseConfigured } from './lib/supabase';

/* ---------- content ---------- */
const PORTRAIT = '/assets/portrait-transparent.png';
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
const reasonIcons = [Lightbulb, Layers3, CalendarCheck];
const defaultReasons = [
  { title: 'I turn ideas into reality.', description: 'From an early concept to a working website or digital product, I enjoy making useful ideas tangible.' },
  { title: 'Creativity meets technology.', description: 'I bring together web development, graphic design and AI-powered content to create engaging digital experiences.' },
  { title: 'I value thoughtful execution.', description: "I'm attentive to details, open to learning and intentional about clear communication and organized work." },
];
const services = [
  { icon: Code2, title: 'Web Development', description: 'Responsive, fast websites and web apps, from portfolios and business sites to custom tools like CV Studio.' },
  { icon: PenTool, title: 'Graphic & Logo Design', description: 'Logos, business cards and promotional flyers that give a brand a clear, memorable look.' },
  { icon: Clapperboard, title: 'AI Video Production', description: 'AI-assisted animated scenes and short videos that tell your story in an engaging way.' },
  { icon: CalendarCheck, title: 'Digital Assistance', description: 'Email and calendar management, plus organised workspaces that keep tasks and schedules on track.' },
];
// Edit these lists to match what you actually use. Icons come from lucide-react (imported above).
const tech = [
  { icon: Code2, name: 'HTML & CSS' }, { icon: Braces, name: 'JavaScript' }, { icon: Atom, name: 'React' },
  { icon: Zap, name: 'Vite' }, { icon: Database, name: 'Supabase' }, { icon: Cloud, name: 'Vercel' },
  { icon: Palette, name: 'Graphic design' }, { icon: Network, name: 'Networking' },
];
const softSkills = ['Problem solving', 'Attention to detail', 'Clear communication', 'Fast learner', 'Organised', 'Creative thinking', 'Computer engineering', 'Network security mindset'];
const marqueeItems = ['Web Development', 'Graphic Design', 'AI Video', 'Digital Assistance', 'Logo & Brand Design', 'Problem Solving'];
const nav = [['home', 'Home'], ['services', 'Services'], ['about', 'About'], ['skills', 'Skills'], ['work', 'Projects']];

/* ---------- small helpers ---------- */
function Reveal({ delay = 0, className = '', as: Tag = 'div', children, ...rest }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (!('IntersectionObserver' in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>{children}</Tag>;
}
const Kicker = ({ children, light }) => <p className={`kicker ${light ? 'light' : ''}`}><span />{children}</p>;
const PillButton = ({ href, children, variant = 'brand', ...rest }) => (
  <a href={href} className={`pill-btn ${variant}`} {...rest}>{children}{variant !== 'outline' && <ArrowUpRight />}</a>
);

/* ---------- visuals ---------- */
function AdminMockup() {
  return <div className="mock"><p className="mock-k">This week</p><p className="mock-t">Your week, in focus.</p><div className="mock-stats"><span className="gold"><b>08</b> <small>Emails</small></span><span><b>04</b> <small>Events</small></span></div><ul><li>9:00 AM · Team check-in</li><li>11:30 AM · Project review</li><li>2:00 PM · Follow-up emails</li></ul></div>;
}
function ProjectVisual({ project: p }) {
  if (p.media_url && p.media_type === 'video') return <video className="vis-media" controls preload="metadata" poster={p.cover_url || undefined}><source src={p.media_url}/></video>;
  if (p.cover_url || p.media_url) return <img className="vis-media" src={p.cover_url || p.media_url} alt={p.title} loading="lazy"/>;
  if (p.image === 'graphics') return <div className="vis-gfx">{graphics.slice(0, 4).map(g => <img key={g.src} src={g.src} alt={g.title} loading="lazy"/>)}</div>;
  if (p.image === 'video') return <div className="vis-video"><img src="/assets/ai-video-poster.jpg" alt="AI video still" loading="lazy"/><span className="play"><Play /></span></div>;
  if (p.image === 'admin') return <AdminMockup/>;
  const cv = p.image === 'cv';
  return <div className={`vis-card ${cv ? 'dark' : 'gold'}`}><small>{cv ? 'cv-studio.app' : 'Emeka & Chioma'}</small><p>{cv ? 'Build a CV that opens doors.' : 'Two hearts. One beautiful story.'}</p></div>;
}

/* ---------- page ---------- */
function App() {
  const [open, setOpen] = useState(false); const [filter, setFilter] = useState('All'); const [selected, setSelected] = useState(null);
  const [projects, setProjects] = useState(starterProjects); const [profile, setProfile] = useState(null);
  useEffect(() => { if (isSupabaseConfigured) { Promise.all([listProjects(), getSettings()]).then(([rows, settings]) => { setProjects((rows || []).filter(p => p.published)); setProfile(settings); }).catch(() => {}); } }, []);
  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : '';
    const k = e => { if (e.key === 'Escape') { setSelected(null); setOpen(false); } };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [selected]);

  const categories = ['All', ...new Set(projects.map(p => p.category).filter(Boolean))];
  const shown = projects.filter(p => filter === 'All' || p.category === filter);
  const email = profile?.email || 'YOUR_EMAIL@example.com';
  const name = profile?.name || 'Priscilla Egberi';
  const reasons = profile?.reasons_json?.length ? profile.reasons_json : defaultReasons;
  const portrait = profile?.portrait_url || PORTRAIT;
  const customPortrait = !!profile?.portrait_url;

  return <div className="page">
    {/* Nav */}
    <header className="nav-wrap">
      <div className="nav-bar">
        <a href="#home" className="nav-brand"><span className="nav-logo">PE</span><span>Priscilla<i>.</i></span></a>
        <nav className="nav-links">{nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        <a href="#contact" className="nav-cta">Contact Me</a>
        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
      </div>
      {open && <nav className="nav-drop">{[...nav, ['contact', 'Contact Me']].map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}</nav>}
    </header>

    {/* Hero */}
    <section id="home" className="hero">
      <div className="hero-copy">
        <span className="hello rise" style={{ '--i': 0 }}><i className="c tl"/><i className="c tr"/><i className="c bl"/><i className="c br"/>{profile?.greeting || 'Hello There!'}</span>
        <h1 className="rise" style={{ '--i': 1 }}>{profile?.headline ? profile.headline : <>I'm <b>{name},</b><br/>I turn ideas into<br/>digital experiences.</>}</h1>
        <p className="lede rise" style={{ '--i': 2 }}>{profile?.introduction || 'I build thoughtful websites, create visual content and provide digital support that helps ideas and people move forward.'}</p>
        <div className="hero-actions rise" style={{ '--i': 3 }}><PillButton href="#work">View My Portfolio</PillButton><PillButton href="#contact" variant="outline">Hire Me</PillButton></div>
        {profile?.availability && <p className="avail rise" style={{ '--i': 4 }}><span/>{profile.availability}</p>}
      </div>
      <div className="hero-art rise" style={{ '--i': 2 }}>
        <div className="arch"/>
        <img className={`hero-img ${customPortrait ? 'cover' : ''}`} src={portrait} alt={name} width="1100" height="1375" fetchpriority="high"/>
        <div className="hire-badge">
          <svg viewBox="0 0 100 100" aria-hidden="true"><defs><path id="hb" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"/></defs><text><textPath href="#hb" textLength="218" lengthAdjust="spacing">HIRE ME • HIRE ME • HIRE ME •</textPath></text></svg>
          <a href="#contact" aria-label="Hire me"><ArrowUpRight/></a>
        </div>
        <span className="tag tag-gold">Web Developer</span><span className="tag tag-dark">Creative Designer</span>
      </div>
    </section>

    {/* Marquee */}
    <div className="marquee" aria-hidden="true"><div className="track">{[0, 1].map(k => <div className="set" key={k}>{marqueeItems.map(m => <span key={m}>{m}<Asterisk/></span>)}</div>)}</div></div>

    {/* Services */}
    <section id="services" className="sec wrap">
      <Reveal className="sec-head"><div><Kicker>Services</Kicker><h2><em>Services</em> I Provide</h2></div><PillButton href="#contact">Start a Project</PillButton></Reveal>
      <div className="grid-4">{services.map((s, i) => { const Icon = s.icon; return <Reveal as="a" href="#contact" delay={i * 90} key={s.title} className="svc"><span className="ico"><Icon/></span><h3>{s.title}</h3><p>{s.description}</p><span className="more">Learn more <ArrowRight/></span></Reveal>; })}</div>
    </section>

    {/* About */}
    <section id="about" className="about">
      <div className="about-in wrap">
        <Reveal className="about-pic"><div className="disc"/><img src={customPortrait ? portrait : PORTRAIT} alt={`${name} smiling`} loading="lazy"/><div className="pic-tags">{['Websites', 'Branding', 'AI Video', 'Support'].map((t, i) => <span key={t} className={i % 2 ? 'light' : ''}>{t}</span>)}</div></Reveal>
        <Reveal delay={120}>
          <Kicker light>About Me</Kicker>
          <h2>Why work <em>with me?</em></h2>
          <p className="about-lede">Good work is more than getting things done. It's bringing the right mix of curiosity, creativity and care.</p>
          <div className="reasons">{reasons.map((r, i) => { const Icon = reasonIcons[i % 3]; return <div className="reason" key={i}><span><Icon/></span><div><h3>{r.title}</h3><p>{r.description}</p></div></div>; })}</div>
          <div className="about-cta"><PillButton href="#contact" variant="gold">Let's Talk</PillButton><span className="script">{name}</span></div>
        </Reveal>
      </div>
    </section>

    {/* Skills */}
    <section id="skills" className="sec wrap center">
      <Reveal><div className="kick-c"><Kicker>Tools & Skills</Kicker></div><h2><em>Exploring the Tools</em><br/>Behind My Work</h2></Reveal>
      <div className="grid-8">{tech.map((t, i) => { const Icon = t.icon; return <Reveal key={t.name} delay={i * 60} className="tile"><span className="ico"><Icon/></span><b>{t.name}</b></Reveal>; })}</div>
      <Reveal delay={150} className="chips">{softSkills.map(s => <span key={s}>{s}</span>)}</Reveal>
    </section>

    {/* Work */}
    <section id="work" className="work">
      <div className="wrap sec">
        <Reveal className="sec-head"><div><Kicker>My Portfolio</Kicker><h2>My Latest <em>Projects</em></h2></div>
          <div className="filters" role="group" aria-label="Filter projects">{categories.map(c => <button key={c} className={filter === c ? 'on' : ''} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>)}</div></Reveal>
        <div className="grid-2" key={filter}>
          {shown.map((p, i) => { const href = p.project_url || p.link; return <article className="proj" key={p.id} style={{ '--i': i }}>
            <button className="proj-vis" onClick={() => setSelected(p)} aria-label={`View ${p.title} details`}><ProjectVisual project={p}/></button>
            <span className="cat">{p.category}</span>
            <div className="proj-row"><div><h3>{p.title}</h3><p>{p.description}</p></div>
              {href ? <a className="round" href={href} target="_blank" rel="noreferrer" aria-label={`Visit ${p.title}`}><ExternalLink/></a>
                : <button className="round" onClick={() => setSelected(p)} aria-label={`Open ${p.title}`}><ArrowUpRight/></button>}
            </div>
          </article>; })}
        </div>
        <p className="note">Some visuals are initial samples and will be replaced with final project work as the portfolio grows.</p>
      </div>
    </section>

    {/* Contact */}
    <footer id="contact" className="foot">
      <Reveal className="foot-in wrap">
        <div className="kick-c"><Kicker light>Have a project in mind?</Kicker></div>
        <h2>Let's make something <em>meaningful.</em></h2>
        <p>I'd love to hear about your ideas, collaborations or opportunities.</p>
        <a className="mail" href={`mailto:${email}`}><span>{email}</span><i><ArrowUpRight/></i></a>
      </Reveal>
      <div className="foot-bar"><div className="wrap foot-bar-in"><span>© 2026 {name}</span>
        <div className="socials"><a href={profile?.linkedin_url || '#contact'} aria-label="LinkedIn"><Linkedin/></a><a href={profile?.github_url || '#contact'} aria-label="GitHub"><Github/></a><a href={profile?.instagram_url || '#contact'} aria-label="Instagram"><Instagram/></a><a href={`mailto:${email}`} aria-label="Email"><Mail/></a></div></div></div>
    </footer>

    {/* Modal */}
    {selected && <div className="modal-bg" onClick={() => setSelected(null)}><div className="modal" role="dialog" aria-modal="true" aria-label={selected.title} onClick={e => e.stopPropagation()}>
      <button className="modal-x" onClick={() => setSelected(null)} aria-label="Close"><X/></button>
      <span className="cat">{selected.category}</span><h2>{selected.title}</h2><p>{selected.description}</p>
      <div className="modal-body">
        {selected.media_url && selected.media_type === 'video' ? <video controls autoPlay><source src={selected.media_url}/></video>
          : selected.cover_url || selected.media_url ? <img src={selected.cover_url || selected.media_url} alt={selected.title}/>
          : selected.image === 'graphics' ? <div className="gal">{graphics.map(g => <figure key={g.src}><img src={g.src} alt={g.title}/><figcaption>{g.title}</figcaption></figure>)}</div>
          : selected.image === 'video' ? <video controls autoPlay poster="/assets/ai-video-poster.jpg"><source src="/assets/ai-video.mp4" type="video/mp4"/></video>
          : (selected.project_url || selected.link) ? <PillButton href={selected.project_url || selected.link} target="_blank" rel="noreferrer">Visit live project</PillButton>
          : <div className="mock-wrap"><AdminMockup/></div>}
      </div>
    </div></div>}
  </div>;
}

const root = createRoot(document.getElementById('root'));
root.render(window.location.pathname.startsWith('/admin') ? <Admin/> : <App/>);
