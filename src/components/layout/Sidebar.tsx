"use client";

// Primary navigation — desktop sidebar and mobile bottom nav for all 6 modules.

import {
  Bot,
  Calendar,
  LayoutDashboard,
  Package,
  Settings,
  Users,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { AppSection } from "@/types";

interface NavItem {
  id: AppSection;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  opensSpotlight?: boolean;
}

const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", shortLabel: "Inicio", icon: LayoutDashboard },
  { id: "calendar", label: "Calendario", shortLabel: "Agenda", icon: Calendar },
  { id: "clients", label: "Clientes", shortLabel: "Clientes", icon: Users },
  { id: "inventory", label: "Inventario", shortLabel: "Stock", icon: Package },
  { id: "ai-help", label: "Ayuda (IA)", shortLabel: "IA", icon: Bot, opensSpotlight: true },
  { id: "account", label: "Cuenta", shortLabel: "Cuenta", icon: Settings },
];

function NavButton({
  item,
  isActive,
  onClick,
  variant,
}: {
  item: NavItem;
  isActive: boolean;
  onClick: () => void;
  variant: "sidebar" | "mobile";
}) {
  const Icon = item.icon;

  if (variant === "mobile") {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={item.label}
        aria-current={isActive ? "page" : undefined}
        className={`flex flex-1 flex-col items-center gap-1 px-1 py-2 transition-all duration-200 ${
          isActive ? "text-slate-900" : "text-slate-400 hover:text-slate-600"
        }`}
      >
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-xl transition-all duration-200 ${
            isActive ? "bg-slate-900 text-white shadow-sm" : ""
          }`}
        >
          <Icon className="h-[18px] w-[18px]" />
        </span>
        <span className="text-[10px] font-medium leading-none">{item.shortLabel}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
        isActive
          ? "bg-slate-900 text-white shadow-sm"
          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
      }`}
    >
      <Icon
        className={`h-[18px] w-[18px] shrink-0 transition-all duration-200 ${
          isActive ? "text-white" : "text-slate-400 group-hover:text-slate-600"
        }`}
      />
      {item.label}
    </button>
  );
}

export function Sidebar() {
  const { state, setSection, toggleAiSpotlight } = useApp();

  const handleNavClick = (item: NavItem) => {
    setSection(item.id);
    if (item.opensSpotlight) {
      toggleAiSpotlight(true);
    }
  };

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden h-full w-56 shrink-0 flex-col border-r border-slate-100 bg-white md:flex">
        <div className="flex items-center gap-2.5 border-b border-slate-100 px-5 py-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-sm font-semibold text-white">
            P
          </div>
          <div>
            <p className="text-sm font-semibold tracking-tight text-slate-900">
              PyME Flow IA
            </p>
            <p className="text-[11px] text-slate-400">Micro-ERP</p>
          </div>
        </div>

        <nav className="flex flex-1 flex-col gap-1 p-3" aria-label="Navegación principal">
          {navItems.map((item) => (
            <NavButton
              key={item.id}
              item={item}
              isActive={state.activeSection === item.id}
              onClick={() => handleNavClick(item)}
              variant="sidebar"
            />
          ))}
        </nav>

        <div className="border-t border-slate-100 px-4 py-4">
          <p className="text-[11px] text-slate-400">
            En línea · Servidor Privado v1.0
          </p>
          <p className="mt-0.5 text-[11px] text-slate-400">
            Latencia IA: 120ms
          </p>
        </div>
      </aside>

      {/* Mobile bottom nav */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 flex border-t border-slate-100 bg-white/90 px-2 pb-[env(safe-area-inset-bottom)] pt-1 backdrop-blur-md md:hidden"
        aria-label="Navegación móvil"
      >
        {navItems.map((item) => (
          <NavButton
            key={item.id}
            item={item}
            isActive={state.activeSection === item.id}
            onClick={() => handleNavClick(item)}
            variant="mobile"
          />
        ))}
      </nav>
    </>
  );
}
