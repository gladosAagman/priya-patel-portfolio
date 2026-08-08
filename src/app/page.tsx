"use client";

import { lazy, Suspense, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, Download, Linkedin, Mail, Menu, X } from "lucide-react";
import { ClientOnly } from "@/components/ClientOnly";
import { Reveal } from "@/components/motion-primitives";
import { ThemeToggle } from "@/components/ThemeToggle";
import { PrismaHero } from "@/components/ui/prisma-hero";
import {
  About,
  Skills,
  Experience,
  Projects,
  EducationAndCerts,
  Contact,
  RESUME_URL,
  EMAIL,
  LINKEDIN,
} from "@/components/Sections";
import { Services, Process, Principles } from "@/components/Sections";
const photo = { url: "/images/payal.jpg" };
const showreelImg = "/images/showreel.webp";

const ScrollExpand = lazy(() => import("@/components/reactbits/ScrollExpand.jsx"));

const DESCRIPTION =
  "Portfolio of Payal Patel — Electronics & Communication Engineer and API Process Executive building embedded, IoT and backend-integrated systems in Jabalpur, India.";


const NAV = [
  { label: "Profile", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex flex-col items-center px-4 pt-4"
    >
      <nav className="glass-panel flex max-w-[calc(100vw-2rem)] items-center gap-1 rounded-full px-2 py-2 backdrop-blur-xl">
        <a href="#" className="flex min-w-0 items-center gap-2 pl-1 pr-2 sm:pr-3" aria-label="Payal Patel — home">
          <img
            src={photo.url}
            alt="Payal Patel"
            width={64}
            height={64}
            className="h-8 w-8 shrink-0 rounded-full object-cover ring-1 ring-border"
          />
          <span className="hidden truncate font-display text-sm font-semibold tracking-tight sm:inline">
            Payal Patel
          </span>
        </a>
        <div className="hidden items-center md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
        </div>
        <a
          href={RESUME_URL}
          download="Payal-Patel-Resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="ml-1 shrink-0 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
        >
          Resume
        </a>
        <ThemeToggle />
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="ml-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-foreground md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="glass-panel mt-2 w-full max-w-[calc(100vw-2rem)] rounded-2xl p-2 backdrop-blur-xl md:hidden"
          >
            <div className="grid grid-cols-2 gap-1">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {n.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}


function ShowreelSection() {
  return (
    <section id="showreel" className="relative">
      <ClientOnly
        fallback={
          <div className="mx-auto my-16 aspect-[16/9] w-[min(90vw,900px)] overflow-hidden rounded-3xl">
            <img src={showreelImg} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </div>
        }
      >
        <Suspense fallback={null}>
          <ScrollExpand
            src={showreelImg}
            alt="Close-up of a microcontroller circuit board"
            title="Hardware to API"
            scrollHint="Scroll"
            useWindowScroll
            startWidth={38}
            startHeight={56}
            startRadius={28}
            mediaZoom={1.3}
            scrollDistance={1.1}
            holdDistance={0.3}
          >
            <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
              Built end to end
            </h2>
            <p className="mt-4 max-w-xl text-base text-white/80">
              From soldering embedded boards to keeping card-issuing APIs accurate in production —
              the same attention to detail on both sides.
            </p>
          </ScrollExpand>
        </Suspense>
      </ClientOnly>
    </section>
  );
}

function SiteFooter() {
  const year = new Date().getFullYear();
  const services = [
    "Web development",
    "3D & motion web",
    "Google Business Profile",
    "Business automation",
    "Embedded & IoT",
  ];

  return (
    <footer className="relative overflow-hidden border-t border-border">
      {/* soft top glow */}
      <div className="pointer-events-none absolute inset-x-0 -top-32 h-64 bg-[radial-gradient(ellipse_at_50%_100%,color-mix(in_oklab,var(--color-primary)_22%,transparent),transparent_70%)]" />

      <div className="relative mx-auto max-w-6xl px-5 pt-16 sm:px-6 sm:pt-20">
        {/* CTA band */}
        <Reveal>
          <div className="gradient-border glass-panel flex flex-col gap-6 rounded-3xl p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-accent">
                Open to work &amp; freelance
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                Have a project in mind? <span className="text-gradient">Let&apos;s build it.</span>
              </h2>
              <p className="mt-3 max-w-xl text-sm text-muted-foreground">
                Websites, business automation and API workflows — usually replying within a day.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="glow-primary group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
              >
                <Mail className="h-4 w-4" /> Email me
              </a>
              <a
                href={RESUME_URL}
                download="Payal-Patel-Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-primary/60"
              >
                <Download className="h-4 w-4 text-accent" /> Résumé
              </a>
            </div>
          </div>
        </Reveal>

        {/* Columns */}
        <div className="mt-14 grid gap-10 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <Reveal>
            <div className="flex items-center gap-3">
              <img
                src={photo.url}
                alt="Payal Patel"
                width={80}
                height={80}
                className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-border"
              />
              <div className="min-w-0">
                <p className="truncate font-display text-base font-bold">Payal Patel</p>
                <p className="truncate font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  Developer · API Support
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Building fast, animated websites and dependable backend workflows from Jabalpur,
              India.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[
                { icon: Mail, href: `mailto:${EMAIL}`, label: "Email" },
                { icon: Linkedin, href: LINKEDIN, label: "LinkedIn" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              Navigate
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="story-link text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              What I do
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="break-all text-muted-foreground transition-colors hover:text-foreground"
                >
                  {EMAIL}
                </a>
              </li>
              <li className="text-muted-foreground">Jabalpur, Madhya Pradesh</li>
              <li className="text-muted-foreground">Mon – Sat, 10:00 – 19:00 IST</li>
            </ul>
          </Reveal>
        </div>

        {/* Wordmark */}
        <Reveal>
          <div className="@container mt-14">
            <p
              aria-hidden="true"
              className="select-none whitespace-nowrap bg-[linear-gradient(180deg,color-mix(in_oklab,var(--color-foreground)_28%,transparent),transparent_92%)] bg-clip-text text-center font-display text-[15cqw] font-extrabold leading-[0.9] tracking-tighter text-transparent"
            >
              PAYAL PATEL
            </p>
          </div>
        </Reveal>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border py-8 sm:flex-row">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
            © {year} Payal Patel
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function IndexPage() {
  return (
    <main className="relative">
      <Nav />
      <PrismaHero />
      <div className="aurora-surface grain">
        <About />
        <Services />
        <Skills />
        <Process />
        <Experience />
        <Projects />
        <ShowreelSection />
        <Principles />
        <EducationAndCerts />
        <Contact />
        <SiteFooter />
      </div>
    </main>
  );
}

export default IndexPage;
