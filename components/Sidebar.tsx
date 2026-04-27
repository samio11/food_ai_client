"use client";
import { Trash2, MessageSquare, Plus, ChefHat } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChatSession } from "@/app/types";

interface Props {
  sessions: ChatSession[];
  activeId: string;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onNew: () => void;
}

export default function Sidebar({ sessions, activeId, onSelect, onDelete, onNew }: Props) {
  return (
    <aside className="w-64 shrink-0 flex flex-col h-full border-r border-white/[0.06] bg-[hsl(222,47%,5%)]">
      {/* Logo */}
      <div className="px-4 py-5 flex items-center gap-3 border-b border-white/[0.06]">
        <div className="size-9 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center shadow-[0_0_20px_hsla(221,83%,63%,0.3)]">
          <ChefHat className="size-5 text-white" />
        </div>
        <div>
          <p className="text-sm font-bold text-white leading-none">Food AI</p>
          <p className="text-[10px] text-white/40 mt-0.5">Intelligent Menu Assistant</p>
        </div>
      </div>

      {/* New chat button */}
      <div className="px-3 py-3">
        <button
          id="new-chat-btn"
          onClick={onNew}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600/80 to-violet-600/80 hover:from-blue-600 hover:to-violet-600 text-white text-sm font-medium transition-all hover:shadow-[0_0_20px_hsla(221,83%,63%,0.3)] active:scale-[0.98]"
        >
          <Plus className="size-4" />
          New Chat
        </button>
      </div>

      {/* Sessions list */}
      <div className="flex-1 overflow-y-auto px-2 space-y-0.5 pb-4">
        {sessions.length === 0 && (
          <p className="text-xs text-white/30 text-center py-8 px-4">No chats yet. Start a conversation!</p>
        )}
        {sessions.map((s) => (
          <div
            key={s.id}
            className={cn(
              "chat-item group relative flex items-start gap-2.5 px-3 py-2.5 rounded-xl cursor-pointer border-l-2 border-transparent",
              s.id === activeId ? "active" : ""
            )}
            onClick={() => onSelect(s.id)}
          >
            <MessageSquare className="size-3.5 text-white/40 shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-white/80 truncate leading-snug">{s.title}</p>
              <p className="text-[10px] text-white/30 mt-0.5">
                {s.messages.length} message{s.messages.length !== 1 ? "s" : ""} ·{" "}
                {s.createdAt.toLocaleDateString([], { month: "short", day: "numeric" })}
              </p>
            </div>
            <button
              id={`delete-chat-${s.id}`}
              onClick={(e) => { e.stopPropagation(); onDelete(s.id); }}
              className="opacity-0 group-hover:opacity-100 shrink-0 size-6 rounded-lg flex items-center justify-center hover:bg-red-500/20 hover:text-red-400 text-white/30 transition-all"
              title="Delete chat"
            >
              <Trash2 className="size-3" />
            </button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-white/[0.06]">
        <p className="text-[10px] text-white/25 text-center">
          Powered by AI · {sessions.reduce((a, s) => a + s.messages.length, 0)} messages
        </p>
      </div>
    </aside>
  );
}
