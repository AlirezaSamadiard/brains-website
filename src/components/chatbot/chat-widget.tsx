"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  MessageSquare,
  X,
  Send,
  Trash2,
  Loader2,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/components/site/language-context";

function BrainGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M11 8c-1.5 0-3 1-3 3 0 1 .5 1.7 1 2-1 .5-1.5 1.3-1.5 2.5 0 1.7 1.3 3 3.5 3V8z" />
      <path d="M13 8c1.5 0 3 1 3 3 0 1-.5 1.7-1 2 1 .5 1.5 1.3 1.5 2.5 0 1.7-1.3 3-3.5 3V8z" />
      <line x1="12" y1="7" x2="12" y2="19" />
    </svg>
  );
}

type Msg = { role: "user" | "assistant"; content: string };

function genSessionId() {
  if (typeof window === "undefined") return "anon";
  let id = window.localStorage.getItem("bb-chat-session");
  if (!id) {
    id = "sess-" + Math.random().toString(36).slice(2, 10);
    window.localStorage.setItem("bb-chat-session", id);
  }
  return id;
}

export function ChatWidget() {
  const { t, lang } = useLang();
  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<Msg[]>([{ role: "assistant", content: t.chat.welcome }]);
  const [input, setInput] = React.useState("");
  const [sending, setSending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [hasNew, setHasNew] = React.useState(true);
  const scrollerRef = React.useRef<HTMLDivElement>(null);
  const sessionIdRef = React.useRef<string>("anon");
  // Track the lang the welcome message was rendered in, so we can refresh it when the user toggles.
  const welcomeLangRef = React.useRef<string>(lang);

  React.useEffect(() => {
    sessionIdRef.current = genSessionId();
  }, []);

  // If the user toggles language and they haven't sent a message yet, refresh the welcome.
  React.useEffect(() => {
    if (lang !== welcomeLangRef.current && messages.length === 1) {
      setMessages([{ role: "assistant", content: t.chat.welcome }]);
      welcomeLangRef.current = lang;
    }
  }, [lang, t.chat.welcome, messages.length]);

  React.useEffect(() => {
    const el = scrollerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open]);

  React.useEffect(() => {
    if (open) setHasNew(false);
  }, [open]);

  async function send() {
    const text = input.trim();
    if (!text || sending) return;

    const userMsg: Msg = { role: "user", content: text };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setSending(true);
    setError(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          sessionId: sessionIdRef.current,
          lang,
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.error || "request failed");
      }
      const data = await res.json();
      setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
    } catch (e: any) {
      setError(e?.message ?? "something went wrong");
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: t.chat.oof,
        },
      ]);
    } finally {
      setSending(false);
    }
  }

  async function clearChat() {
    try {
      await fetch(`/api/chat?sessionId=${sessionIdRef.current}`, {
        method: "DELETE",
      });
    } catch {
      /* ignore */
    }
    setMessages([{ role: "assistant", content: t.chat.welcome }]);
    setError(null);
  }

  return (
    <>
      {/* Floating button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? t.chat.close : t.chat.open}
        className={cn(
          "fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-black text-white shadow-lg transition-all hover:scale-105",
          !open && "animate-bb-pulse"
        )}
      >
        {open ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
        {!open && hasNew && (
          <span className="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-white text-[10px] font-bold text-black">
            1
          </span>
        )}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-24 right-5 z-50 flex h-[min(600px,calc(100vh-7rem))] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-black/15 bg-white shadow-2xl sm:right-5">
          {/* header */}
          <div className="flex items-center justify-between border-b border-black/10 bg-white px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="relative grid h-9 w-9 place-items-center rounded-full bg-black text-white">
                <BrainGlyph className="h-5 w-5" />
                <span className="absolute -right-0 -top-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
              </span>
              <div>
                <div className="text-sm font-semibold leading-tight text-black">
                  {t.chat.title}
                </div>
                <div className="text-xs text-neutral-500">
                  {t.chat.subtitle}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={clearChat}
                aria-label={t.chat.clear}
                className="grid h-8 w-8 place-items-center rounded-lg text-neutral-500 hover:bg-neutral-100 hover:text-black"
              >
                <Trash2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.chat.close}
                className="grid h-8 w-8 place-items-center rounded-lg text-neutral-500 hover:bg-neutral-100 hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* messages */}
          <div
            ref={scrollerRef}
            className="flex-1 overflow-y-auto bg-[#F5F4F0] p-4"
          >
            <div className="flex flex-col gap-3">
              {messages.map((m, i) => (
                <MessageBubble key={i} m={m} />
              ))}
              {sending && (
                <div className="flex items-center gap-2 self-start rounded-2xl rounded-bl-sm border border-black/10 bg-white px-3.5 py-2.5 text-sm text-neutral-700 shadow-sm">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-black" />
                  <span>{t.chat.thinking}</span>
                </div>
              )}
            </div>
          </div>

          {/* suggestion chips when only welcome */}
          {messages.length === 1 && (
            <div className="flex flex-wrap gap-1.5 border-t border-black/10 px-3 py-2.5">
              {t.chat.suggestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setInput(q)}
                  className="rounded-full border border-black/15 bg-white px-2.5 py-1 text-xs text-neutral-800 transition-colors hover:bg-neutral-100"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* input */}
          <div className="border-t border-black/10 bg-white p-3">
            {error && (
              <p className="mb-2 text-xs text-red-600">{error}</p>
            )}
            <div className="flex items-end gap-2">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
                placeholder={t.chat.placeholder}
                rows={1}
                disabled={sending}
                className="min-h-[44px] max-h-32 resize-none rounded-2xl border-black/15 bg-[#F5F4F0] text-sm shadow-inner focus-visible:ring-black/30"
              />
              <Button
                type="button"
                onClick={send}
                disabled={sending || !input.trim()}
                size="icon"
                className="h-11 w-11 shrink-0 rounded-full bg-black text-white hover:bg-neutral-800"
                aria-label={t.chat.send}
              >
                {sending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </Button>
            </div>
            <p className="mt-1.5 flex items-center gap-1 text-[10px] text-neutral-500">
              <Sparkles className="h-3 w-3 text-black" />
              {t.chat.poweredBy}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

function MessageBubble({ m }: { m: Msg }) {
  const isUser = m.role === "user";
  return (
    <div
      className={cn(
        "flex flex-col max-w-[85%]",
        isUser ? "items-end self-end" : "items-start self-start"
      )}
    >
      <div
        className={cn(
          "rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm whitespace-pre-wrap break-words",
          isUser
            ? "rounded-br-sm bg-black text-white"
            : "rounded-bl-sm bg-white text-black border border-black/10"
        )}
      >
        {m.content}
      </div>
    </div>
  );
}
