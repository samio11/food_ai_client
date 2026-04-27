"use client";
import { useState, useCallback } from "react";
import { nanoid } from "nanoid";
import Sidebar from "@/components/Sidebar";
import ChatArea from "@/components/ChatArea";
import ChatInput from "@/components/ChatInput";
import type { ChatMessage, ChatSession, ApiResponse } from "@/app/types";

const MAX_MESSAGES_PER_SESSION = 20;
const API_URL = process.env.NEXT_PUBLIC_API_URL ||"http://localhost:5000/api/v1/ai/chat";

function buildTitle(text: string): string {
  return text.length > 42 ? text.slice(0, 42) + "…" : text;
}

export default function HomePage() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const activeSession = sessions.find((s) => s.id === activeId) ?? null;

  // Create a new session
  const createSession = useCallback((): ChatSession => {
    const session: ChatSession = {
      id: nanoid(),
      title: "New Chat",
      messages: [],
      createdAt: new Date(),
    };
    setSessions((prev) => [session, ...prev]);
    setActiveId(session.id);
    return session;
  }, []);

  // Delete a session
  const deleteSession = useCallback((id: string) => {
    setSessions((prev) => {
      const filtered = prev.filter((s) => s.id !== id);
      if (id === activeId) {
        setActiveId(filtered[0]?.id ?? "");
      }
      return filtered;
    });
  }, [activeId]);

  // Select session
  const selectSession = useCallback((id: string) => {
    setActiveId(id);
  }, []);

  // Send a message
  const handleSend = useCallback(async (text: string) => {
    // Ensure we have an active session
    let sessionId = activeId;
    let session = sessions.find((s) => s.id === sessionId);
    if (!session) {
      const newSession = createSession();
      sessionId = newSession.id;
      session = newSession;
    }

    // Check message cap
    if (session.messages.length >= MAX_MESSAGES_PER_SESSION) {
      alert(`This chat has reached the ${MAX_MESSAGES_PER_SESSION}-message limit. Please start a new chat.`);
      return;
    }

    const userMsg: ChatMessage = {
      id: nanoid(),
      role: "user",
      content: text,
      timestamp: new Date(),
    };

    // Optimistically add user message
    setSessions((prev) =>
      prev.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              title: s.messages.length === 0 ? buildTitle(text) : s.title,
              messages: [...s.messages, userMsg],
            }
          : s
      )
    );

    setIsLoading(true);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json: ApiResponse = await res.json();

      const assistantMsg: ChatMessage = {
        id: nanoid(),
        role: "assistant",
        content: json.answer,
        foodData: json.data,
        sql: json.sql,
        timestamp: new Date(),
      };

      setSessions((prev) =>
        prev.map((s) =>
          s.id === sessionId
            ? { ...s, messages: [...s.messages, assistantMsg] }
            : s
        )
      );
    } catch (err) {
      const errMsg: ChatMessage = {
        id: nanoid(),
        role: "assistant",
        content: `⚠️ **Connection error.** Could not reach the Food AI server.\n\n\`${String(err)}\``,
        timestamp: new Date(),
      };
      setSessions((prev) =>
        prev.map((s) =>
          s.id === sessionId
            ? { ...s, messages: [...s.messages, errMsg] }
            : s
        )
      );
    } finally {
      setIsLoading(false);
    }
  }, [activeId, sessions, createSession]);

  return (
    <div className="relative z-10 flex h-full w-full overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        sessions={sessions}
        activeId={activeId}
        onSelect={selectSession}
        onDelete={deleteSession}
        onNew={createSession}
      />

      {/* Main chat area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top bar */}
        <header className="shrink-0 flex items-center justify-between px-6 py-4 border-b border-white/[0.06] glass">
          <div>
            <h1 className="text-sm font-semibold text-white">
              {activeSession?.title ?? "Food AI Assistant"}
            </h1>
            <p className="text-[11px] text-white/40 mt-0.5">
              {activeSession
                ? `${activeSession.messages.length}/${MAX_MESSAGES_PER_SESSION} messages`
                : "Start a conversation"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-xs text-green-400 bg-green-400/10 px-3 py-1.5 rounded-full border border-green-400/20">
              <span className="size-1.5 rounded-full bg-green-400 animate-pulse" />
              AI Online
            </span>
          </div>
        </header>

        {/* Messages */}
        <ChatArea
          messages={activeSession?.messages ?? []}
          isLoading={isLoading}
        />

        {/* Input */}
        <ChatInput onSend={handleSend} isLoading={isLoading} />
      </main>
    </div>
  );
}
