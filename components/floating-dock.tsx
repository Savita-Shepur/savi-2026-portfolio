"use client";

import * as React from "react";
import { MessageSquare, Send, Sparkles, X } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

import { cn } from "@/lib/utils";
import {
  certifications,
  education,
  experiences,
  profile,
  projects,
  skillGroups,
  skills,
} from "@/lib/content";

const WHATSAPP_URL = "https://wa.me/919175632098";

type Msg = { role: "bot" | "user"; text: string };

const SUGGESTIONS = [
  "What does Savita do?",
  "Tech skills?",
  "Show projects",
  "Experience",
  "How to get in touch?",
];

/** Offline, content-aware answers — no API key needed. */
function answer(input: string): string {
  const q = input.toLowerCase();
  const has = (...ks: string[]) => ks.some((k) => q.includes(k));

  if (has("skill", "tech", "stack", "tool", "language", "framework"))
    return skillGroups
      .map(
        (g) =>
          `${g.label}: ${skills
            .filter((s) => s.category === g.key)
            .map((s) => s.name)
            .join(", ")}`,
      )
      .join("\n");

  if (has("project", "work", "built", "case", "portfolio"))
    return `${projects.length} projects in total. Featured: ${projects
      .filter((p) => p.featured)
      .map((p) => p.title)
      .join(", ")}. Open the Work section for full case studies.`;

  if (has("experience", "job", "company", "codesage", "intern", "role"))
    return experiences
      .map(
        (e) =>
          `• ${e.position} @ ${e.company}${e.is_current ? " (current)" : ""}`,
      )
      .join("\n");

  if (has("education", "degree", "college", "study", "cgpa", "bsc"))
    return education
      .map(
        (e) => `• ${e.degree} — ${e.institution}${e.grade ? ` (${e.grade})` : ""}`,
      )
      .join("\n");

  if (has("cert"))
    return certifications
      .map((c) => `• ${c.title} — ${c.issuer}${c.ongoing ? " (ongoing)" : ""}`)
      .join("\n");

  if (has("contact", "email", "reach", "hire", "available", "connect", "touch"))
    return `${
      profile.available_for_work ? "Savita is open to opportunities. " : ""
    }Email ${profile.email}, or use the contact form below. GitHub: ${profile.github_url}.`;

  if (has("resume", "cv", "download"))
    return 'Grab the résumé from the "Download résumé" button in the header or hero.';

  if (has("who", "about", "yourself", "introduce", "hello", "hi ", "hey"))
    return profile.bio;

  return "I can tell you about Savita's skills, projects, experience, education, certifications, or how to get in touch. Try a suggestion below, or ask away.";
}

export function FloatingDock() {
  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<Msg[]>([
    {
      role: "bot",
      text: "Hi! I'm Savita's assistant. Ask me about her skills, projects, experience, or how to reach her.",
    },
  ]);
  const [input, setInput] = React.useState("");
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (open) scrollRef.current?.scrollTo({ top: 9e9, behavior: "smooth" });
  }, [messages, open]);

  function send(text: string) {
    const t = text.trim();
    if (!t) return;
    setMessages((m) => [...m, { role: "user", text: t }, { role: "bot", text: answer(t) }]);
    setInput("");
  }

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3 print:hidden">
      {/* Chat panel */}
      {open ? (
        <div className="flex h-[28rem] w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
          <div className="flex items-center justify-between gap-2 border-b border-border bg-secondary/50 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Sparkles className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold">Ask about Savita</p>
                <p className="text-[0.7rem] text-muted-foreground">
                  Instant answers · no sign-up
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={cn(
                  "flex",
                  m.role === "user" ? "justify-end" : "justify-start",
                )}
              >
                <p
                  className={cn(
                    "max-w-[85%] whitespace-pre-line break-words rounded-2xl px-3.5 py-2 text-sm leading-relaxed",
                    m.role === "user"
                      ? "rounded-br-sm bg-primary text-primary-foreground"
                      : "rounded-bl-sm bg-secondary text-secondary-foreground",
                  )}
                >
                  {m.text}
                </p>
              </div>
            ))}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-border p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question…"
              aria-label="Ask a question"
              className="h-10 flex-1 rounded-xl border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <button
              type="submit"
              aria-label="Send"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      ) : null}

      <div className="flex items-center gap-3">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-soft transition-transform hover:scale-105"
        >
          <SiWhatsapp className="h-6 w-6" />
        </a>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close assistant" : "Open assistant"}
          aria-expanded={open}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-soft transition-transform hover:scale-105"
        >
          {open ? <X className="h-5 w-5" /> : <MessageSquare className="h-5 w-5" />}
        </button>
      </div>
    </div>
  );
}
