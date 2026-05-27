"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import {
  LinkedInIcon, UpworkIcon, InstagramIcon,
  ArrowUpRightIcon, NetworkIcon, CpuIcon, CloudIcon, ZapIcon,
} from "@/components/Icons";

const ChatWidget = dynamic(() => import("@/components/ChatWidget"), { ssr: false });

const skills = [
  {
    category: "AI & Agents",
    icon: NetworkIcon,
    items: ["LangChain", "LangGraph", "Multi-agent systems", "RAG pipelines", "Vector databases", "Prompt engineering"],
  },
  {
    category: "LLM APIs",
    icon: CpuIcon,
    items: ["Anthropic Claude API", "OpenAI Assistants API", "Ollama", "Hugging Face", "Open Router"],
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
    title: "Diamond Swing AI",
    description: "AI-powered swing trading analysis tool. Processes financial market data with LLMs to generate trade signals and risk assessments.",
    tags: ["Python", "LLMs", "FastAPI", "Docker"],
    link: "https://github.com/DICEYCorpo/diamond-swing-ai",
    badge: "open source",
  },
  {
    title: "Tender & RFP Automation",
    description: "Full-stack SaaS platform automating enterprise tender workflows. LLM-powered draft generation and review for Sequesto BV.",
    tags: ["Python", "LangChain", "GCP", "CI/CD"],
    link: null,
    badge: "confidential",
    company: "Sequesto BV",
  },
  {
    title: "AI Cold Calling System",
    description: "Scripted AI voice calling system for sales automation. Delivered a 45% increase in client conversion rate.",
    tags: ["Python", "OpenAI", "Prompt Engineering"],
    link: null,
    badge: "confidential",
  },
  {
    title: "Multi-Agent & RAG Systems",
    description: "80+ automation and AI agent projects on Upwork — RAG pipelines, LangChain integrations, agentic workflow automation, AI chatbots.",
    tags: ["LangGraph", "RAG", "Zapier/Make/N8N"],
    link: null,
    badge: "various",
  },
];

const stats = [
  { label: "Upwork Revenue", value: "$70K+" },
  { label: "Projects Delivered", value: "80+" },
  { label: "Client Rating", value: "5.0 ★" },
  { label: "Students Taught", value: "200+" },
];

const experience = [
  {
    role: "Fullstack + AI Developer",
    company: "Sequesto BV",
    period: "Feb – Dec 2025",
    desc: "Belgian SaaS startup automating enterprise tender and RFP workflows. Owned features end-to-end on Python backend + frontend, integrated LLMs, deployed on GCP.",
  },
  {
    role: "Software Engineer",
    company: "VRSEN AI",
    period: "Jul – Dec 2024",
    desc: "Integrated OpenAI Assistants API into production — cut hallucination rates ~40%. Led AI dev team, managed delivery timelines, all projects shipped on schedule.",
  },
  {
    role: "AI Agent & Automation Specialist",
    company: "Upwork (Freelance)",
    period: "Jan 2022 – Present",
    desc: "Top-rated freelancer, 80+ projects, $70K+ revenue. Multi-agent systems, RAG pipelines, LangChain/LangGraph, automation workflows, AI chatbots.",
  },
];

const marqueeItems = [
  "AI Engineer", "LangChain", "LangGraph", "RAG Pipelines", "Multi-agent Systems",
  "FastAPI", "Python", "GCP", "Docker", "Prompt Engineering", "N8N", "Zapier",
  "OpenAI API", "Claude API", "Vector Databases", "CI/CD", "Top-rated on Upwork",
];

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const handleMove = (e: MouseEvent) => {
      if (cursor) {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("is-visible");
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll("[data-animate]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="relative min-h-screen bg-[#080808] text-[#FAFAFA] overflow-x-hidden">
      {/* Noise + grid overlays */}
      <div className="noise" />
      <div className="grid-texture" />

      {/* Cursor glow */}
      <div ref={cursorRef} className="cursor-glow" />

      <div className="relative z-10">
        {/* ── NAV ── */}
        <nav className="fixed top-0 left-0 right-0 z-40 px-6 sm:px-10 py-5 flex items-center justify-between backdrop-blur-md bg-[#080808]/60 border-b border-[#1C1C1C]/60">
          <span className="font-mono text-sm font-semibold tracking-tight text-[#FAFAFA]">
            xelloverse
          </span>
          <div className="flex items-center gap-5">
            <a href="#projects" className="text-xs text-[#5A5A5A] hover:text-[#FAFAFA] transition-colors hidden sm:block">projects</a>
            <a href="#skills" className="text-xs text-[#5A5A5A] hover:text-[#FAFAFA] transition-colors hidden sm:block">skills</a>
            <a href="#experience" className="text-xs text-[#5A5A5A] hover:text-[#FAFAFA] transition-colors hidden sm:block">experience</a>
            <a
              href="https://linkedin.com/in/tanzir1738"
              target="_blank" rel="noopener noreferrer"
              className="text-[#5A5A5A] hover:text-[#FAFAFA] transition-colors hidden sm:flex items-center gap-1.5 text-xs"
            >
              <LinkedInIcon size={13} /> linkedin
            </a>
            <button
              onClick={() => setChatOpen(true)}
              className="text-xs bg-[#F97316] hover:bg-[#FB923C] text-black font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Interview me
            </button>
          </div>
        </nav>

        {/* ── HERO ── */}
        <section className="relative min-h-screen flex flex-col justify-center px-6 sm:px-10 pt-24 pb-16 overflow-hidden">
          {/* Orange glow blobs — reduced since photo provides ambient orange */}
          <div
            className="glow-orb absolute w-[500px] h-[500px] bg-[#F97316]/8 animate-float-orb"
            style={{ top: "5%", right: "-10%" }}
          />
          <div
            className="glow-orb absolute w-[300px] h-[300px] bg-[#EA580C]/6 animate-float-orb-2"
            style={{ bottom: "10%", left: "-5%" }}
          />

          <div className="max-w-5xl mx-auto w-full grid lg:grid-cols-[1fr_420px] gap-12 lg:gap-16 items-center">

            {/* ── Left: text ── */}
            <div>
              {/* Status pill */}
              <div className="inline-flex items-center gap-2 border border-[#1C1C1C] rounded-full px-4 py-1.5 text-xs text-[#5A5A5A] mb-10">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] animate-pulse-slow" />
                Open to opportunities · Sydney, AU · Master&apos;s @ Macquarie
              </div>

              {/* Name */}
              <p className="font-sans text-xl sm:text-2xl font-light text-[#888888] mb-5 tracking-tight">
                Hasan Mohammod Tanzir<span className="text-[#F97316]">.</span>
              </p>

              {/* Headline */}
              <h1 className="font-sans font-black leading-[0.9] tracking-tighter mb-8">
                <span className="block text-[clamp(3rem,8vw,6rem)] text-[#FAFAFA]">
                  AI Engineer
                </span>
                <span className="block text-[clamp(3rem,8vw,6rem)] orange-text">
                  that ships.
                </span>
              </h1>

              <p className="text-[#5A5A5A] text-base sm:text-lg max-w-lg leading-relaxed mb-10">
                I build AI agents, RAG pipelines, and automation systems that work in production.{" "}
                <span className="text-[#888888]">80+ projects delivered. $70K+ on Upwork.</span>
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setChatOpen(true)}
                  className="flex items-center gap-2 bg-[#F97316] hover:bg-[#FB923C] text-black font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
                >
                  Interview me — see if I&apos;m the fit
                  <ArrowUpRightIcon size={15} />
                </button>
                <a
                  href="https://www.upwork.com/freelancers/~01b2deaedfeedbf200"
                  target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#0E0E0E] border border-[#1C1C1C] hover:border-[#F97316]/30 text-[#FAFAFA] font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
              >
                <UpworkIcon size={14} /> Upwork profile
              </a>
              <a
                href="https://linkedin.com/in/tanzir1738"
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#0E0E0E] border border-[#1C1C1C] hover:border-[#F97316]/30 text-[#FAFAFA] font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
              >
                <LinkedInIcon size={14} /> LinkedIn
              </a>
            </div>
          </div>{/* end left col */}

            {/* ── Right: photo ── */}
            <div className="relative w-full lg:block">
              {/* Outer orange glow matching the horizon */}
              <div className="absolute -inset-3 rounded-2xl bg-[#F97316]/8 blur-2xl" />

              <div className="relative rounded-2xl overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/hero.jpeg"
                  alt="Tanzir at sunset"
                  className="w-full object-cover object-center h-[260px] sm:h-[360px] lg:h-[520px]"
                  style={{ objectPosition: "center 30%" }}
                />
                {/* Left-edge fade — blends into bg (desktop only) */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/20 to-transparent pointer-events-none hidden lg:block" />
                {/* Top fade for mobile — blends into text above */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-transparent to-transparent pointer-events-none lg:hidden" />
                {/* Bottom dark fade */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/70 via-transparent to-transparent pointer-events-none" />
                {/* Subtle orange tint at the bottom to match the horizon */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F97316]/12 to-transparent pointer-events-none" />
              </div>

              {/* Corner accent */}
              <div className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-[#F97316]" />
              <div className="absolute bottom-3 left-3 font-mono text-[10px] text-[#F97316]/40 select-none">xelloverse</div>
            </div>

          </div>{/* end grid */}
        </section>

        {/* ── MARQUEE ── */}
        <div className="relative overflow-hidden border-y border-[#1C1C1C] py-4">
          <div className="marquee-track animate-marquee">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i} className="mx-6 text-xs font-mono text-[#3A3A3A] uppercase tracking-widest whitespace-nowrap">
                {item} <span className="text-[#F97316] mx-6">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* ── STATS ── */}
        <section className="py-16 px-6 sm:px-10">
          <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#1C1C1C]">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                data-animate data-delay={String(i + 1)}
                className="bg-[#080808] px-6 py-8 text-center"
              >
                <p className="text-3xl sm:text-4xl font-black orange-text mb-1">{stat.value}</p>
                <p className="text-xs text-[#5A5A5A] font-mono">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section className="py-16 px-6 sm:px-10">
          <div className="max-w-5xl mx-auto">
            <div data-animate className="border border-[#1C1C1C] rounded-2xl p-8 sm:p-10 bg-[#0E0E0E]">
              <p className="font-mono text-xs text-[#F97316] mb-6">// about</p>
              <div className="grid sm:grid-cols-2 gap-8 text-[#888888] leading-relaxed text-sm sm:text-base">
                <div className="space-y-4">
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
                <div className="space-y-4">
                  <p>
                    I have a{" "}
                    <span className="text-[#FAFAFA]">publication in review</span> on natural language generation
                    techniques, was runner-up at the Banglalink Hackathon 2024, and taught Python and web dev to 200+
                    students as a senior instructor at Codingal.
                  </p>
                  <p>
                    I like <span className="text-[#F97316]">mechanical watches</span>,{" "}
                    <span className="text-[#F97316]">mechanical keyboards</span>, and systems that don&apos;t break at 2am.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills" className="py-16 px-6 sm:px-10">
          <div className="max-w-5xl mx-auto">
            <p className="font-mono text-xs text-[#F97316] mb-8">// skills</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {skills.map((group, i) => (
                <div
                  key={group.category}
                  data-animate data-delay={String(i + 1)}
                  className="card-lift border border-[#1C1C1C] rounded-xl p-6 bg-[#0E0E0E]"
                >
                  <div className="flex items-center gap-2.5 mb-4">
                    <span className="text-[#F97316]">
                      <group.icon size={15} />
                    </span>
                    <h3 className="text-xs font-semibold text-[#FAFAFA] tracking-wide uppercase">
                      {group.category}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="text-xs bg-[#080808] border border-[#1C1C1C] text-[#888888] px-2.5 py-1 rounded-lg"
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

        {/* ── PROJECTS ── */}
        <section id="projects" className="py-16 px-6 sm:px-10">
          <div className="max-w-5xl mx-auto">
            <p className="font-mono text-xs text-[#F97316] mb-8">// projects</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {projects.map((project, i) => (
                <div
                  key={project.title}
                  data-animate data-delay={String(i % 2 + 1)}
                  className="card-lift border border-[#1C1C1C] rounded-xl p-6 bg-[#0E0E0E] flex flex-col group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-sm font-semibold text-[#FAFAFA] group-hover:text-[#F97316] transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2 ml-3 flex-shrink-0">
                      {project.company && (
                        <span className="text-xs text-[#5A5A5A] hidden sm:block">{project.company}</span>
                      )}
                      <span className={`text-xs px-2 py-0.5 rounded-full border font-mono ${
                        project.badge === "open source"
                          ? "text-[#F97316] border-[#F97316]/25 bg-[#F97316]/8"
                          : project.badge === "confidential"
                          ? "text-[#888888] border-[#1C1C1C]"
                          : "text-[#5A5A5A] border-[#1C1C1C]"
                      }`}>
                        {project.badge}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-[#888888] leading-relaxed mb-5 flex-1">{project.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-xs text-[#F97316]/60 bg-[#F97316]/5 border border-[#F97316]/10 px-2 py-0.5 rounded font-mono">
                          {tag}
                        </span>
                      ))}
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs text-[#5A5A5A] hover:text-[#F97316] transition-colors ml-2 flex-shrink-0"
                      >
                        github <ArrowUpRightIcon size={11} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── EXPERIENCE ── */}
        <section id="experience" className="py-16 px-6 sm:px-10">
          <div className="max-w-5xl mx-auto">
            <p className="font-mono text-xs text-[#F97316] mb-8">// experience</p>
            <div className="space-y-px bg-[#1C1C1C] rounded-2xl overflow-hidden">
              {experience.map((job, i) => (
                <div
                  key={job.company}
                  data-animate data-delay={String(i + 1)}
                  className="bg-[#0E0E0E] p-6 sm:p-8 hover:bg-[#111111] transition-colors group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <span className="text-sm font-semibold text-[#FAFAFA] group-hover:text-[#F97316] transition-colors">
                        {job.role}
                      </span>
                      <span className="text-sm text-[#5A5A5A] mx-2">@</span>
                      <span className="text-sm text-[#888888]">{job.company}</span>
                    </div>
                    <span className="font-mono text-xs text-[#5A5A5A] flex-shrink-0">{job.period}</span>
                  </div>
                  <p className="text-xs text-[#888888] leading-relaxed">{job.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-20 px-6 sm:px-10">
          <div className="max-w-5xl mx-auto">
            <div
              data-animate
              className="relative border border-[#F97316]/15 rounded-2xl p-10 sm:p-14 text-center overflow-hidden bg-[#0E0E0E]"
            >
              {/* Inner orange glow */}
              <div
                className="glow-orb absolute w-[500px] h-[300px] bg-[#F97316]/10 -top-10 left-1/2 -translate-x-1/2"
                style={{ filter: "blur(80px)" }}
              />
              <div className="relative z-10">
                <p className="font-mono text-xs text-[#F97316] mb-4">// let&apos;s work together</p>
                <h2 className="text-3xl sm:text-5xl font-black text-[#FAFAFA] mb-4 tracking-tight">
                  Not sure if I&apos;m<br />the right fit?
                </h2>
                <p className="text-[#888888] mb-8 max-w-md mx-auto text-sm sm:text-base leading-relaxed">
                  Don&apos;t guess. The AI version of me can answer anything about my skills,
                  experience, and whether I&apos;d be a good match for your role or project.
                </p>
                <button
                  onClick={() => setChatOpen(true)}
                  className="inline-flex items-center gap-2 bg-[#F97316] hover:bg-[#FB923C] text-black font-bold px-8 py-4 rounded-xl transition-colors text-sm"
                >
                  Start the interview <ArrowUpRightIcon size={15} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="py-10 px-6 sm:px-10 border-t border-[#1C1C1C]">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="font-mono text-xs text-[#5A5A5A]">© 2026 Tanzir · xelloverse</span>
              <span className="mx-3 text-[#1C1C1C]">|</span>
              <a href="mailto:mqreaper8@gmail.com" className="font-mono text-xs text-[#5A5A5A] hover:text-[#F97316] transition-colors">
                mqreaper8@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-5">
              <a href="https://linkedin.com/in/tanzir1738" target="_blank" rel="noopener noreferrer"
                className="text-[#5A5A5A] hover:text-[#F97316] transition-colors">
                <LinkedInIcon size={17} />
              </a>
              <a href="https://www.upwork.com/freelancers/~01b2deaedfeedbf200" target="_blank" rel="noopener noreferrer"
                className="text-[#5A5A5A] hover:text-[#F97316] transition-colors">
                <UpworkIcon size={17} />
              </a>
              <a href="https://www.instagram.com/xelloverse_" target="_blank" rel="noopener noreferrer"
                className="text-[#5A5A5A] hover:text-[#F97316] transition-colors">
                <InstagramIcon size={17} />
              </a>
            </div>
          </div>
        </footer>
      </div>

      {chatOpen && <ChatWidget onClose={() => setChatOpen(false)} />}
    </main>
  );
}
