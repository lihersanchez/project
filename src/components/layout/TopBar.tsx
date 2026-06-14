"use client";

// Top application bar with smart search, privacy mode toggle, and user profile.

import { Eye, EyeOff, Search, User } from "lucide-react";
import { useApp } from "@/context/AppContext";

function formatToday(): string {
  return new Intl.DateTimeFormat("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
}

export function TopBar() {
  const { state, togglePrivacy, toggleAiSpotlight, setSection } = useApp();
  const { privacyMode, account } = state;
  const firstName = account.perfil.nombre.split(" ")[0];

  const openSpotlight = () => {
    toggleAiSpotlight(true);
    setSection("ai-help");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/80 backdrop-blur-md">
      <div className="flex flex-col gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex items-center gap-3">
          {/* Mobile brand */}
          <div className="flex items-center gap-2 md:hidden">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-xs font-semibold text-white">
              P
            </div>
            <span className="text-sm font-semibold tracking-tight text-slate-900">
              PyME Flow IA
            </span>
          </div>

          {/* Smart search trigger */}
          <button
            type="button"
            onClick={openSpotlight}
            className="flex flex-1 items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-left transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 sm:max-w-md"
          >
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <span className="flex-1 truncate text-sm text-slate-400">
              Buscador Inteligente...
            </span>
            <kbd className="hidden items-center gap-0.5 rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-400 sm:inline-flex">
              ⌘K
            </kbd>
          </button>

          {/* Privacy mode */}
          <button
            type="button"
            onClick={togglePrivacy}
            aria-label={privacyMode ? "Desactivar modo privacidad" : "Activar modo privacidad"}
            aria-pressed={privacyMode}
            title={privacyMode ? "Modo privacidad activo" : "Modo privacidad"}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 ${
              privacyMode
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700"
            }`}
          >
            {privacyMode ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>

          {/* User profile */}
          <button
            type="button"
            onClick={() => setSection("account")}
            className="flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 transition-all duration-200 hover:border-slate-300 hover:bg-slate-50"
          >
            <span className="hidden text-sm font-medium text-slate-700 sm:inline">
              Cuenta: {firstName}
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
              <User className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>

        <p className="hidden text-sm capitalize text-slate-500 sm:block">
          {formatToday()}
        </p>
      </div>
    </header>
  );
}
