"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  LinkedInIcon, UpworkIcon, InstagramIcon, GitHubIcon, MailIcon,
  ArrowUpRightIcon, NetworkIcon, CpuIcon, CloudIcon, ZapIcon,
  MenuIcon, XIcon, SparkIcon,
} from "@/components/Icons";

const ChatWidget = dynamic(() => import("@/components/ChatWidget"), { ssr: false });

/* ── Data ─────────────────────────────────────────────── */

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
];

const skills = [
  {
    category: "AI & Agents",
    icon: NetworkIcon,
    items: ["LangChain", "LangGraph", "Multi-agent systems", "RAG pipelines", "Vector databases", "Prompt engineering"],
  },
  {
    category: "LLM APIs",
    icon: CpuIcon,
    items: ["Anthropic Claude API", "OpenAI Assistants API", "Ollama", "Hugging Face", "OpenRouter"],
  },
  {
    category: "Backend & Cloud",
    icon: CloudIcon,
    items: ["Python", "FastAPI", "GCP (Cloud Run, Functions)", "AWS (EC2, GPU)", "Docker", "CI/CD"],
  },
  {
    category: "Automation",
    icon: ZapIcon,
    items: ["Zapier", "Make", "N8N", "HubSpot", "API integrations", "Web scraping"],
  },
];

const projects = [
  {
    index: "01",
    title: "Diamond Swing AI",
    description:
      "AI-powered swing trading analysis tool. Processes financial market data with LLMs to generate trade signals and risk assessments.",
    tags: ["Python", "LLMs", "FastAPI", "Docker"],
    link: "https://github.com/DICEYCorpo/diamond-swing-ai",
    badge: "open source",
  },
  {
    index: "02",
    title: "Tender & RFP Automation",
    description:
      "Full-stack SaaS platform automating enterprise tender workflows. LLM-powered draft generation and review for Sequesto BV.",
    tags: ["Python", "LangChain", "GCP", "CI/CD"],
    link: null,
    badge: "confidential",
    company: "Sequesto BV",
  },
  {
    index: "03",
    title: "AI Cold Calling System",
    description:
      "Scripted AI voice calling system for sales automation. Delivered a 45% increase in client conversion rate.",
    tags: ["Python", "OpenAI", "Prompt Engineering"],
    link: null,
    badge: "confidential",
  },
  {
    index: "04",
    title: "Multi-Agent & RAG Systems",
    description:
      "80+ automation and AI agent projects on Upwork — RAG pipelines, LangChain integrations, agentic workflow automation, AI chatbots.",
    tags: ["LangGraph", "RAG", "Zapier/Make/N8N"],
    link: null,
    badge: "various",
  },
];

const stats = [
  { label: "Upwork revenue", value: 70, prefix: "$", suffix: "K+" },
  { label: "Projects delivered", value: 80, suffix: "+" },
  { label: "Client rating", value: 5, decimals: 1, suffix: " ★" },
  { label: "Students taught", value: 200, suffix: "+" },
];

const experience = [
  {
    role: "Fullstack + AI Developer",
    company: "Sequesto BV",
    period: "Feb — Dec 2025",
    desc: "Belgian SaaS startup automating enterprise tender and RFP workflows. Owned features end-to-end on Python backend + frontend, integrated LLMs, deployed on GCP.",
  },
  {
    role: "Software Engineer",
    company: "VRSEN AI",
    period: "Jul — Dec 2024",
    desc: "Integrated OpenAI Assistants API into production — cut hallucination rates ~40%. Led AI dev team, managed delivery timelines, all projects shipped on schedule.",
  },
  {
    role: "AI Agent & Automation Specialist",
    company: "Upwork (Freelance)",
    period: "Jan 2022 — Present",
    desc: "Top-rated freelancer, 80+ projects, $70K+ revenue. Multi-agent systems, RAG pipelines, LangChain/LangGraph, automation workflows, AI chatbots.",
  },
];

const marqueeItems = [
  "AI Engineer", "LangChain", "LangGraph", "RAG Pipelines", "Multi-agent Systems",
  "FastAPI", "Python", "GCP", "Docker", "Prompt Engineering", "N8N", "Zapier",
  "OpenAI API", "Claude API", "Vector Databases", "CI/CD", "Top-rated on Upwork",
];

/* ── Building blocks ──────────────────────────────────── */

function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? window.scrollY / max : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${pct})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[2px] pointer-events-none">
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-[#F97316] to-[#FB923C]"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

function Counter({
  value, prefix = "", suffix = "", decimals = 0,
}: { value: number; prefix?: string; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(`${prefix}${(0).toFixed(decimals)}${suffix}`);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced) {
          setDisplay(`${prefix}${value.toFixed(decimals)}${suffix}`);
          return;
        }
        const duration = 1400;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 4);
          setDisplay(`${prefix}${(value * eased).toFixed(decimals)}${suffix}`);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [value, prefix, suffix, decimals]);

  return <span ref={ref}>{display}</span>;
}

function SectionHeading({ num, title }: { num: string; title: string }) {
  return (
    <div data-animate className="flex items-baseline gap-4 mb-10 sm:mb-14">
      <span className="font-mono text-xs text-[#F97316]">{num}</span>
      <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#FAFAFA]">
        {title}
      </h2>
      <div className="hidden sm:block flex-1 h-px bg-white/[0.08] self-center" />
    </div>
  );
}

/* Sets --mx/--my so the spotlight gradient follows the cursor */
function useSpotlight() {
  return useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }, []);
}

/* ── Page ─────────────────────────────────────────────── */

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const spotlight = useSpotlight();

  // Cursor glow — rAF + transform, fine pointers only
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const cursor = cursorRef.current;
    if (!cursor) return;
    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    let active = false;
    const loop = () => {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      cursor.style.transform = `translate(${cx}px, ${cy}px)`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!active) {
        active = true;
        cx = tx;
        cy = ty;
        cursor.style.opacity = "1";
        raf = requestAnimationFrame(loop);
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Scroll-reveal sections
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px 10% 0px" }
    );
    const targets = document.querySelectorAll("[data-animate]");
    targets.forEach((el) => observer.observe(el));
    // Printing doesn't scroll — reveal everything first
    const revealAll = () => targets.forEach((el) => el.classList.add("is-visible"));
    window.addEventListener("beforeprint", revealAll);
    return () => {
      observer.disconnect();
      window.removeEventListener("beforeprint", revealAll);
    };
  }, []);

  // Nav background after scrolling past the fold
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <main className="relative min-h-screen bg-[#050505] text-[#FAFAFA] overflow-x-hidden">
      <div className="noise" />
      <div className="grid-texture" />
      <div ref={cursorRef} className="cursor-glow" aria-hidden="true" />
      <ScrollProgress />

      <div className="relative z-10">
        {/* ── NAV ── */}
        <header
          className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${
            scrolled
              ? "bg-[#050505]/75 backdrop-blur-xl border-b border-white/[0.08]"
              : "bg-transparent border-b border-transparent"
          }`}
        >
          <nav className="max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between" aria-label="Main">
            <a href="#" className="font-mono text-sm font-semibold tracking-tight text-[#FAFAFA]">
              xelloverse<span className="text-[#F97316]">_</span>
            </a>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="link-underline text-[13px] text-[#A3A3A3] hover:text-[#FAFAFA] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setChatOpen(true)}
                className="group flex items-center gap-2 text-xs sm:text-[13px] bg-[#F97316] hover:bg-[#FB923C] text-black font-semibold px-4 sm:px-5 py-2.5 rounded-full transition-all hover:shadow-[0_0_30px_rgba(249,115,22,0.35)]"
              >
                <SparkIcon size={12} />
                Interview my AI
              </button>
              <button
                onClick={() => setMenuOpen(true)}
                className="md:hidden p-2 -mr-2 text-[#A3A3A3] hover:text-[#FAFAFA] transition-colors"
                aria-label="Open menu"
              >
                <MenuIcon size={20} />
              </button>
            </div>
          </nav>
        </header>

        {/* ── MOBILE MENU ── */}
        {menuOpen && (
          <div className="fixed inset-0 z-50 md:hidden bg-[#050505]/97 backdrop-blur-xl flex flex-col">
            <div className="h-16 px-5 flex items-center justify-between border-b border-white/[0.08]">
              <span className="font-mono text-sm font-semibold text-[#FAFAFA]">
                xelloverse<span className="text-[#F97316]">_</span>
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 -mr-2 text-[#A3A3A3] hover:text-[#FAFAFA] transition-colors"
                aria-label="Close menu"
              >
                <XIcon size={22} />
              </button>
            </div>
            <nav className="flex-1 flex flex-col justify-center px-8 gap-2" aria-label="Mobile">
              {navLinks.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="fade-in-up font-display text-4xl font-bold text-[#FAFAFA] py-3 flex items-center justify-between group"
                  style={{ animationDelay: `${i * 0.06}s` }}
                >
                  {link.label}
                  <span className="text-[#F97316] opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRightIcon size={24} />
                  </span>
                </a>
              ))}
              <button
                onClick={() => { setMenuOpen(false); setChatOpen(true); }}
                className="fade-in-up mt-8 flex items-center justify-center gap-2 bg-[#F97316] text-black font-semibold px-6 py-4 rounded-2xl text-base"
                style={{ animationDelay: "0.3s" }}
              >
                <SparkIcon size={14} /> Interview my AI
              </button>
            </nav>
            <div className="px-8 pb-10 flex items-center gap-6 text-[#636363]">
              <a href="https://linkedin.com/in/tanzir1738" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-[#F97316] transition-colors"><LinkedInIcon size={20} /></a>
              <a href="https://www.upwork.com/freelancers/~01b2deaedfeedbf200" target="_blank" rel="noopener noreferrer" aria-label="Upwork" className="hover:text-[#F97316] transition-colors"><UpworkIcon size={20} /></a>
              <a href="https://github.com/DICEYCorpo" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-[#F97316] transition-colors"><GitHubIcon size={20} /></a>
              <a href="mailto:mqreaper8@gmail.com" aria-label="Email" className="hover:text-[#F97316] transition-colors"><MailIcon size={20} /></a>
            </div>
          </div>
        )}

        {/* ── HERO ── */}
        <section className="relative min-h-[100svh] flex flex-col justify-center px-5 sm:px-8 pt-28 pb-16 overflow-hidden">
          <div className="glow-orb absolute w-[520px] h-[520px] bg-[#F97316]/[0.07] animate-float-orb" style={{ top: "0%", right: "-12%" }} />
          <div className="glow-orb absolute w-[320px] h-[320px] bg-[#EA580C]/[0.05] animate-float-orb-2" style={{ bottom: "8%", left: "-6%" }} />

          <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 items-center">
            {/* Left: copy */}
            <div>
              <div className="fade-in-up inline-flex items-center gap-2.5 border border-white/[0.08] bg-white/[0.02] rounded-full px-4 py-2 text-xs text-[#A3A3A3] mb-8 sm:mb-10">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F97316] opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F97316]" />
                </span>
                Open to opportunities — Sydney, AU
              </div>

              <p className="fade-in-up font-mono text-sm text-[#A3A3A3] mb-4 sm:mb-6 tracking-wide" style={{ animationDelay: "0.05s" }}>
                Hasan Mohammod Tanzir <span className="text-[#F97316]">/</span> AI Engineer
              </p>

              <h1 className="font-display font-bold leading-[0.95] tracking-tight mb-7 sm:mb-9 text-[clamp(2.9rem,9vw,6.5rem)]">
                <span className="reveal-mask">
                  <span>I build AI</span>
                </span>
                <span className="reveal-mask">
                  <span className="orange-text">that ships.</span>
                </span>
              </h1>

              <p className="fade-in-up text-[#A3A3A3] text-base sm:text-lg max-w-lg leading-relaxed mb-9 sm:mb-11" style={{ animationDelay: "0.25s" }}>
                Agents, RAG pipelines, and automation systems that survive production.{" "}
                <span className="text-[#FAFAFA]">80+ projects delivered. Top-rated on Upwork.</span>
              </p>

              <div className="fade-in-up flex flex-wrap gap-3" style={{ animationDelay: "0.35s" }}>
                <button
                  onClick={() => setChatOpen(true)}
                  className="group flex items-center gap-2 bg-[#F97316] hover:bg-[#FB923C] text-black font-semibold px-6 py-3.5 rounded-full transition-all text-sm hover:shadow-[0_0_40px_rgba(249,115,22,0.4)] hover:-translate-y-0.5"
                >
                  Interview my AI twin
                  <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRightIcon size={15} />
                  </span>
                </button>
                <a
                  href="https://www.upwork.com/freelancers/~01b2deaedfeedbf200"
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-white/[0.03] border border-white/[0.08] hover:border-[#F97316]/40 hover:bg-white/[0.05] text-[#FAFAFA] font-medium px-6 py-3.5 rounded-full transition-all text-sm hover:-translate-y-0.5"
                >
                  <UpworkIcon size={14} /> Upwork
                </a>
                <a
                  href="https://linkedin.com/in/tanzir1738"
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-white/[0.03] border border-white/[0.08] hover:border-[#F97316]/40 hover:bg-white/[0.05] text-[#FAFAFA] font-medium px-6 py-3.5 rounded-full transition-all text-sm hover:-translate-y-0.5"
                >
                  <LinkedInIcon size={14} /> LinkedIn
                </a>
              </div>
            </div>

            {/* Right: photo */}
            <div className="fade-in-up relative w-full max-w-md mx-auto lg:max-w-none" style={{ animationDelay: "0.2s" }}>
              <div className="absolute -inset-4 rounded-[2rem] bg-[#F97316]/[0.07] blur-3xl" aria-hidden="true" />
              <div className="relative rounded-[1.75rem] overflow-hidden border border-white/[0.08]">
                <Image
                  src="/hero.jpeg"
                  alt="Tanzir at sunset"
                  width={840}
                  height={1050}
                  priority
                  sizes="(max-width: 1024px) 90vw, 460px"
                  className="w-full object-cover h-[300px] sm:h-[400px] lg:h-[540px]"
                  style={{ objectPosition: "center 30%" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-[#050505]/30 pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#F97316]/15 to-transparent pointer-events-none" />

                {/* Floating chips */}
                <div className="absolute top-4 left-4 backdrop-blur-md bg-black/40 border border-white/[0.12] rounded-full px-3.5 py-1.5 font-mono text-[11px] text-[#FAFAFA]">
                  5.0 ★ on Upwork
                </div>
                <div className="absolute bottom-4 right-4 backdrop-blur-md bg-black/40 border border-white/[0.12] rounded-full px-3.5 py-1.5 font-mono text-[11px] text-[#FAFAFA]">
                  Master&apos;s in AI @ Macquarie
                </div>
              </div>
            </div>
          </div>

          {/* Scroll hint */}
          <div className="absolute bottom-7 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-[#636363]" aria-hidden="true">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em]">scroll</span>
            <div className="w-px h-8 bg-gradient-to-b from-[#F97316] to-transparent" />
          </div>
        </section>

        {/* ── MARQUEE ── */}
        <div className="marquee-wrap relative overflow-hidden border-y border-white/[0.08] py-4 bg-white/[0.01]">
          <div className="marquee-track animate-marquee">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i} className="mx-5 text-xs font-mono text-[#636363] uppercase tracking-[0.18em] whitespace-nowrap flex items-center">
                {item} <span className="text-[#F97316] ml-10">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* ── STATS ── */}
        <section className="py-20 sm:py-28 px-5 sm:px-8">
          <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.08] rounded-2xl overflow-hidden border border-white/[0.08]">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                data-animate data-delay={String(i + 1)}
                className="bg-[#0A0A0A] px-6 py-10 sm:py-12 text-center"
              >
                <p className="font-display text-3xl sm:text-5xl font-bold orange-text mb-2">
                  <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} decimals={stat.decimals} />
                </p>
                <p className="text-xs text-[#636363] font-mono uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── WORK ── */}
        <section id="work" className="py-16 sm:py-24 px-5 sm:px-8 scroll-mt-20">
          <div className="max-w-6xl mx-auto">
            <SectionHeading num="01" title="Selected Work" />
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
              {projects.map((project, i) => (
                <article
                  key={project.title}
                  data-animate data-delay={String((i % 2) + 1)}
                  onMouseMove={spotlight}
                  className="spotlight-card border border-white/[0.08] rounded-2xl p-6 sm:p-8 bg-[#0A0A0A] flex flex-col group"
                >
                  <div className="flex items-start justify-between mb-5">
                    <span className="font-mono text-xs text-[#636363] group-hover:text-[#F97316] transition-colors">
                      {project.index}
                    </span>
                    <span className={`text-[11px] px-2.5 py-1 rounded-full border font-mono ${
                      project.badge === "open source"
                        ? "text-[#F97316] border-[#F97316]/25 bg-[#F97316]/[0.07]"
                        : "text-[#A3A3A3] border-white/[0.1]"
                    }`}>
                      {project.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#FAFAFA] mb-3 group-hover:text-[#FB923C] transition-colors">
                    {project.title}
                    {project.company && (
                      <span className="block font-sans text-xs font-normal text-[#636363] mt-1">{project.company}</span>
                    )}
                  </h3>
                  <p className="text-sm text-[#A3A3A3] leading-relaxed mb-6 flex-1">{project.description}</p>
                  <div className="flex items-end justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-[11px] text-[#F97316]/70 bg-[#F97316]/[0.06] border border-[#F97316]/10 px-2 py-0.5 rounded-md font-mono">
                          {tag}
                        </span>
                      ))}
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank" rel="noopener noreferrer"
                        aria-label={`${project.title} on GitHub`}
                        className="flex items-center gap-1.5 text-xs text-[#636363] hover:text-[#F97316] transition-colors flex-shrink-0"
                      >
                        <GitHubIcon size={13} /> code <ArrowUpRightIcon size={11} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills" className="py-16 sm:py-24 px-5 sm:px-8 scroll-mt-20">
          <div className="max-w-6xl mx-auto">
            <SectionHeading num="02" title="Stack" />
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
              {skills.map((group, i) => (
                <div
                  key={group.category}
                  data-animate data-delay={String((i % 2) + 1)}
                  onMouseMove={spotlight}
                  className="spotlight-card border border-white/[0.08] rounded-2xl p-6 sm:p-8 bg-[#0A0A0A]"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#F97316]/10 text-[#F97316] border border-[#F97316]/15">
                      <group.icon size={16} />
                    </span>
                    <h3 className="font-display text-base font-bold text-[#FAFAFA]">
                      {group.category}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="text-xs bg-white/[0.03] border border-white/[0.08] text-[#A3A3A3] px-3 py-1.5 rounded-full hover:border-[#F97316]/30 hover:text-[#FAFAFA] transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── EXPERIENCE ── */}
        <section id="experience" className="py-16 sm:py-24 px-5 sm:px-8 scroll-mt-20">
          <div className="max-w-6xl mx-auto">
            <SectionHeading num="03" title="Experience" />
            <div className="relative">
              <div className="absolute left-[7px] sm:left-2 top-2 bottom-2 w-px bg-gradient-to-b from-[#F97316]/50 via-white/[0.08] to-transparent" aria-hidden="true" />
              <div className="space-y-10 sm:space-y-12">
                {experience.map((job, i) => (
                  <div
                    key={job.company}
                    data-animate data-delay={String(i + 1)}
                    className="relative pl-10 sm:pl-14 group"
                  >
                    <span className="absolute left-0 sm:left-[1px] top-1.5 w-[15px] h-[15px] rounded-full border-2 border-[#F97316] bg-[#050505] group-hover:bg-[#F97316] transition-colors" aria-hidden="true" />
                    <p className="font-mono text-xs text-[#636363] mb-2">{job.period}</p>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#FAFAFA] mb-1">
                      {job.role}{" "}
                      <span className="text-[#F97316]">@ {job.company}</span>
                    </h3>
                    <p className="text-sm text-[#A3A3A3] leading-relaxed max-w-2xl">{job.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="py-16 sm:py-24 px-5 sm:px-8 scroll-mt-20">
          <div className="max-w-6xl mx-auto">
            <SectionHeading num="04" title="About" />
            <div data-animate className="grid sm:grid-cols-2 gap-8 sm:gap-12 text-[#A3A3A3] leading-relaxed text-[15px]">
              <div className="space-y-5">
                <p>
                  I&apos;m <span className="text-[#FAFAFA] font-medium">Tanzir</span> — an AI automation engineer
                  based in Sydney, currently doing my Master&apos;s in AI at Macquarie University.
                  Freelancing on Upwork since 2022, building agents and automation systems for clients worldwide.
                </p>
                <p>
                  Most recently at <span className="text-[#FAFAFA]">Sequesto BV</span> (Belgium), building a
                  SaaS platform automating enterprise tender workflows. Before that at{" "}
                  <span className="text-[#FAFAFA]">VRSEN AI</span>, where I cut hallucination rates ~40% with a
                  production OpenAI Assistants integration.
                </p>
              </div>
              <div className="space-y-5">
                <p>
                  I have a <span className="text-[#FAFAFA]">publication in review</span> on natural language
                  generation techniques, was runner-up at the Banglalink Hackathon 2024, and taught Python and
                  web dev to 200+ students as a senior instructor at Codingal.
                </p>
                <p>
                  Off the clock: <span className="text-[#F97316]">mechanical watches</span>,{" "}
                  <span className="text-[#F97316]">mechanical keyboards</span>, and systems that don&apos;t
                  break at 2am.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-20 sm:py-32 px-5 sm:px-8 relative overflow-hidden">
          <div className="glow-orb absolute w-[600px] h-[400px] bg-[#F97316]/[0.08] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
          <div className="max-w-6xl mx-auto relative">
            <div data-animate className="text-center">
              <p className="font-mono text-xs text-[#F97316] mb-6 uppercase tracking-[0.2em]">Not sure if I&apos;m the fit?</p>
              <h2 className="font-display text-[clamp(2.5rem,7vw,5.5rem)] font-bold tracking-tight leading-[0.95] mb-8">
                Don&apos;t guess.
                <br />
                <span className="orange-text">Interview my AI.</span>
              </h2>
              <p className="text-[#A3A3A3] mb-10 max-w-md mx-auto text-base leading-relaxed">
                The AI version of me knows my skills, experience, and projects — ask it anything,
                like a screening call without the calendar invite.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => setChatOpen(true)}
                  className="group inline-flex items-center gap-2 bg-[#F97316] hover:bg-[#FB923C] text-black font-bold px-8 py-4 rounded-full transition-all text-sm hover:shadow-[0_0_50px_rgba(249,115,22,0.45)] hover:-translate-y-0.5"
                >
                  <SparkIcon size={14} />
                  Start the interview
                  <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRightIcon size={15} />
                  </span>
                </button>
                <a
                  href="mailto:mqreaper8@gmail.com"
                  className="inline-flex items-center gap-2 bg-white/[0.03] border border-white/[0.08] hover:border-[#F97316]/40 text-[#FAFAFA] font-medium px-8 py-4 rounded-full transition-all text-sm hover:-translate-y-0.5"
                >
                  <MailIcon size={15} /> Or just email me
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="relative border-t border-white/[0.08] overflow-hidden">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-10">
              <div className="text-center sm:text-left">
                <p className="font-mono text-sm font-semibold text-[#FAFAFA] mb-1">
                  xelloverse<span className="text-[#F97316]">_</span>
                </p>
                <a href="mailto:mqreaper8@gmail.com" className="font-mono text-xs text-[#636363] hover:text-[#F97316] transition-colors">
                  mqreaper8@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-5">
                <a href="https://linkedin.com/in/tanzir1738" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                  className="text-[#636363] hover:text-[#F97316] transition-colors hover:-translate-y-0.5 transform duration-200 inline-block">
                  <LinkedInIcon size={18} />
                </a>
                <a href="https://www.upwork.com/freelancers/~01b2deaedfeedbf200" target="_blank" rel="noopener noreferrer" aria-label="Upwork"
                  className="text-[#636363] hover:text-[#F97316] transition-colors hover:-translate-y-0.5 transform duration-200 inline-block">
                  <UpworkIcon size={18} />
                </a>
                <a href="https://github.com/DICEYCorpo" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                  className="text-[#636363] hover:text-[#F97316] transition-colors hover:-translate-y-0.5 transform duration-200 inline-block">
                  <GitHubIcon size={18} />
                </a>
                <a href="https://www.instagram.com/xelloverse_" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                  className="text-[#636363] hover:text-[#F97316] transition-colors hover:-translate-y-0.5 transform duration-200 inline-block">
                  <InstagramIcon size={18} />
                </a>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-white/[0.06]">
              <span className="font-mono text-[11px] text-[#636363]">© 2026 Hasan Mohammod Tanzir</span>
              <span className="font-mono text-[11px] text-[#636363]">Sydney, Australia · Built with Next.js + Claude</span>
            </div>
          </div>
          <p className="ghost-text font-display font-bold text-[clamp(4rem,16vw,14rem)] leading-none text-center -mb-[0.18em] tracking-tight" aria-hidden="true">
            XELLOVERSE
          </p>
        </footer>
      </div>

      {chatOpen && <ChatWidget onClose={() => setChatOpen(false)} />}
    </main>
  );
}
