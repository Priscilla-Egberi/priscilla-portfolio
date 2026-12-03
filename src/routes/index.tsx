import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight, ArrowUpRight, Atom, Braces, CalendarCheck, Clapperboard, Cloud, Code2, Database,
  ExternalLink, Github, Instagram, Layers3, Lightbulb, Linkedin, Mail, Menu, Network, Palette,
  PenTool, Play, X, Zap, Asterisk,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import portrait from "@/assets/portrait-transparent.png.asset.json";
import g1 from "@/assets/graphic-01.jpg.asset.json";
import g2 from "@/assets/graphic-02.jpg.asset.json";
import g3 from "@/assets/graphic-03.jpg.asset.json";
import g4 from "@/assets/graphic-04.jpg.asset.json";
import g5 from "@/assets/graphic-05.jpg.asset.json";
import aiVideo from "@/assets/ai-video.mp4.asset.json";
import aiPoster from "@/assets/ai-video-poster.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Priscilla Egberi — Web Developer & Designer" },
      { name: "description", content: "I turn ideas into digital experiences: websites, graphic design, AI video and digital assistance." },
      { property: "og:title", content: "Priscilla Egberi — Web Developer & Designer" },
      { property: "og:description", content: "Websites, graphic design, AI video and digital assistance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "YOUR_EMAIL@example.com";

const graphics = [
  { src: g1.url, title: "Brand identity & business card" },
  { src: g2.url, title: "Business strategy flyer" },
  { src: g3.url, title: "Healthy food flyer" },
  { src: g4.url, title: "Corporate business flyer" },
  { src: g5.url, title: "Minimal business card" },
];

type Project = { id: string; title: string; category: string; description: string; link?: string };
const projects: Project[] = [
  { id: "cv", title: "CV Studio", category: "Web Development", description: "A CV-building experience designed to help users create and preview polished resumes.", link: "https://cv-studio-4we4.vercel.app/" },
  { id: "love", title: "Lovebeats", category: "Web Development", description: "A romantic wedding website concept with a warm, personal digital experience.", link: "https://lovebeats.vercel.app/" },
  { id: "graphics", title: "Graphic Design Collection", category: "Graphic Design", description: "A selection of sample branding, business stationery and promotional flyer designs." },
  { id: "video", title: "AI Video Production", category: "AI Video", description: "An AI-assisted animated scene featuring a young man reading a script." },
  { id: "admin", title: "Email & Calendar Management", category: "Digital Assistance", description: "A sample workspace concept for keeping communication, schedules and tasks organized." },
];

const reasons = [
  { icon: Lightbulb, title: "I turn ideas into reality.", description: "From an early concept to a working website or digital product, I enjoy making useful ideas tangible." },
  { icon: Layers3, title: "Creativity meets technology.", description: "I bring together web development, graphic design and AI-powered content to create engaging digital experiences." },
  { icon: CalendarCheck, title: "I value thoughtful execution.", description: "I'm attentive to details, open to learning and intentional about clear communication and organized work." },
];

const services = [
  { icon: Code2, title: "Web Development", description: "Responsive, fast websites and web apps, from portfolios and business sites to custom tools like CV Studio." },
  { icon: PenTool, title: "Graphic & Logo Design", description: "Logos, business cards and promotional flyers that give a brand a clear, memorable look." },
  { icon: Clapperboard, title: "AI Video Production", description: "AI-assisted animated scenes and short videos that tell your story in an engaging way." },
  { icon: CalendarCheck, title: "Digital Assistance", description: "Email and calendar management, plus organised workspaces that keep tasks and schedules on track." },
];

const tech = [
  { icon: Code2, name: "HTML & CSS" }, { icon: Braces, name: "JavaScript" }, { icon: Atom, name: "React" },
  { icon: Zap, name: "Vite" }, { icon: Database, name: "Supabase" }, { icon: Cloud, name: "Vercel" },
  { icon: Palette, name: "Graphic design" }, { icon: Network, name: "Networking" },
];
const softSkills = ["Problem solving", "Attention to detail", "Clear communication", "Fast learner", "Organised", "Creative thinking", "Computer engineering", "Network security mindset"];
const marquee = ["Web Development", "Graphic Design", "AI Video", "Digital Assistance", "Logo & Brand Design", "Problem Solving"];
const nav = [["home", "Home"], ["services", "Services"], ["about", "About"], ["skills", "Skills"], ["work", "Projects"]] as const;

function Kicker({ children, light }: { children: string; light?: boolean }) {
  return <p className={`flex items-center gap-2 text-sm font-medium ${light ? "text-brand-foreground" : "text-foreground"}`}><span className="h-px w-4 bg-gold" />{children}</p>;
}

function PillButton({ href, children, variant = "brand" }: { href: string; children: string; variant?: "brand" | "outline" | "gold" }) {
  return (
    <Button asChild variant={variant === "outline" ? "portfolio-outline" : variant} className="group h-12 px-6 text-sm font-semibold">
      <a href={href}>{children}{variant !== "outline" && <ArrowUpRight className="transition-transform group-hover:rotate-45" />}</a>
    </Button>
  );
}

function AdminMockup() {
  return (
    <div className="flex h-full flex-col rounded-xl bg-brand p-5 text-brand-foreground">
      <p className="text-xs uppercase tracking-widest opacity-70">This week</p>
      <p className="mt-1 text-lg font-semibold">Your week, in focus.</p>
      <div className="mt-3 flex gap-3">
        <span className="rounded-lg bg-gold px-3 py-2 text-gold-foreground"><b className="text-xl">08</b> <small>Emails</small></span>
        <span className="rounded-lg bg-background/10 px-3 py-2"><b className="text-xl">04</b> <small>Events</small></span>
      </div>
      <ul className="mt-3 space-y-1 text-sm opacity-90">
        <li>9:00 AM · Team check-in</li><li>11:30 AM · Project review</li><li>2:00 PM · Follow-up emails</li>
      </ul>
    </div>
  );
}

function ProjectVisual({ p }: { p: Project }) {
  if (p.id === "graphics") return <div className="grid h-full grid-cols-2 gap-2">{graphics.slice(0, 4).map((g) => <img key={g.src} src={g.src} alt={g.title} loading="lazy" className="h-full w-full rounded-lg object-cover" />)}</div>;
  if (p.id === "video") return <div className="relative h-full"><img src={aiPoster.url} alt="AI video still" loading="lazy" className="h-full w-full rounded-xl object-cover" /><span className="absolute inset-0 grid place-items-center"><span className="grid size-14 place-items-center rounded-full bg-gold text-gold-foreground"><Play className="size-6" /></span></span></div>;
  if (p.id === "admin") return <AdminMockup />;
  const cv = p.id === "cv";
  return (
    <div className={`flex h-full flex-col justify-center rounded-xl p-6 ${cv ? "bg-brand text-brand-foreground" : "bg-gold text-gold-foreground"}`}>
      <small className="text-xs uppercase tracking-widest opacity-70">{cv ? "cv-studio.app" : "Emeka & Chioma"}</small>
      <p className="mt-2 text-2xl font-semibold leading-tight">{cv ? "Build a CV that opens doors." : "Two hearts. One beautiful story."}</p>
    </div>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setSelected(null); setOpen(false); } };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const shown = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <div className="overflow-x-clip font-sans">
      {/* Nav */}
      <header className="sticky top-4 z-40 mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between rounded-full bg-brand py-2 pl-2 pr-2 text-brand-foreground shadow-lg">
          <a href="#home" className="flex items-center gap-2 font-semibold">
            <span className="grid size-9 place-items-center rounded-full bg-gold text-sm font-bold text-gold-foreground">PE</span>
            <span className="text-lg">Priscilla<span className="text-gold">.</span></span>
          </a>
          <nav className="hidden gap-7 text-sm md:flex">
            {nav.map(([id, label]) => <a key={id} href={`#${id}`} className="opacity-85 transition hover:text-gold hover:opacity-100">{label}</a>)}
          </nav>
          <a href="#contact" className="hidden rounded-full bg-background px-5 py-2 text-sm font-semibold text-foreground md:inline-block">Contact Me</a>
          <Button variant="ghost" onClick={() => setOpen(!open)} aria-label="Toggle navigation" className="grid size-9 place-items-center rounded-full bg-background/10 md:hidden">{open ? <X className="size-5" /> : <Menu className="size-5" />}</Button>
        </div>
        {open && (
          <nav className="mt-2 flex flex-col rounded-lg bg-brand p-4 text-brand-foreground md:hidden">
            {[...nav, ["contact", "Contact Me"] as const].map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="rounded-full px-4 py-2 hover:bg-background/10">{label}</a>)}
          </nav>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-10 pt-16 md:grid-cols-2 md:pt-20">
        <div className="order-2 md:order-1">
          <span className="relative inline-block border border-primary/30 bg-secondary px-3 py-1 text-brand text-sm">
            {["-left-1 -top-1", "-right-1 -top-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((c) => <i key={c} className={`absolute size-2 bg-gold ${c}`} />)}
            Hello There!
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.15] md:text-5xl">
            I'm <span className="text-primary">Priscilla Egberi,</span><br />
            I turn ideas into<br />digital experiences.
          </h1>
          <p className="mt-6 max-w-md text-muted-foreground">I build thoughtful websites, create visual content and provide digital support that helps ideas and people move forward.</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <PillButton href="#work">View My Portfolio</PillButton>
            <PillButton href="#contact" variant="outline">Hire Me</PillButton>
          </div>
        </div>
        <div className="relative order-1 mx-auto w-full max-w-md md:order-2">
          <div className="absolute inset-x-6 bottom-0 top-16 rounded-t-full border-2 border-gold bg-secondary" />
          <img src={portrait.url} alt="Priscilla Egberi" fetchPriority="high" width={1558} height={1948} className="relative z-10 mx-auto aspect-[4/5] w-full object-contain object-bottom" />
          <div className="absolute -right-2 top-10 z-20 grid size-24 place-items-center rounded-full bg-brand text-brand-foreground">
            <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow" aria-hidden="true">
              <defs><path id="c" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" /></defs>
              <text className="fill-current text-[11px] font-semibold tracking-[3px]"><textPath href="#c">HIRE ME • HIRE ME • HIRE ME •</textPath></text>
            </svg>
            <a href="#contact" aria-label="Hire me" className="grid size-9 place-items-center rounded-full bg-gold text-gold-foreground"><ArrowUpRight className="size-4" /></a>
          </div>
          <span className="absolute bottom-24 right-0 z-20 rounded-full bg-gold px-4 py-2 text-sm font-medium text-gold-foreground shadow">Web Developer</span>
          <span className="absolute bottom-10 left-0 z-20 rounded-full bg-brand px-4 py-2 text-sm font-medium text-brand-foreground shadow">Creative Designer</span>
        </div>
      </section>

      {/* Marquee */}
      <div className="relative -rotate-1 overflow-hidden border-b-4 border-gold bg-primary py-5 text-primary-foreground" aria-hidden="true">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0">
              {marquee.map((m) => <span key={m} className="flex items-center gap-8 px-8 text-2xl font-semibold whitespace-nowrap">{m}<Asterisk className="size-7" /></span>)}
            </div>
          ))}
        </div>
      </div>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><Kicker>Services</Kicker><h2 className="mt-2 text-4xl font-semibold"><span className="font-light text-primary">Services</span> I Provide</h2></div>
          <PillButton href="#contact">Start a Project</PillButton>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <a key={s.title} href="#contact" className="group rounded-lg border border-border bg-surface p-6 transition hover:-translate-y-1 hover:bg-brand hover:text-brand-foreground">
              <span className="grid size-14 place-items-center rounded-full bg-background text-brand shadow-sm"><s.icon className="size-6" /></span>
              <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground group-hover:text-brand-foreground/80">{s.description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium">Learn more <ArrowRight className="size-4 text-gold" /></span>
            </a>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-brand text-brand-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-2">
          <div className="relative mx-auto aspect-square w-full max-w-sm">
            <div className="absolute inset-0 rounded-full bg-gold" />
            <img src={portrait.url} alt="Priscilla smiling" loading="lazy" className="absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] rounded-full object-cover object-top" />
            <div className="absolute -bottom-4 left-1/2 flex w-max -translate-x-1/2 flex-wrap justify-center gap-2">
              {["Websites", "Branding", "AI Video", "Support"].map((t, i) => <span key={t} className={`rounded-full px-3 py-1 text-xs font-semibold ${i % 2 ? "bg-background text-foreground" : "bg-gold text-gold-foreground"}`}>{t}</span>)}
            </div>
          </div>
          <div>
            <Kicker light>About Me</Kicker>
            <h2 className="mt-2 text-4xl font-semibold">Why work <span className="font-light text-gold">with me?</span></h2>
            <p className="mt-4 opacity-80">Good work is more than getting things done. It's bringing the right mix of curiosity, creativity and care.</p>
            <div className="mt-8 space-y-5">
              {reasons.map((r) => (
                <div key={r.title} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold text-gold-foreground"><r.icon className="size-5" /></span>
                  <div><h3 className="font-semibold">{r.title}</h3><p className="text-sm opacity-75">{r.description}</p></div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <PillButton href="#contact" variant="gold">Let's Talk</PillButton>
              <span className="font-script text-4xl text-gold">Priscilla Egberi</span>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="mx-auto max-w-6xl px-6 py-24 text-center">
        <div className="flex justify-center"><Kicker>Tools & Skills</Kicker></div>
        <h2 className="mt-2 text-4xl font-semibold"><span className="font-light text-primary">Exploring the Tools</span><br />Behind My Work</h2>
        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-4 lg:grid-cols-8">
          {tech.map((t) => (
            <div key={t.name} className="flex flex-col items-center gap-3 rounded-lg border border-border bg-surface px-3 py-6 transition hover:bg-gold">
              <span className="grid size-14 place-items-center rounded-full bg-background text-brand shadow-sm"><t.icon className="size-6" /></span>
              <span className="text-sm font-medium">{t.name}</span>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {softSkills.map((s) => <span key={s} className="rounded-full border border-border px-4 py-2 text-sm">{s}</span>)}
        </div>
      </section>

      {/* Work */}
      <section id="work" className="bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div><Kicker>My Portfolio</Kicker><h2 className="mt-2 text-4xl font-semibold">My Latest <span className="font-light text-primary">Projects</span></h2></div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
              {categories.map((c) => <Button variant="ghost" key={c} onClick={() => setFilter(c)} aria-pressed={filter === c} className={`rounded-full px-4 py-2 text-sm font-medium transition ${filter === c ? "bg-brand text-brand-foreground" : "bg-background hover:bg-gold"}`}>{c}</Button>)}
            </div>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {shown.map((p) => (
              <article key={p.id} className="rounded-lg bg-background p-4 shadow-sm">
                <Button variant="ghost" onClick={() => setSelected(p)} className="block h-60 w-full whitespace-normal p-0 text-left hover:bg-transparent" aria-label={`View ${p.title} details`}><ProjectVisual p={p} /></Button>
                <div className="mt-4 flex flex-wrap gap-2"><span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold text-gold-foreground">{p.category}</span></div>
                <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                  <div className="min-w-0"><h3 className="text-lg font-semibold">{p.title}</h3><p className="mt-1 text-sm text-muted-foreground">{p.description}</p></div>
                  {p.link ? (
                    <a href={p.link} target="_blank" rel="noreferrer" aria-label={`Visit ${p.title}`} className="grid size-10 shrink-0 place-items-center rounded-full bg-brand text-brand-foreground"><ExternalLink className="size-4" /></a>
                  ) : (
                    <Button variant="ghost" onClick={() => setSelected(p)} aria-label={`Open ${p.title}`} className="grid size-10 shrink-0 place-items-center rounded-full bg-brand text-brand-foreground"><ArrowUpRight className="size-4" /></Button>
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-muted-foreground">Some visuals are initial samples and will be replaced with final project work as the portfolio grows.</p>
        </div>
      </section>

      {/* Contact */}
      <footer id="contact" className="bg-brand text-brand-foreground">
        <div className="mx-auto max-w-6xl px-6 py-24 text-center">
          <div className="flex justify-center"><Kicker light>Have a project in mind?</Kicker></div>
          <h2 className="mt-3 text-4xl font-semibold md:text-5xl">Let's make something <span className="font-light text-gold">meaningful.</span></h2>
          <p className="mx-auto mt-4 max-w-md opacity-80">I'd love to hear about your ideas, collaborations or opportunities.</p>
          <a href={`mailto:${EMAIL}`} className="mt-8 inline-flex max-w-full items-center gap-3 rounded-full bg-gold py-2 pl-6 pr-2 font-semibold text-gold-foreground">
            <span className="min-w-0 break-all">{EMAIL}</span><span className="grid size-10 shrink-0 place-items-center rounded-full bg-background"><ArrowUpRight className="size-4" /></span>
          </a>
        </div>
        <div className="border-t border-brand-foreground/15">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm">
            <span>© 2026 Priscilla Egberi</span>
            <div className="flex gap-2">
              {[[Linkedin, "LinkedIn"], [Github, "GitHub"], [Instagram, "Instagram"]].map(([I, l]) => { const Icon = I as typeof Mail; return <a key={l as string} href="#contact" aria-label={l as string} className="grid size-9 place-items-center rounded-full bg-gold text-gold-foreground"><Icon className="size-4" /></a>; })}
              <a href={`mailto:${EMAIL}`} aria-label="Email" className="grid size-9 place-items-center rounded-full bg-gold text-gold-foreground"><Mail className="size-4" /></a>
            </div>
          </div>
        </div>
      </footer>

      {selected && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/60 p-4" onClick={() => setSelected(null)}>
          <div role="dialog" aria-modal="true" aria-label={selected.title} onClick={(e) => e.stopPropagation()} className="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-lg bg-background p-6">
            <Button variant="ghost" onClick={() => setSelected(null)} aria-label="Close" className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-surface"><X className="size-4" /></Button>
            <span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold text-gold-foreground">{selected.category}</span>
            <h2 className="mt-3 text-2xl font-semibold">{selected.title}</h2>
            <p className="mt-2 text-muted-foreground">{selected.description}</p>
            <div className="mt-5">
              {selected.id === "graphics" ? (
                <div className="grid gap-4 sm:grid-cols-2">{graphics.map((g) => <figure key={g.src}><img src={g.src} alt={g.title} className="w-full rounded-xl" /><figcaption className="mt-1 text-sm text-muted-foreground">{g.title}</figcaption></figure>)}</div>
              ) : selected.id === "video" ? (
                <video controls autoPlay poster={aiPoster.url} className="w-full rounded-xl"><source src={aiVideo.url} type="video/mp4" /></video>
              ) : selected.link ? (
                <PillButton href={selected.link}>Visit live project</PillButton>
              ) : (
                <div className="h-64"><AdminMockup /></div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
