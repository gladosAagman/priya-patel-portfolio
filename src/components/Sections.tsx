"use client";

import { motion } from "motion/react";
import { Reveal, TiltCard } from "./motion-primitives";
import {
  Cpu,
  Radio,
  Workflow,
  ShieldCheck,
  Code2,
  Database,
  Download,
  GraduationCap,
  Award,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Globe,
  MapPinned,
  Bot,
  Handshake,
} from "lucide-react";
import {
  Layout,
  Search,
  Sparkles,
  Rocket,
  MessagesSquare,
  PenTool,
  Wrench,
  LifeBuoy,
  Quote,
} from "lucide-react";
import ScrollStack, { ScrollStackItem } from "@/components/reactbits/ScrollStack.jsx";
import LogoLoop from "@/components/reactbits/LogoLoop.jsx";
const skillWeb = "/images/skill-web.webp";
const skill3d = "/images/skill-3d.webp";
const skillGmb = "/images/skill-gmb.webp";
const skillAutomation = "/images/skill-automation.webp";
const skillOnboarding = "/images/skill-onboarding.webp";
const skillProgramming = "/images/skill-programming.webp";
const skillEngineering = "/images/skill-engineering.webp";
const skillOperations = "/images/skill-operations.webp";
const skillData = "/images/skill-data.webp";
const skillSoft = "/images/skill-soft.webp";
const skillLanguages = "/images/skill-languages.webp";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiPython,
  SiCplusplus,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiGit,
  SiGithub,
  SiThreedotjs,
  SiFigma,
  SiVercel,
  SiGoogleanalytics,
  SiGooglegemini,
  SiZapier,
  SiN8N,
  SiWordpress,
  SiArduino,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
const resumeAsset = { url: "/Payal_Patel_Resume.pdf" };

export const LINKEDIN = "https://www.linkedin.com/in/payalpatel-5b7934302";
export const EMAIL = "payalpatel222002@gmail.com";
export const PHONE = "+91 8103948914";
export const RESUME_URL = resumeAsset.url;

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <Reveal className="mb-12">
      <p className="font-mono text-xs uppercase tracking-[0.35em] text-accent">{kicker}</p>
      <h2 className="mt-3 text-3xl font-bold text-gradient sm:text-5xl">{title}</h2>
    </Reveal>
  );
}

export function About() {
  const stats = [
    { k: "1+", v: "Years in API operations" },
    { k: "100%", v: "Process compliance" },
    { k: "3", v: "Embedded systems built" },
    { k: "2025", v: "B.Tech ECE graduate" },
  ];
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-20 sm:px-6 sm:py-28">
      <SectionHeading kicker="Profile" title="About me" />
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <p className="text-lg leading-relaxed text-muted-foreground">
            I'm <span className="text-foreground">Payal Patel</span>, an Electronics &
            Communication Engineer from Jabalpur. At MBGCART I handle{" "}
            <span className="text-primary">API process operations</span> — tracking live workflows,
            fixing escalations before the SLA runs out and keeping the data clean.
          </p>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            Alongside that I build for the web — <span className="text-accent">websites</span> in
            HTML, CSS, JavaScript and React with 3D and animated backgrounds, plus{" "}
            <span className="text-accent">Google Business Profile setup</span>, business account
            automation and client onboarding so small businesses actually get found and stay
            organised.
          </p>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            And I still build hardware: battery monitoring, sensor-driven street lighting, a
            GPS/GSM safety device — mostly C/C++, Python and Verilog. Graduated in 2025 and looking
            for work where I can keep doing all of it.
          </p>
        </Reveal>
        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.k} delay={i * 0.08}>
              <TiltCard className="glass-panel h-full rounded-2xl p-5">
                <div className="font-display text-3xl font-bold text-primary">{s.k}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.v}</div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const skillGroups = [
  {
    icon: Code2,
    title: "Web Development",
    image: skillWeb,
    items: [
      "HTML5 & semantic markup",
      "CSS3, Tailwind, responsive layouts",
      "JavaScript (ES6+)",
      "React & component UI",
      "Landing pages & portfolios",
    ],
  },
  {
    icon: Globe,
    title: "3D & Motion on the Web",
    image: skill3d,
    items: [
      "Three.js / WebGL backgrounds",
      "Floating & parallax scenes",
      "Scroll and text animations",
      "Performance-friendly effects",
    ],
  },
  {
    icon: MapPinned,
    title: "Google Business Profile (GMB)",
    image: skillGmb,
    items: [
      "Profile setup & verification",
      "Categories, services & hours",
      "Photos, posts & Q&A",
      "Reviews & reply workflows",
      "Local SEO & Maps ranking",
      "Insights reporting",
    ],
  },
  {
    icon: Bot,
    title: "Business Automation",
    image: skillAutomation,
    items: [
      "Account & workflow setup",
      "Lead capture to WhatsApp/Email",
      "Zapier / n8n automations",
      "Google Sheets & CRM sync",
      "Auto reminders & follow-ups",
      "API integrations",
    ],
  },
  {
    icon: Handshake,
    title: "Client Onboardings",
    image: skillOnboarding,
    items: [
      "Discovery & requirement mapping",
      "Account access & handover docs",
      "Setup, testing & go-live",
      "Training and ongoing support",
    ],
  },
  {
    icon: Code2,
    title: "Programming",
    image: skillProgramming,
    items: ["Python", "C / C++", "Java (Basic)", "JavaScript", "Verilog HDL"],
  },
  {
    icon: Cpu,
    title: "Core Engineering",
    image: skillEngineering,
    items: ["Embedded Systems", "IoT", "Digital Electronics", "Robotics Training"],
  },
  {
    icon: Workflow,
    title: "Operations",
    image: skillOperations,
    items: ["API Operations", "System Integration", "Workflow Monitoring", "SLA Resolution"],
  },
  {
    icon: Database,
    title: "Data & Tools",
    image: skillData,
    items: ["Data Management", "MS Excel / Word", "Documentation", "Reporting"],
  },
  {
    icon: ShieldCheck,
    title: "Soft Skills",
    image: skillSoft,
    items: ["Problem Solving", "Analytical Thinking", "Team Management", "Communication"],
  },
  {
    icon: Radio,
    title: "Languages",
    image: skillLanguages,
    items: ["English — Fluent", "Hindi — Native"],
  },
];

const techLogos = [
  { node: <SiHtml5 />, title: "HTML5" },
  { node: <SiCss />, title: "CSS3" },
  { node: <SiJavascript />, title: "JavaScript" },
  { node: <SiReact />, title: "React" },
  { node: <SiTailwindcss />, title: "Tailwind CSS" },
  { node: <SiThreedotjs />, title: "Three.js" },
  { node: <SiNodedotjs />, title: "Node.js" },
  { node: <SiPython />, title: "Python" },
  { node: <SiCplusplus />, title: "C++" },
  { node: <FaJava />, title: "Java" },
  { node: <SiArduino />, title: "Arduino" },
  { node: <SiGit />, title: "Git" },
  { node: <SiGithub />, title: "GitHub" },
  { node: <SiFigma />, title: "Figma" },
  { node: <SiWordpress />, title: "WordPress" },
  { node: <SiZapier />, title: "Zapier" },
  { node: <SiN8N />, title: "n8n" },
  { node: <SiGoogleanalytics />, title: "Google Analytics" },
  { node: <SiGooglegemini />, title: "AI tooling" },
  { node: <SiVercel />, title: "Vercel" },
];

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-20 sm:px-6 sm:py-28">
      <SectionHeading kicker="Skills" title="What I work with" />
      <Reveal className="mb-12">
        <div className="glass-panel rounded-2xl px-4 py-6">
          <LogoLoop
            logos={techLogos}
            speed={70}
            direction="left"
            logoHeight={34}
            gap={56}
            hoverSpeed={18}
            scaleOnHover
            fadeOut
            fadeOutColor="var(--color-background)"
            ariaLabel="Technologies and tools I use"
            className="text-muted-foreground [&_svg]:transition-colors [&_a:hover_svg]:text-primary [&_li:hover_svg]:text-primary"
          />
        </div>
      </Reveal>
      <ScrollStack
        useWindowScroll
        itemDistance={80}
        itemStackDistance={18}
        itemScale={0.02}
        baseScale={0.9}
        stackPosition="18%"
        scaleEndPosition="8%"
        blurAmount={0.6}
        className="-mt-4"
      >
        {skillGroups.map((g) => (
          <ScrollStackItem key={g.title} itemClassName="group overflow-hidden rounded-3xl border border-[color-mix(in_oklab,var(--color-foreground)_10%,transparent)]">
            <div className="grid gap-0 md:grid-cols-[1.05fr_1fr]">
              <div className="relative min-h-[200px] overflow-hidden md:min-h-[340px]">
                <img
                  src={g.image}
                  alt=""
                  loading="lazy"
                  width={1200}
                  height={800}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 sm:p-8">
                <g.icon className="h-6 w-6 text-primary" />
                <h3 className="mt-4 text-xl font-semibold sm:text-2xl">{g.title}</h3>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2 md:grid-cols-1">
                  {g.items.map((it) => (
                    <li key={it} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="h-1 w-1 rounded-full bg-accent" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollStackItem>
        ))}
      </ScrollStack>
    </section>
  );
}

export function Experience() {
  return <ExperienceSection />;
}

const services = [
  {
    icon: Layout,
    title: "Website design & build",
    body: "Responsive marketing sites, portfolios and landing pages in React, Tailwind and vanilla HTML/CSS/JS — animated, fast and mobile-first.",
    points: ["Custom design", "Motion & 3D accents", "SEO-ready markup"],
  },
  {
    icon: MapPinned,
    title: "Google Business Profile",
    body: "Full GMB setup, verification and optimisation so your business actually shows up on Maps and local search.",
    points: ["Setup & verification", "Local SEO", "Reviews & posts"],
  },
  {
    icon: Bot,
    title: "Business automation",
    body: "Connect the tools you already use — leads to WhatsApp, invoices to Sheets, reminders on autopilot with Zapier and n8n.",
    points: ["Lead routing", "CRM & Sheets sync", "API integrations"],
  },
  {
    icon: Cpu,
    title: "Embedded & IoT prototyping",
    body: "Sensor-driven hardware, microcontroller firmware and monitoring systems — from breadboard to working prototype.",
    points: ["Arduino / MCU firmware", "Sensor integration", "Testing & docs"],
  },
];

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-20 sm:px-6 sm:py-28">
      <SectionHeading kicker="Services" title="How I can help" />
      <div className="grid gap-6 md:grid-cols-2">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08}>
            <TiltCard className="glass-panel gradient-border h-full rounded-2xl p-7">
              <s.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {s.points.map((p) => (
                  <span
                    key={p}
                    className="rounded-full border border-border px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const processSteps = [
  {
    icon: MessagesSquare,
    title: "Discovery",
    body: "A short call to understand the business, the audience and what success looks like.",
  },
  {
    icon: PenTool,
    title: "Design",
    body: "Structure, copy direction and a visual pass you approve before a line of code is written.",
  },
  {
    icon: Wrench,
    title: "Build",
    body: "Clean, responsive implementation with animation, accessibility and performance in mind.",
  },
  {
    icon: Rocket,
    title: "Launch",
    body: "Testing, deployment, GMB and analytics hooked up, plus a walkthrough so you can run it.",
  },
  {
    icon: LifeBuoy,
    title: "Support",
    body: "Ongoing tweaks, automations and reporting — I stay reachable after go-live.",
  },
];

export function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-20 sm:px-6 sm:py-28">
      <SectionHeading kicker="Process" title="How we'd work together" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {processSteps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.07}>
            <div className="glass-panel h-full rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <s.icon className="h-5 w-5 text-accent" />
                <span className="font-mono text-xs text-muted-foreground">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-4 font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const principles = [
  {
    icon: Search,
    title: "Details decided by data",
    body: "SLA dashboards taught me to measure before changing anything — the same habit goes into page speed and Maps insights.",
  },
  {
    icon: ShieldCheck,
    title: "Nothing ships half-tested",
    body: "Every workflow, form and automation gets run end to end before it reaches a client.",
  },
  {
    icon: Sparkles,
    title: "Motion with a purpose",
    body: "Animation should guide attention, never fight the content or slow the page down.",
  },
];

export function Principles() {
  return (
    <section id="principles" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-20 sm:px-6 sm:py-28">
      <SectionHeading kicker="Approach" title="What I care about" />
      <div className="grid gap-6 md:grid-cols-3">
        {principles.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <div className="glass-panel gradient-border h-full rounded-2xl p-7">
              <Quote className="h-5 w-5 text-primary/70" />
              <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              <p.icon className="mt-6 h-4 w-4 text-accent" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ExperienceSection() {
  const bullets = [
    "Managed end-to-end API process operations and monitored real-time workflow performance to ensure 100% process compliance.",
    "Streamlined backend coordination and system integration, improving operational efficiency and turnaround time (TAT).",
    "Maintained accurate databases with strong attention to detail, achieving high data integrity and quality assurance standards.",
    "Diagnosed and resolved operational & technical escalations within defined SLA timelines, reducing downtime.",
    "Collaborated with cross-functional teams to implement process improvement initiatives and elevate quality benchmarks.",
  ];
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-20 sm:px-6 sm:py-28">
      <SectionHeading kicker="Experience" title="Work experience" />
      <Reveal>
        <div className="glass-panel rounded-3xl p-8 sm:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h3 className="text-2xl font-semibold">API Process Executive</h3>
              <p className="mt-1 text-primary">MBGCART — Jabalpur</p>
            </div>
            <span className="rounded-full border border-accent/40 px-4 py-1 font-mono text-xs text-accent">
              Sep 2025 — Present · 1+ year
            </span>
          </div>
          <ul className="mt-8 space-y-5">
            {bullets.map((b, i) => (
              <motion.li
                key={i}
                className="relative pl-7 text-muted-foreground"
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
              >
                <span className="absolute left-0 top-2.5 h-2 w-2 rotate-45 bg-primary" />
                {b}
              </motion.li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

const projects = [
  {
    title: "Battery Management System",
    date: "Jan 2025",
    tag: "Embedded · Energy",
    body: "Smart monitoring system optimising battery charge/discharge cycles for renewable energy storage — improving energy efficiency and cell lifespan.",
  },
  {
    title: "Automated Street Lighting",
    date: "Jun 2024",
    tag: "IoT · Sensors",
    body: "IoT embedded system using ambient light and motion sensors to automate municipal street lighting and cut power consumption.",
  },
  {
    title: "Women Safety Device",
    date: "Aug 2023",
    tag: "GPS · GSM",
    body: "Real-time emergency alert system with GPS & GSM instant location tracking, built for fast personal-safety response.",
  },
];

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-20 sm:px-6 sm:py-28">
      <SectionHeading kicker="Projects" title="Things I have built" />
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1}>
            <TiltCard className="glass-panel relative h-full overflow-hidden rounded-2xl p-7">
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/15 blur-3xl" />
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                {p.tag}
              </span>
              <h3 className="mt-4 text-xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              <p className="mt-6 font-mono text-xs text-muted-foreground">{p.date}</p>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function EducationAndCerts() {
  const education = [
    {
      school: "Gyan Ganga Institute of Technology & Sciences, Jabalpur",
      degree: "B.Tech — Electronics & Communication Engineering",
      years: "2021 — 2025",
    },
    {
      school: "Yash Nursery Higher Secondary School, Jabalpur",
      degree: "Higher Secondary (12th)",
      years: "2019 — 2020",
    },
    {
      school: "Scottish Convent School, Jabalpur",
      degree: "Secondary (10th)",
      years: "2017 — 2018",
    },
  ];
  const certs = [
    {
      title: "Vocational Training — West Central Railway",
      body: "Telecommunications & signalling systems exposure.",
      date: "May 2024",
    },
    {
      title: "Verilog Language & Application",
      body: "HDL design and digital circuit simulation.",
      date: "Jun 2024",
    },
    {
      title: "Volunteer — 13th IEEE ICCSNT",
      body: "International Conference on Communication Systems & Network Technology.",
      date: "Apr 2024",
    },
    {
      title: "Smart India Hackathon & Robotics Training",
      body: "Participation in SIH and hands-on robotics training programme.",
      date: "2023 — 2024",
    },
  ];
  return (
    <section id="education" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-20 sm:px-6 sm:py-28">
      <SectionHeading kicker="Background" title="Education & credentials" />
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
            <GraduationCap className="h-4 w-4 text-primary" /> Education
          </div>
          <div className="space-y-6 border-l border-border pl-6">
            {education.map((e, i) => (
              <Reveal key={e.school} delay={i * 0.08}>
                <div className="relative">
                  <span className="absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full bg-primary" />
                  <h3 className="font-semibold">{e.degree}</h3>
                  <p className="text-sm text-muted-foreground">{e.school}</p>
                  <p className="mt-1 font-mono text-xs text-accent">{e.years}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
            <Award className="h-4 w-4 text-primary" /> Certifications & achievements
          </div>
          <div className="space-y-4">
            {certs.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className="glass-panel rounded-xl p-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-semibold">{c.title}</h3>
                    <span className="whitespace-nowrap font-mono text-xs text-muted-foreground">
                      {c.date}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const links = [
    { icon: Mail, label: EMAIL, href: `mailto:${EMAIL}` },
    { icon: Phone, label: PHONE, href: "tel:+918103948914" },
    { icon: Linkedin, label: "linkedin.com/in/payalpatel", href: LINKEDIN },
    { icon: MapPin, label: "Jabalpur, Madhya Pradesh", href: null },
  ];
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-20 sm:px-6 sm:py-28">
      <Reveal>
        <div className="glass-panel grain relative overflow-hidden rounded-3xl px-8 py-16 text-center sm:px-16">
          <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 blur-3xl" />
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-accent">Contact</p>
          <h2 className="mt-5 text-3xl font-bold text-gradient sm:text-5xl">Get in touch</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Need a website, a Google Business Profile set up properly, or your business accounts
            automated? I also take on API operations and embedded/IoT work. Email or call — I
            usually reply the same day.
          </p>
          <a
            href={RESUME_URL}
            download="Payal-Patel-Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="glow-primary mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            <Download className="h-4 w-4" /> Download my résumé (PDF)
          </a>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {links.map((l) => {
              const inner = (
                <span className="flex items-center justify-center gap-3 rounded-xl border border-border px-5 py-4 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground">
                  <l.icon className="h-4 w-4 text-primary" />
                  {l.label}
                </span>
              );
              return l.href ? (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
                  {inner}
                </a>
              ) : (
                <div key={l.label}>{inner}</div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}