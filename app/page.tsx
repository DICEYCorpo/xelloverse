"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

const ChatWidget = dynamic(() => import("@/components/ChatWidget"), {
  ssr: false,
});

const skills = [
  {
    category: "AI & Agents",
    items: ["LangChain", "LangGraph", "Multi-agent systems", "RAG pipelines", "Vector databases", "Prompt engineering"],
    color: "purple",
  },
  {
    category: "LLM APIs",
    items: ["Anthropic Claude API", "OpenAI Assistants API", "Ollama", "Hugging Face", "Open Router"],
    color: "cyan",
  },
  {
    category: "Backend & Cloud",
    items: ["Python", "FastAPI", "GCP (Cloud Run, Functions)", "AWS (EC2, GPU)", "Docker", "CI/CD"],
    color: "purple",
  },
  {
    category: "Automation",
    items: ["Zapier", "Make", "N8N", "HubSpot", "API integrations", "Web scraping"],
    color: "cyan",
  },
];

const projects = [
  {
    title: "Diamond Swing AI",
    description:
      "AI-powered swing trading analysis tool. Processes financial market data with LLMs to generate trade signals and risk assessments.",
    tags: ["Python", "LLMs", "FastAPI", "Docker"],
    link: "https://github.com/DICEYCorpo/diamond-swing-ai",
    status: "open source",
  },
  {
    title: "Tender & RFP Automation",
    description:
      "Full-stack SaaS platform that automates tender and RFP workflows for enterprises. LLM-powered draft generation and review.",
    tags: ["Python", "LangChain", "GCP", "CI/CD"],
    link: null,
    status: "confidential",
    company: "Sequesto BV",
  },
  {
    title: "AI Cold Calling System",
    description:
      "Scripted AI voice calling system for sales automation. Delivered a 45% increase in client conversion rate.",
    tags: ["Python", "OpenAI", "Prompt Engineering"],
    link: null,
    status: "confidential",
  },
  {
    title: "Multi-Agent & RAG Systems",
    description:
      "80+ automation and AI agent projects on Upwork — RAG pipelines, LangChain integrations, agentic workflow automation, AI chatbots.",
    tags: ["LangGraph", "RAG", "Zapier/Make/N8N"],
    link: null,
    status: "various",
  },
];

const stats = [
  { label: "Upwork Revenue", value: "$70K+" },
  { label: "Projects Delivered", value: "80+" },
  { label: "Client Rating", value: "5.0 ★" },
  { label: "Students Taught", value: "200+" },
];

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <main className="relative min-h-screen bg-[#0B0B0F] text-[#F1F5F9] overflow-x-hidden">
      {/* Background stars */}
      <div className="stars" />

      {/* Glow orbs */}
      <div
        className="glow-orb w-[500px] h-[500px] bg-purple-600/10 -top-32 -left-32"
        style={{ position: "fixed" }}
      />
      <div
        className="glow-orb w-[400px] h-[400px] bg-cyan-500/8 top-1/2 -right-48"
        style={{ position: "fixed" }}
      />

      <div className="relative z-10">
        {/* NAV */}
        <nav className="fixed top-0 left-0 right-0 z-40 px-6 py-4 flex items-center justify-between backdrop-blur-md bg-[#0B0B0F]/70 border-b border-[#1E1E26]/50">
          <span className="font-mono text-sm font-semibold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            xelloverse
          </span>
          <div className="flex items-center gap-4">
            <a
              href="#projects"
              className="text-xs text-[#64748B] hover:text-white transition-colors hidden sm:block"
            >
              projects
            </a>
            <a
              href="#skills"
              className="text-xs text-[#64748B] hover:text-white transition-colors hidden sm:block"
            >
              skills
            </a>
            <a
              href="https://linkedin.com/in/tanzir1738"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#64748B] hover:text-white transition-colors hidden sm:block"
            >
              linkedin ↗
            </a>
            <button
              onClick={() => setChatOpen(true)}
              className="text-xs bg-gradient-to-r from-purple-600 to-cyan-500 text-white px-3 py-1.5 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Interview me
            </button>
          </div>
        </nav>

        {/* HERO */}
        <section className="min-h-screen flex items-center justify-center px-6 pt-20">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-[#141418] border border-[#1E1E26] rounded-full px-4 py-1.5 text-xs text-[#A78BFA] mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-slow" />
              Open to opportunities · Sydney, AU
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold leading-tight mb-4">
              <span className="text-white">AI Engineer</span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">
                that ships.
              </span>
            </h1>

            <p className="text-[#94A3B8] text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              I build AI agents, RAG pipelines, and automation systems — things that actually work in production.
              {" "}
              <span className="text-white">80+ projects delivered, $70K+ on Upwork.</span>
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => setChatOpen(true)}
                className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity text-sm"
              >
                Interview me — see if I&apos;m the fit →
              </button>
              <a
                href="https://linkedin.com/in/tanzir1738"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-[#141418] border border-[#1E1E26] text-white font-semibold px-6 py-3 rounded-xl hover:border-[#2D2D3A] transition-colors text-sm text-center"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="py-12 px-6">
          <div className="max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#141418] border border-[#1E1E26] rounded-xl p-4 text-center"
              >
                <p className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-xs text-[#64748B] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section className="py-16 px-6">
          <div className="max-w-3xl mx-auto">
            <div className="bg-[#141418] border border-[#1E1E26] rounded-2xl p-6 sm:p-8">
              <p className="font-mono text-xs text-[#64748B] mb-4">// about</p>
              <div className="space-y-3 text-[#CBD5E1] leading-relaxed">
                <p>
                  I&apos;m Tanzir — an AI automation engineer based in Sydney, currently doing my Master&apos;s in
                  AI at Macquarie University. I&apos;ve been freelancing on Upwork since 2022, building AI agents
                  and automation systems for clients worldwide.
                </p>
                <p>
                  Most recently at{" "}
                  <span className="text-white font-medium">Sequesto BV</span> (Belgium), where I built full-stack
                  features for a SaaS platform automating enterprise tender workflows. Before that at{" "}
                  <span className="text-white font-medium">VRSEN AI</span>, where I cut hallucination rates by
                  ~40% with a production OpenAI Assistants integration.
                </p>
                <p>
                  I like mechanical watches, mechanical keyboards, and systems that don&apos;t break at 2am.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="py-16 px-6">
          <div className="max-w-3xl mx-auto">
            <p className="font-mono text-xs text-[#64748B] mb-6">// skills</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {skills.map((group) => (
                <div
                  key={group.category}
                  className="bg-[#141418] border border-[#1E1E26] rounded-xl p-5 hover:border-[#2D2D3A] transition-colors"
                >
                  <h3
                    className={`text-xs font-semibold mb-3 ${
                      group.color === "purple" ? "text-purple-400" : "text-cyan-400"
                    }`}
                  >
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="text-xs bg-[#0B0B0F] border border-[#1E1E26] text-[#94A3B8] px-2.5 py-1 rounded-lg"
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

        {/* PROJECTS */}
        <section id="projects" className="py-16 px-6">
          <div className="max-w-3xl mx-auto">
            <p className="font-mono text-xs text-[#64748B] mb-6">// projects</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {projects.map((project) => (
                <div
                  key={project.title}
                  className="bg-[#141418] border border-[#1E1E26] rounded-xl p-5 hover:border-purple-500/30 transition-colors group flex flex-col"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-sm font-semibold text-white group-hover:text-purple-300 transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                      {project.company && (
                        <span className="text-xs text-cyan-400/70 hidden sm:block">{project.company}</span>
                      )}
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full border ${
                          project.status === "open source"
                            ? "text-green-400 border-green-400/30 bg-green-400/10"
                            : project.status === "confidential"
                            ? "text-yellow-400/70 border-yellow-400/20 bg-yellow-400/5"
                            : "text-[#64748B] border-[#1E1E26]"
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-[#94A3B8] leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs text-purple-400/70 bg-purple-400/5 border border-purple-400/10 px-2 py-0.5 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[#64748B] hover:text-cyan-400 transition-colors ml-2 flex-shrink-0"
                      >
                        github ↗
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="py-20 px-6">
          <div className="max-w-3xl mx-auto">
            <div className="relative bg-gradient-to-r from-purple-600/20 to-cyan-500/10 border border-purple-500/20 rounded-2xl p-8 sm:p-10 text-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 to-transparent" />
              <div className="relative z-10">
                <p className="font-mono text-xs text-purple-400 mb-3">// let&apos;s work together</p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  Not sure if I&apos;m the right fit?
                </h2>
                <p className="text-[#94A3B8] mb-6 text-sm sm:text-base">
                  Don&apos;t guess — interview me. The AI version of me can answer your questions about my skills,
                  experience, and whether I&apos;d be a good match for your role or project.
                </p>
                <button
                  onClick={() => setChatOpen(true)}
                  className="bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity text-sm"
                >
                  Start the interview →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="py-8 px-6 border-t border-[#1E1E26]">
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="font-mono text-xs text-[#64748B]">
              © 2025 Tanzir · xelloverse
            </span>
            <div className="flex items-center gap-4 text-xs text-[#64748B]">
              <a
                href="mailto:mqreaper8@gmail.com"
                className="hover:text-white transition-colors"
              >
                mqreaper8@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/tanzir1738"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                linkedin ↗
              </a>
              <a
                href="https://instagram.com/xelloverse"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                @xelloverse ↗
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Chat Widget */}
      {chatOpen && <ChatWidget onClose={() => setChatOpen(false)} />}
    </main>
  );
}
