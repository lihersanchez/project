"use client";

// Full-screen AI spotlight chat with simulated responses and markdown rendering.

import { Bot, Send, X } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { useApp } from "@/context/AppContext";
import { aiQuickSuggestions, aiSimulatedResponses } from "@/data/mockData";
import type { ChatMessage } from "@/types";

const FALLBACK_RESPONSE =
  "Entendido. Estoy analizando tu consulta... (Conecta la API real para respuestas en vivo)";

function parseMarkdown(text: string): ReactNode {
  const lines = text.split("\n");

  return lines.map((line, lineIndex) => {
    const segments: ReactNode[] = [];
    const regex = /\*\*(.+?)\*\*/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        segments.push(line.slice(lastIndex, match.index));
      }
      segments.push(
        <strong key={`bold-${lineIndex}-${match.index}`}>{match[1]}</strong>,
      );
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < line.length) {
      segments.push(line.slice(lastIndex));
    }

    return (
      <span key={`line-${lineIndex}`}>
        {segments.length > 0 ? segments : "\u00A0"}
        {lineIndex < lines.length - 1 && <br />}
      </span>
    );
  });
}

function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="rounded-2xl rounded-bl-sm border border-slate-100 bg-slate-50 px-4 py-3">
        <p className="text-sm text-slate-500">
          PyME Flow IA está escribiendo
          <span className="inline-flex gap-0.5 pl-1">
            <span className="animate-bounce delay-0">.</span>
            <span className="animate-bounce delay-150">.</span>
            <span className="animate-bounce delay-300">.</span>
          </span>
        </p>
      </div>
    </div>
  );
}

export function AISpotlight() {
  const { state, dispatch, toggleAiSpotlight } = useApp();
  const { aiSpotlightOpen, chatMessages } = state;

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const userMessageCount = chatMessages.filter((m) => m.role === "user").length;
  const showSuggestions = userMessageCount === 0 && !isTyping;

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, isTyping, scrollToBottom]);

  useEffect(() => {
    if (aiSpotlightOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 100);
      return () => clearTimeout(timer);
    }
    setInput("");
    setIsTyping(false);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, [aiSpotlightOpen]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const getResponse = (message: string): string => {
    return aiSimulatedResponses[message] ?? FALLBACK_RESPONSE;
  };

  const sendMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isTyping) return;

      const userMessage: ChatMessage = {
        id: `msg-${Date.now()}-user`,
        role: "user",
        content: trimmed,
        timestamp: new Date().toISOString(),
      };

      dispatch({ type: "ADD_CHAT_MESSAGE", payload: userMessage });
      setInput("");
      setIsTyping(true);

      const responseText = getResponse(trimmed);

      timeoutRef.current = setTimeout(() => {
        const assistantMessage: ChatMessage = {
          id: `msg-${Date.now()}-assistant`,
          role: "assistant",
          content: responseText,
          timestamp: new Date().toISOString(),
        };
        dispatch({ type: "ADD_CHAT_MESSAGE", payload: assistantMessage });
        setIsTyping(false);
        timeoutRef.current = null;
      }, 800);
    },
    [dispatch, isTyping],
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage(input);
    }
  };

  const handleBackdropClick = () => {
    toggleAiSpotlight(false);
  };

  const handleModalClick = (event: React.MouseEvent) => {
    event.stopPropagation();
  };

  if (!aiSpotlightOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/20 px-4 pt-[10vh] backdrop-blur-sm sm:items-center sm:pt-0"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-spotlight-title"
    >
      <div
        className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl transition-all duration-200"
        onClick={handleModalClick}
      >
        <header className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">
              <Bot className="h-4 w-4" />
            </span>
            <div>
              <h2
                id="ai-spotlight-title"
                className="text-sm font-semibold text-slate-900"
              >
                Asistente IA
              </h2>
              <p className="text-xs text-slate-400">PyME Flow IA</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => toggleAiSpotlight(false)}
            aria-label="Cerrar asistente"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="flex min-h-[320px] flex-1 flex-col gap-3 overflow-y-auto px-5 py-4">
          {chatMessages.map((message) => (
            <div
              key={message.id}
              className={`flex max-w-[85%] ${
                message.role === "user" ? "ml-auto justify-end" : "mr-auto justify-start"
              }`}
            >
              <div
                className={`px-4 py-2.5 text-sm leading-relaxed transition-all duration-200 ${
                  message.role === "user"
                    ? "rounded-2xl rounded-br-sm bg-slate-900 text-white"
                    : "rounded-2xl rounded-bl-sm border border-slate-100 bg-slate-50 text-slate-700"
                }`}
              >
                {message.role === "assistant"
                  ? parseMarkdown(message.content)
                  : message.content}
              </div>
            </div>
          ))}

          {isTyping && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>

        <footer className="border-t border-slate-100 px-5 py-4">
          {showSuggestions && (
            <div className="mb-3 flex flex-wrap gap-2">
              {aiQuickSuggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => sendMessage(suggestion)}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600 transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-800"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 transition-all duration-200 focus-within:border-slate-300">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Escribe tu consulta..."
              disabled={isTyping}
              className="flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 disabled:opacity-50"
            />
            <button
              type="button"
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || isTyping}
              aria-label="Enviar mensaje"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white transition-all duration-200 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
