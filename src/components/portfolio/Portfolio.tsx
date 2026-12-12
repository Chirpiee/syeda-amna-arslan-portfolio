import { useEffect, useState } from "react";
import { Menu, X, Shield, GraduationCap, BookOpen, Github, Linkedin, Mail, ArrowRight, ArrowUp, Radar, Lock } from "lucide-react";
import { profile, navItems, interests, skills, learning, projects } from "./data";

const sectionPad = "py-20 sm:py-24";

function Section({ id, title, eyebrow, children, muted }: { id: string; title: string; eyebrow: string; children: React.ReactNode; muted?: boolean }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={muted ? `${sectionPad} bg-secondary/60` : sectionPad}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="font-display text-sm font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
        <h2 id={`${id}-title`} className="mt-2 font-display text-3xl font-bold sm:text-4xl">{title}</h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-navy-foreground/10 bg-navy/95 text-navy-foreground backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="flex items-center gap-2 font-display text-lg font-bold">
          <Shield className="h-5 w-5 text-accent" aria-hidden /> Syeda Amna
        </a>
        <ul className="hidden gap-1 lg:flex">
          {navItems.map((n) => (
            <li key={n.id}><a href={`#${n.id}`} className="rounded-md px-3 py-2 text-sm text-navy-foreground/80 transition-colors hover:bg-navy-foreground/10 hover:text-navy-foreground">{n.label}</a></li>
          ))}
        </ul>
        <button type="button" aria-controls="mobile-menu" className="rounded-md p-2 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-navy-foreground/10 px-5 pb-4 lg:hidden">
          {navItems.map((n) => (
            <li key={n.id}><a href={`#${n.id}`} onClick={() => setOpen(false)} className="block rounded-md px-3 py-3 text-navy-foreground/90 hover:bg-navy-foreground/10">{n.label}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}

const BACK_TO_TOP_AFTER = 400;

function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > BACK_TO_TOP_AFTER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      className={`fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full border border-border bg-primary text-primary-foreground shadow-lg transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:bottom-8 sm:right-8 ${show ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"}`}
    >
      <ArrowUp className="h-5 w-5" aria-hidden />
    </button>
  );
}

const card = "rounded-xl border border-border bg-card p-6 shadow-sm";

export function Portfolio() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground">Skip to content</a>
      <Header />
      <main id="main" className="overflow-x-clip">
        <section id="home" aria-labelledby="home-title" className="bg-navy text-navy-foreground">
          <div className={`mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 md:grid-cols-[1.4fr_1fr] ${sectionPad}`}>
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-3 py-1 text-sm text-accent">
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden /> {profile.program} · {profile.semester}
              </p>
              <h1 id="home-title" className="mt-6 font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Hi, I'm <span className="text-accent">{profile.name}</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-navy-foreground/80">{profile.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 font-medium text-accent-foreground transition-opacity hover:opacity-90">View projects <ArrowRight className="h-4 w-4" aria-hidden /></a>
                <a href="#contact" className="inline-flex items-center rounded-md border border-navy-foreground/30 px-5 py-3 font-medium hover:bg-navy-foreground/10">Get in touch</a>
              </div>
            </div>
            <div className="hidden justify-center md:flex" aria-hidden>
              <div className="relative grid h-64 w-64 place-items-center rounded-full border border-accent/30">
                <div className="absolute inset-6 rounded-full border border-navy-foreground/15" />
                <div className="absolute inset-14 rounded-full border border-navy-foreground/10" />
                <Shield className="h-20 w-20 text-accent" strokeWidth={1.25} />
              </div>
            </div>
          </div>
        </section>

        <Section id="about" eyebrow="Who I am" title="About Me">
          <div className="grid gap-8 md:grid-cols-[1.5fr_1fr]">
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>I'm a first-semester BS Cyber Security student building a strong foundation in how digital systems work and how to keep them secure. I enjoy turning ideas into project concepts that solve real security problems.</p>
              <p>Outside the classroom, I value creativity and discipline in equal measure — from the focus of calligraphy to the teamwork of sports.</p>
            </div>
            <div className={card}>
              <h3 className="font-display text-lg font-semibold">Interests</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {interests.map((i) => <li key={i} className="rounded-full bg-secondary px-3 py-1.5 text-sm text-secondary-foreground">{i}</li>)}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="education" eyebrow="Academic path" title="Education" muted>
          <ol className="relative border-l-2 border-primary/30 pl-8">
            <li className="relative">
              <span className="absolute -left-[2.6rem] grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground"><GraduationCap className="h-4 w-4" aria-hidden /></span>
              <div className={card}>
                <p className="text-sm font-medium text-primary">[September 2026] – Present</p>
                <h3 className="mt-1 font-display text-xl font-semibold">{profile.program}</h3>
                <p className="text-muted-foreground">{profile.university} · {profile.semester}</p>
              </div>
            </li>
            <li className="relative mt-6">
              <span className="absolute -left-[2.6rem] grid h-8 w-8 place-items-center rounded-full bg-secondary text-secondary-foreground ring-2 ring-primary/30"><BookOpen className="h-4 w-4" aria-hidden /></span>
              <div className={card}>
                <p className="text-sm font-medium text-primary">[2024-2026]</p>
                <h3 className="mt-1 font-display text-xl font-semibold">FSC (ICS)</h3>
                <p className="text-muted-foreground">Scienta Vision College</p>
              </div>
            </li>
          </ol>
        </Section>

        <Section id="skills" eyebrow="Currently learning" title="Technical Skills">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((s) => (
              <div key={s.name} className={`${card} border-t-4 border-t-primary`}>
                <h3 className="font-display font-semibold">{s.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.note}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-xl bg-secondary/60 p-6">
            <h3 className="font-display font-semibold">Core coursework I'm exploring</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {learning.map((l) => <li key={l} className="rounded-md border border-border bg-card px-3 py-1.5 text-sm">{l}</li>)}
            </ul>
          </div>
        </Section>

        <Section id="projects" eyebrow="What I'm building" title="Projects" muted>
          <div className="grid items-stretch gap-6 md:grid-cols-2">
            {projects.map((p, i) => {
              const Icon = i === 0 ? Radar : Lock;
              return (
                <article key={p.title} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:border-accent hover:shadow-xl hover:ring-2 hover:ring-accent/25">
                  <div className="flex items-center gap-4 bg-navy p-6 text-navy-foreground">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent"><Icon className="h-6 w-6" aria-hidden /></span>
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl font-bold">{p.title}</h3>
                      <p className="text-sm text-navy-foreground/70">{p.tagline}</p>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="leading-relaxed text-muted-foreground">{p.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {p.tags.map((t) => <li key={t} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">{t}</li>)}
                    </ul>
                    <p className="mt-auto pt-6 text-sm text-muted-foreground">Status: {i === 0 ? "Completed" : "In progress"}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </Section>

        <Section id="contact" eyebrow="Say hello" title="Contact" muted>
          <p className="max-w-2xl text-lg text-muted-foreground">Open to connecting with instructors, classmates and internship reviewers. Reach out through any of the channels below.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { icon: Mail, label: "Email", value: "Syedaamna338@gmail.com", href: "mailto:Syedaamna338@gmail.com" },
              { icon: Linkedin, label: "LinkedIn", value: "https://www.linkedin.com/in/syeda-amna-6121653ab?utm_source=share_via&utm_content=profile&utm_medium=member_android", href: "https://www.linkedin.com/in/syeda-amna-6121653ab?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
              { icon: Github, label: "GitHub", value: "https://github.com/Chirpiee", href: "https://github.com/Chirpiee" },
            ].map(({ icon: Icon, label, value, href }) => (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={`${card} flex min-w-0 items-center gap-4 transition-colors hover:border-primary`}>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground"><Icon className="h-5 w-5" aria-hidden /></span>
                <span className="min-w-0"><span className="block font-semibold">{label}</span><span className="block truncate text-sm text-muted-foreground">{value}</span></span>
              </a>
            ))}
          </div>
        </Section>
      </main>
      <BackToTop />
      <footer className="bg-navy py-8 text-center text-sm text-navy-foreground/70">
        © {new Date().getFullYear()} {profile.name} · {profile.program} · <a href="#home" className="underline-offset-4 hover:underline">Back to top</a>
      </footer>
    </>
  );
}
