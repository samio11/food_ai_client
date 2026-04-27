"use client";
import { useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import { Bot, User, ChevronDown, Code2 } from "lucide-react";
import { cn } from "@/lib/utils";
import FoodCard from "@/components/FoodCard";
import type { ChatMessage } from "@/app/types";

function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 msg-enter">
      <div className="size-8 rounded-full glass flex items-center justify-center shrink-0 border border-primary/30">
        <Bot className="size-4 text-primary" />
      </div>
      <div className="glass rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
        <span className="typing-dot size-1.5 rounded-full bg-primary/70 inline-block" />
        <span className="typing-dot size-1.5 rounded-full bg-primary/70 inline-block" />
        <span className="typing-dot size-1.5 rounded-full bg-primary/70 inline-block" />
      </div>
    </div>
  );
}

function SqlBlock({ sql }: { sql: string }) {
  return (
    <details className="mt-2 group">
      <summary className="flex items-center gap-1.5 text-xs text-white/40 cursor-pointer hover:text-white/70 transition-colors list-none">
        <Code2 className="size-3" />
        <span>View SQL</span>
        <ChevronDown className="size-3 group-open:rotate-180 transition-transform" />
      </summary>
      <pre className="mt-2 p-3 bg-black/40 border border-white/10 rounded-lg text-[10px] font-mono text-cyan-300 overflow-x-auto whitespace-pre-wrap leading-relaxed">
        {sql}
      </pre>
    </details>
  );
}

interface Props {
  messages: ChatMessage[];
  isLoading: boolean;
}

export default function ChatArea({ messages, isLoading }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  if (messages.length === 0 && !isLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-6 px-6 py-12 text-center">
        <div className="relative">
          <div className="size-20 rounded-2xl glass flex items-center justify-center border border-primary/30 shadow-[0_0_40px_hsla(221,83%,63%,0.2)]">
            <Bot className="size-10 text-primary" />
          </div>
          <div className="absolute -inset-2 rounded-3xl bg-primary/5 blur-xl -z-10" />
        </div>
        <div>
          <h2 className="text-2xl font-bold gradient-text mb-2">Food AI Assistant</h2>
          <p className="text-sm text-white/50 max-w-sm">
            Ask me anything about our menu — ratings, prices, dietary info, cuisines, and more.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg mt-2">
          {[
            "🍰 Top rated desserts",
            "🌶️ Spicy dishes under $10",
            "🥗 Gluten-free options",
            "⭐ Featured items",
          ].map((s) => (
            <button
              key={s}
              className="glass rounded-xl px-4 py-3 text-sm text-white/60 hover:text-white hover:border-primary/40 border border-transparent transition-all text-left"
              onClick={() => {
                const ev = new CustomEvent("suggest-prompt", { detail: s.replace(/^[^\s]+\s/, "") });
                window.dispatchEvent(ev);
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={cn("flex items-start gap-3 msg-enter", msg.role === "user" && "flex-row-reverse")}
        >
          {/* Avatar */}
          <div className={cn(
            "size-8 rounded-full flex items-center justify-center shrink-0 border",
            msg.role === "assistant"
              ? "glass border-primary/30"
              : "bg-gradient-to-br from-blue-600 to-violet-600 border-blue-500/30"
          )}>
            {msg.role === "assistant"
              ? <Bot className="size-4 text-primary" />
              : <User className="size-4 text-white" />
            }
          </div>

          {/* Bubble */}
          <div className={cn("max-w-[82%] flex flex-col gap-2", msg.role === "user" && "items-end")}>
            <div className={cn(
              "px-4 py-3 rounded-2xl text-sm leading-relaxed",
              msg.role === "user"
                ? "bg-gradient-to-br from-blue-600 to-violet-600 text-white rounded-tr-sm"
                : "glass rounded-tl-sm text-white/85"
            )}>
              {msg.role === "assistant" ? (
                <div className="prose prose-invert prose-sm max-w-none">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              ) : (
                msg.content
              )}
              {msg.sql && msg.role === "assistant" && <SqlBlock sql={msg.sql} />}
            </div>

            {/* Food cards grid */}
            {msg.foodData && msg.foodData.length > 0 && (
              <div className="w-full mt-1">
                <p className="text-[11px] text-white/40 mb-2 ml-1">
                  {msg.foodData.length} results
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                  {msg.foodData.map((item, i) => (
                    <FoodCard key={item.id} item={item} index={i} />
                  ))}
                </div>
              </div>
            )}

            <span className="text-[10px] text-white/25 px-1">
              {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </span>
          </div>
        </div>
      ))}
      {isLoading && <TypingIndicator />}
      <div ref={bottomRef} />
    </div>
  );
}
