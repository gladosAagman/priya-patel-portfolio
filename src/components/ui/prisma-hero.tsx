"use client";

import { motion, useInView } from "motion/react";
import { ArrowRight, Download, Linkedin, Mail } from "lucide-react";
import { useRef } from "react";
const portrait = "/images/payal-portrait.webp";
import WebThreads from "@/components/reactbits/WebThreads.jsx";
import { ClientOnly } from "@/components/ClientOnly";
import { useTheme } from "@/components/theme";
const photo = { url: "/images/payal.jpg" };
import { EMAIL, LINKEDIN, RESUME_URL } from "@/components/Sections";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiPython,
  SiCplusplus,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiThreedotjs,
  SiGit,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

/* ---------------- FloatingSkills ---------------- */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type IconType = React.ComponentType<any>;

interface FloatChip {
  Icon: IconType;
  label: string;
  top: string;
  left: string;
  size: number;
  delay: number;
  duration: number;
  drift: [number, number];
  color: string;
}

const FLOAT_CHIPS: FloatChip[] = [
  { Icon: SiHtml5, label: "HTML", top: "14%", left: "8%", size: 22, delay: 0.2, duration: 7, drift: [0, -10], color: "#E34F26" },
  { Icon: SiCss, label: "CSS", top: "22%", left: "82%", size: 20, delay: 0.5, duration: 8.5, drift: [0, 12], color: "#1572B6" },
  { Icon: SiJavascript, label: "JS", top: "64%", left: "6%", size: 22, delay: 0.3, duration: 9, drift: [0, -8], color: "#F7DF1E" },
  { Icon: SiPython, label: "Python", top: "78%", left: "88%", size: 24, delay: 0.8, duration: 7.5, drift: [0, 10], color: "#3776AB" },
  { Icon: SiCplusplus, label: "C++", top: "40%", left: "3%", size: 22, delay: 0.6, duration: 10, drift: [0, -6], color: "#00599C" },
  { Icon: SiReact, label: "React", top: "16%", left: "44%", size: 24, delay: 0.9, duration: 8, drift: [0, -12], color: "#61DAFB" },
  { Icon: SiTailwindcss, label: "Tailwind", top: "86%", left: "38%", size: 22, delay: 0.4, duration: 9.5, drift: [0, 8], color: "#38BDF8" },
  { Icon: SiNodedotjs, label: "Node", top: "52%", left: "90%", size: 22, delay: 0.7, duration: 8.2, drift: [0, -10], color: "#5FA04E" },
  { Icon: SiThreedotjs, label: "Three.js", top: "70%", left: "50%", size: 24, delay: 1.1, duration: 10.5, drift: [0, 12], color: "#FFFFFF" },
  { Icon: FaJava, label: "Java", top: "34%", left: "94%", size: 20, delay: 1.3, duration: 9.2, drift: [0, -8], color: "#E76F00" },
  { Icon: SiGit, label: "Git", top: "90%", left: "14%", size: 20, delay: 1.0, duration: 8.8, drift: [0, 10], color: "#F05033" },
];

const FloatingSkills = () => {
  return (
    <div className="pointer-events-none absolute inset-0 z-[5] hidden sm:block">
      {FLOAT_CHIPS.map((c, i) => {
        const { Icon, label, top, left, size, delay, duration, drift, color } = c;
        return (
          <motion.div
            key={label + i}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.6 + delay, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: "absolute", top, left }}
            className="origin-center"
          >
            <motion.div
              animate={{ y: drift, x: drift[0], rotate: [0, 6, -4, 0] }}
              transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
              className="glass-panel flex items-center gap-1.5 rounded-full px-2 py-1.5 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.4)]"
            >
              <Icon
                className="shrink-0"
                style={{ width: size, height: size, color, fontSize: size }}
              />
              <span className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-foreground/70">
                {label}
              </span>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
};

/* ---------------- WordsPullUp ---------------- */
interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
  style?: React.CSSProperties;
}

export const WordsPullUp = ({
  text,
  className = "",
  showAsterisk = false,
  style,
}: WordsPullUpProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const words = text.split(" ");

  return (
    <span ref={ref} className={`inline-flex flex-wrap gap-x-[0.25em] ${className}`} style={style}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        return (
          <motion.span
            key={`${word}-${i}`}
            initial={{ y: "100%", opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block will-change-transform"
          >
            {word}
            {showAsterisk && isLast && <span className="align-super text-accent">*</span>}
          </motion.span>
        );
      })}
    </span>
  );
};

/* ---------------- WordsPullUpMultiStyle ---------------- */
interface Segment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: Segment[];
  className?: string;
  style?: React.CSSProperties;
}

export const WordsPullUpMultiStyle = ({
  segments,
  className = "",
  style,
}: WordsPullUpMultiStyleProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const words: { word: string; className: string }[] = [];
  segments.forEach((seg) => {
    seg.text.split(" ").forEach((w) => {
      if (w) words.push({ word: w, className: seg.className ?? "" });
    });
  });

  return (
    <span ref={ref} className={`inline-flex flex-wrap gap-x-[0.25em] ${className}`} style={style}>
      {words.map((w, i) => (
        <span key={`${w.word}-${i}`} className="inline-block overflow-hidden pb-[0.22em] -mb-[0.16em] leading-[1.15]">
          <motion.span
            initial={{ y: "110%", opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 1, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className={`inline-block will-change-transform ${w.className}`}
          >
            {w.word}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

/* ---------------- Hero ---------------- */
const PrismaHero = () => {
  const { theme } = useTheme();
  const dark = theme === "dark";

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-background">
      {/* Woven light threads */}
      <ClientOnly>
        <div className="pointer-events-none absolute inset-0">
          <WebThreads
            className="!absolute inset-0"
            color1={dark ? "#F2B25C" : "#C4832F"}
            color2={dark ? "#5FD3E0" : "#2F92A1"}
            color3={dark ? "#FFF6E6" : "#FFFFFF"}
            speed={0.2}
            threadCount={6}
            frequency={5.0}
            spread={0.18}
            taper={1.0}
            position={0.5}
            fanMode="center"
            glow={0.02}
            falloff={0.6}
            thickness={1.1}
            brightness={dark ? 0.42 : 0.34}
            opacity={dark ? 0.6 : 0.45}
            mirror
            grain
            grainIntensity={0.05}
            mouseInteraction
            mouseStrength={0.3}
          />
        </div>
      </ClientOnly>

      {/* Noise + gradient washes */}
      <div className="pointer-events-none absolute inset-0 grain opacity-30" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_28%_45%,color-mix(in_oklab,var(--color-background)_78%,transparent),transparent_75%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,transparent,var(--color-background))]" />

      {/* Floating tiny skill chips */}
      <FloatingSkills />

      {/* Hero content */}
      <div className="relative z-10 mx-auto grid min-h-[100svh] w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        {/* Left: copy */}
        <div className="min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="flex items-center gap-3"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <p className="min-w-0 font-mono text-[10px] uppercase tracking-[0.3em] text-accent sm:text-[11px] sm:tracking-[0.4em]">
              Jabalpur, India — Available for work
            </p>
          </motion.div>

          <h1
            className="mt-7 max-w-3xl font-display text-[2.5rem] font-extrabold leading-[1.12] tracking-tight sm:mt-8 sm:text-6xl lg:text-7xl"
            style={{
              textShadow:
                "0 2px 18px color-mix(in oklab, var(--color-background) 85%, transparent), 0 1px 3px color-mix(in oklab, var(--color-background) 70%, transparent)",
            }}
          >
            <WordsPullUpMultiStyle
              segments={[
                { text: "Payal Patel", className: "text-foreground" },
                { text: "builds the web", className: "text-primary" },
                { text: "and the systems behind it", className: "text-foreground/70" },
              ]}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-foreground/85 sm:mt-8 sm:text-lg"
            style={{
              textShadow:
                "0 1px 14px color-mix(in oklab, var(--color-background) 85%, transparent)",
            }}
          >
            Electronics &amp; Communication Engineer and API Process Executive at MBGCART. I design
            fast, animated websites, set up Google Business Profiles and automation for business
            accounts, and keep card-issuing API workflows accurate in production.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.15 }}
            className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10"
          >
            <a
              href="#contact"
              className="glow-primary group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              Work with me
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={RESUME_URL}
              download="Payal-Patel-Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium backdrop-blur transition-colors hover:border-primary/60"
            >
              <Download className="h-4 w-4 text-accent" /> Download résumé
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:border-accent/60"
              aria-label="Email Payal"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:border-accent/60"
              aria-label="LinkedIn profile"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.35 }}
            className="mt-12 grid max-w-2xl grid-cols-2 gap-5 border-t border-border pt-8 sm:mt-14 sm:grid-cols-4 sm:gap-6"
          >
            {[
              { k: "1+ yr", v: "API operations" },
              { k: "B.Tech", v: "ECE, GGITS" },
              { k: "Web + 3D", v: "React / Three.js" },
              { k: "GMB", v: "Automation setup" },
            ].map((s) => (
              <div key={s.k}>
                <dt className="font-display text-xl font-bold sm:text-2xl">{s.k}</dt>
                <dd className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:text-[11px]">
                  {s.v}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Right: portrait */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[340px] lg:max-w-none"
        >
          <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_40%,color-mix(in_oklab,var(--color-primary)_38%,transparent),transparent_70%)] blur-2xl" />
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <div className="gradient-border relative overflow-hidden rounded-[2rem] shadow-[0_30px_80px_-30px_color-mix(in_oklab,var(--color-primary)_55%,transparent)]">
              <img
                src={portrait}
                alt="Portrait of Payal Patel"
                width={960}
                height={1280}
                fetchPriority="high"
                decoding="async"
                className="aspect-[3/4] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,color-mix(in_oklab,var(--color-background)_82%,transparent)_100%)]" />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl glass-panel px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold">Payal Patel</p>
                  <p className="truncate font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    Developer · API Support
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-primary/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
                  2026
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export { PrismaHero };
