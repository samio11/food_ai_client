"use client";
import { useState, useRef, useEffect } from "react";
import { Send, Mic, Paperclip } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  onSend: (msg: string) => void;
  isLoading: boolean;
}

export default function ChatInput({ onSend, isLoading }: Props) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const submit = () => {
    const trimmed = value.trim();
    if (!trimmed || isLoading) return;
    onSend(trimmed);
    setValue("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  const handleInput = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 160) + "px";
  };

  // Listen for suggestion prompt events from empty state
  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<string>;
      setValue(custom.detail);
      textareaRef.current?.focus();
    };
    window.addEventListener("suggest-prompt", handler);
    return () => window.removeEventListener("suggest-prompt", handler);
  }, []);

  return (
    <div className="px-4 pb-4 pt-2">
      <div className={cn(
        "glass rounded-2xl border border-white/10 transition-all input-glow",
        isLoading && "opacity-70"
      )}>
        <div className="flex items-end gap-2 p-2 pl-4">
          <textarea
            ref={textareaRef}
            id="chat-input"
            rows={1}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onInput={handleInput}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            placeholder="Ask about our menu… e.g. 'Show me top rated desserts'"
            className="flex-1 bg-transparent resize-none text-sm text-white placeholder:text-white/30 outline-none leading-relaxed py-2 max-h-40 overflow-y-auto no-scrollbar disabled:opacity-50"
          />

          <div className="flex items-center gap-1 pb-1">
            <button
              disabled={isLoading}
              className="size-8 rounded-xl text-white/30 hover:text-white/60 hover:bg-white/5 flex items-center justify-center transition-all disabled:opacity-30"
              title="Attach"
            >
              <Paperclip className="size-4" />
            </button>
            <button
              disabled={isLoading}
              className="size-8 rounded-xl text-white/30 hover:text-white/60 hover:bg-white/5 flex items-center justify-center transition-all disabled:opacity-30"
              title="Voice"
            >
              <Mic className="size-4" />
            </button>
            <button
              id="send-btn"
              onClick={submit}
              disabled={!value.trim() || isLoading}
              className={cn(
                "size-9 rounded-xl flex items-center justify-center transition-all",
                value.trim() && !isLoading
                  ? "bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-[0_0_20px_hsla(221,83%,63%,0.4)] hover:shadow-[0_0_28px_hsla(221,83%,63%,0.6)] hover:scale-105"
                  : "bg-white/5 text-white/25 cursor-not-allowed"
              )}
              title="Send (Enter)"
            >
              <Send className="size-4" />
            </button>
          </div>
        </div>
        <p className="text-[10px] text-white/20 px-4 pb-2">
          Press <kbd className="px-1 py-0.5 rounded bg-white/10 text-white/40 font-mono text-[9px]">Enter</kbd> to send · <kbd className="px-1 py-0.5 rounded bg-white/10 text-white/40 font-mono text-[9px]">Shift+Enter</kbd> for newline
        </p>
      </div>
    </div>
  );
}
