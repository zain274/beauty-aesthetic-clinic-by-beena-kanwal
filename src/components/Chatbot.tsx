"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

const GREETING: Msg = {
  role: "assistant",
  content:
    "Assalam-o-Alaikum! 👋 I'm the virtual assistant for Beauty & Aesthetic Clinic by Beena Kanwal. Ask me about our treatments, timings, or how to book an appointment.",
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, loading]);

  async function send() {
    const text = input.trim();
    if (!text || loading) return;
    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { role: "assistant", content: data.reply ?? data.error ?? "Something went wrong." },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "Network error — please try again or call us directly." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {open && (
        <div className="mb-3 w-[calc(100vw-2.5rem)] max-w-sm h-[28rem] bg-white rounded-2xl shadow-2xl border border-rose-100 flex flex-col overflow-hidden animate-fade-up">
          <div className="bg-gradient-to-r from-rose-600 to-rose-500 text-white px-4 py-3 flex items-center justify-between">
            <div>
              <p className="font-semibold text-sm">Clinic Assistant</p>
              <p className="text-[11px] text-rose-50/80">Typically replies instantly</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat">
              <X size={18} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3 bg-rose-50/40">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] text-sm px-3 py-2 rounded-2xl leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto bg-rose-500 text-white rounded-br-sm"
                    : "mr-auto bg-white text-maroon-900 border border-rose-100 rounded-bl-sm"
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="mr-auto bg-white border border-rose-100 rounded-2xl rounded-bl-sm px-3 py-2 flex items-center gap-2 text-sm text-rose-500">
                <Loader2 size={14} className="animate-spin" /> Typing…
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="p-2.5 border-t border-rose-100 flex items-center gap-2 bg-white">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask about treatments, timings…"
              className="flex-1 text-sm px-3 py-2 rounded-full border border-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-300"
            />
            <button
              onClick={send}
              disabled={loading}
              className="w-9 h-9 shrink-0 rounded-full bg-rose-500 hover:bg-rose-600 disabled:opacity-50 text-white flex items-center justify-center"
              aria-label="Send"
            >
              <Send size={15} />
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full bg-rose-500 hover:bg-rose-600 shadow-xl text-white flex items-center justify-center transition-transform hover:scale-105"
        aria-label="Open chat"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  );
}
