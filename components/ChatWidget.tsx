"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import clsx from "clsx";
import { SendIcon, XIcon } from "@/components/Icons";

interface Message { role: "user" | "assistant"; content: string; }
interface LeadData { name: string; email: string; context: string; }
interface ChatWidgetProps { onClose: () => void; }

export default function ChatWidget({ onClose }: ChatWidgetProps) {
  const [step, setStep] = useState<"lead" | "chat">("lead");
  const [lead, setLead] = useState<LeadData>({ name: "", email: "", context: "" });
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [leadError, setLeadError] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);
  useEffect(() => { if (step === "chat") inputRef.current?.focus(); }, [step]);

  const streamResponse = useCallback(async (msgs: Message[], leadData?: LeadData) => {
    setIsStreaming(true);
    const visitorContext = leadData
      ? `Name: ${leadData.name}, Email: ${leadData.email}, What they're looking for: ${leadData.context}`
      : undefined;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: msgs, visitorContext }),
      });
      if (!res.ok) throw new Error();
      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      let text = "";
      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        text += decoder.decode(value, { stream: true });
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: "assistant", content: text };
          return updated;
        });
      }
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: "Something went wrong. Try refreshing." }]);
    } finally {
      setIsStreaming(false);
    }
  }, []);

  const startChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lead.name.trim() || !lead.email.trim() || !lead.context.trim()) {
      setLeadError("All fields required.");
      return;
    }
    setLeadError("");

    // Fire-and-forget lead notification — never blocks the chat
    fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: lead.name, email: lead.email, context: lead.context }),
    }).catch(() => {});

    const opener: Message = { role: "user", content: `Hi, I'm ${lead.name}. ${lead.context}` };
    setMessages([opener]);
    setStep("chat");
    await streamResponse([opener], lead);
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isStreaming) return;
    const userMsg: Message = { role: "user", content: trimmed };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput("");
    await streamResponse(updated);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(e as unknown as React.FormEvent); }
  };

  const suggestions = [
    "What AI projects have you built?",
    "Are you open to internships?",
    "Tell me about your Upwork work",
    "What's your experience with RAG?",
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full sm:max-w-2xl h-[92dvh] sm:h-[80vh] bg-[#080808] border border-[#1C1C1C] rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden shadow-2xl shadow-orange-900/10 animate-[slideUp_0.4s_ease-out_forwards]"
        style={{ animation: "slideUp 0.4s cubic-bezier(0.16,1,0.3,1) forwards" }}
      >
        <style>{`@keyframes slideUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }`}</style>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#1C1C1C] flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-9 h-9 rounded-full bg-[#F97316] flex items-center justify-center text-sm font-bold text-black">T</div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-[#080808]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#FAFAFA]">Tanzir</p>
              <p className="text-xs text-[#5A5A5A]">AI Engineer · xelloverse</p>
            </div>
          </div>
          <button onClick={onClose} className="text-[#5A5A5A] hover:text-[#FAFAFA] transition-colors p-1.5 hover:bg-[#1C1C1C] rounded-lg">
            <XIcon size={18} />
          </button>
        </div>

        {/* Lead form */}
        {step === "lead" && (
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="w-full max-w-md">
              <div className="mb-7 text-center">
                <p className="text-2xl font-bold text-[#FAFAFA] mb-1">Hey — let&apos;s talk.</p>
                <p className="text-[#5A5A5A] text-sm">Quick intro first, then ask me anything.</p>
              </div>
              <form onSubmit={startChat} className="space-y-3">
                <input
                  type="text" placeholder="Your name" value={lead.name}
                  onChange={(e) => setLead({ ...lead, name: e.target.value })}
                  className="w-full bg-[#0E0E0E] border border-[#1C1C1C] rounded-xl px-4 py-3 text-sm text-[#FAFAFA] placeholder-[#5A5A5A] focus:outline-none focus:border-[#F97316]/40 transition-colors"
                />
                <input
                  type="email" placeholder="Your email" value={lead.email}
                  onChange={(e) => setLead({ ...lead, email: e.target.value })}
                  className="w-full bg-[#0E0E0E] border border-[#1C1C1C] rounded-xl px-4 py-3 text-sm text-[#FAFAFA] placeholder-[#5A5A5A] focus:outline-none focus:border-[#F97316]/40 transition-colors"
                />
                <textarea
                  placeholder="What are you looking for? (hiring, freelance project, internship, collaboration...)"
                  value={lead.context}
                  onChange={(e) => setLead({ ...lead, context: e.target.value })}
                  rows={3}
                  className="w-full bg-[#0E0E0E] border border-[#1C1C1C] rounded-xl px-4 py-3 text-sm text-[#FAFAFA] placeholder-[#5A5A5A] focus:outline-none focus:border-[#F97316]/40 transition-colors resize-none"
                />
                {leadError && <p className="text-red-400 text-xs">{leadError}</p>}
                <button type="submit" className="w-full bg-[#F97316] hover:bg-[#FB923C] text-black font-semibold py-3 rounded-full text-sm transition-all hover:shadow-[0_0_30px_rgba(249,115,22,0.3)]">
                  Start the conversation →
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Chat */}
        {step === "chat" && (
          <>
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2 mb-2">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => {
                        const msg: Message = { role: "user", content: s };
                        const updated = [...messages, msg];
                        setMessages(updated);
                        streamResponse(updated);
                      }}
                      className="text-xs bg-[#0E0E0E] border border-[#1C1C1C] text-[#F97316] px-3 py-1.5 rounded-full hover:border-[#F97316]/30 transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {messages.map((msg, i) => (
                <div key={i} className={clsx("flex gap-2", { "flex-row-reverse": msg.role === "user" })}>
                  {msg.role === "assistant" && (
                    <div className="w-7 h-7 rounded-full bg-[#F97316] flex items-center justify-center text-xs font-bold text-black flex-shrink-0 mt-0.5">T</div>
                  )}
                  <div className={clsx(
                    "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed chat-message",
                    {
                      "bg-[#F97316]/10 border border-[#F97316]/20 text-[#FAFAFA]": msg.role === "user",
                      "bg-[#0E0E0E] border border-[#1C1C1C] text-[#CCCCCC]": msg.role === "assistant",
                    }
                  )}>
                    {msg.content || (
                      <span className="inline-flex gap-1 items-center text-[#5A5A5A]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] animate-bounce [animation-delay:0ms]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] animate-bounce [animation-delay:150ms]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] animate-bounce [animation-delay:300ms]" />
                      </span>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <form
              onSubmit={sendMessage}
              className="px-4 pt-2 border-t border-[#1C1C1C] flex gap-2 flex-shrink-0"
              style={{ paddingBottom: "calc(1rem + env(safe-area-inset-bottom))" }}
            >
              <textarea
                ref={inputRef} value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me anything..."
                rows={1} disabled={isStreaming}
                className="flex-1 bg-[#0E0E0E] border border-[#1C1C1C] rounded-xl px-4 py-2.5 text-sm text-[#FAFAFA] placeholder-[#5A5A5A] focus:outline-none focus:border-[#F97316]/30 transition-colors resize-none disabled:opacity-40"
                style={{ maxHeight: "120px" }}
              />
              <button
                type="submit" disabled={isStreaming || !input.trim()}
                className="w-10 h-10 mt-0.5 bg-[#F97316] hover:bg-[#FB923C] rounded-xl flex items-center justify-center disabled:opacity-30 transition-colors flex-shrink-0 text-black"
              >
                <SendIcon size={15} />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
