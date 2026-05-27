"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import clsx from "clsx";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface LeadData {
  name: string;
  email: string;
  context: string;
}

interface ChatWidgetProps {
  onClose: () => void;
}

export default function ChatWidget({ onClose }: ChatWidgetProps) {
  const [step, setStep] = useState<"lead" | "chat">("lead");
  const [lead, setLead] = useState<LeadData>({ name: "", email: "", context: "" });
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [leadError, setLeadError] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (step === "chat") {
      inputRef.current?.focus();
    }
  }, [step]);

  const startChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lead.name.trim() || !lead.email.trim() || !lead.context.trim()) {
      setLeadError("All fields required.");
      return;
    }
    setLeadError("");

    const opener: Message = {
      role: "user",
      content: `Hi, I'm ${lead.name}. ${lead.context}`,
    };
    setMessages([opener]);
    setStep("chat");

    await streamResponse([opener], lead);
  };

  const streamResponse = useCallback(
    async (msgs: Message[], leadData?: LeadData) => {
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

        if (!res.ok) throw new Error("API error");

        const reader = res.body!.getReader();
        const decoder = new TextDecoder();
        let assistantMsg = "";

        setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          assistantMsg += decoder.decode(value, { stream: true });
          setMessages((prev) => {
            const updated = [...prev];
            updated[updated.length - 1] = {
              role: "assistant",
              content: assistantMsg,
            };
            return updated;
          });
        }
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "Something went wrong on my end. Try refreshing.",
          },
        ]);
      } finally {
        setIsStreaming(false);
      }
    },
    []
  );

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
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(e as unknown as React.FormEvent);
    }
  };

  const suggestions = [
    "What AI projects have you built?",
    "Are you open to internships?",
    "Tell me about your Upwork work",
    "What's your experience with RAG pipelines?",
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full sm:max-w-2xl h-[90vh] sm:h-[80vh] bg-[#0F0F14] border border-[#1E1E26] rounded-t-2xl sm:rounded-2xl flex flex-col overflow-hidden shadow-2xl shadow-purple-900/20 animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#1E1E26] flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center text-sm font-bold">
                T
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-[#0F0F14]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Tanzir</p>
              <p className="text-xs text-[#64748B]">AI Engineer · xelloverse</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#64748B] hover:text-white transition-colors p-1.5 hover:bg-[#1E1E26] rounded-lg"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Lead capture form */}
        {step === "lead" && (
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="w-full max-w-md">
              <div className="mb-6 text-center">
                <p className="text-2xl font-semibold text-white mb-1">Hey — let&apos;s talk.</p>
                <p className="text-[#64748B] text-sm">Quick intro first, then you can ask me anything.</p>
              </div>
              <form onSubmit={startChat} className="space-y-3">
                <input
                  type="text"
                  placeholder="Your name"
                  value={lead.name}
                  onChange={(e) => setLead({ ...lead, name: e.target.value })}
                  className="w-full bg-[#141418] border border-[#1E1E26] rounded-xl px-4 py-3 text-sm text-white placeholder-[#64748B] focus:outline-none focus:border-purple-500 transition-colors"
                />
                <input
                  type="email"
                  placeholder="Your email"
                  value={lead.email}
                  onChange={(e) => setLead({ ...lead, email: e.target.value })}
                  className="w-full bg-[#141418] border border-[#1E1E26] rounded-xl px-4 py-3 text-sm text-white placeholder-[#64748B] focus:outline-none focus:border-purple-500 transition-colors"
                />
                <textarea
                  placeholder="What are you looking for? (e.g. hiring for a role, a freelance project, internship, collaboration...)"
                  value={lead.context}
                  onChange={(e) => setLead({ ...lead, context: e.target.value })}
                  rows={3}
                  className="w-full bg-[#141418] border border-[#1E1E26] rounded-xl px-4 py-3 text-sm text-white placeholder-[#64748B] focus:outline-none focus:border-purple-500 transition-colors resize-none"
                />
                {leadError && (
                  <p className="text-red-400 text-xs">{leadError}</p>
                )}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-semibold py-3 rounded-xl text-sm hover:opacity-90 transition-opacity"
                >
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
              {/* Suggestions (before any assistant reply) */}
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
                      className="text-xs bg-[#141418] border border-[#1E1E26] text-[#A78BFA] px-3 py-1.5 rounded-full hover:border-purple-500 transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={clsx("flex gap-2", {
                    "flex-row-reverse": msg.role === "user",
                  })}
                >
                  {msg.role === "assistant" && (
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      T
                    </div>
                  )}
                  <div
                    className={clsx(
                      "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed chat-message",
                      {
                        "bg-purple-600/20 border border-purple-500/30 text-white":
                          msg.role === "user",
                        "bg-[#141418] border border-[#1E1E26] text-[#E2E8F0]":
                          msg.role === "assistant",
                      }
                    )}
                  >
                    {msg.content || (
                      <span className="inline-flex gap-1 items-center text-[#64748B]">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-bounce [animation-delay:0ms]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-bounce [animation-delay:150ms]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-bounce [animation-delay:300ms]" />
                      </span>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={sendMessage}
              className="px-4 pb-4 pt-2 border-t border-[#1E1E26] flex gap-2 flex-shrink-0"
            >
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me anything..."
                rows={1}
                disabled={isStreaming}
                className="flex-1 bg-[#141418] border border-[#1E1E26] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#64748B] focus:outline-none focus:border-purple-500 transition-colors resize-none disabled:opacity-50"
                style={{ maxHeight: "120px" }}
              />
              <button
                type="submit"
                disabled={isStreaming || !input.trim()}
                className="w-10 h-10 mt-0.5 bg-gradient-to-br from-purple-600 to-cyan-500 rounded-xl flex items-center justify-center disabled:opacity-40 transition-opacity flex-shrink-0"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                  <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" />
                </svg>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
