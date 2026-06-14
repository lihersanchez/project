"use client";

// Chronological agenda list with left-border accent per event type.

import { CalendarDays } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { AgendaEventType } from "@/types";

const borderByType: Record<AgendaEventType, string> = {
  cita: "border-l-blue-400",
  entrega: "border-l-amber-400",
  factura: "border-l-red-400",
  llamada: "border-l-violet-400",
};

export function AgendaWidget() {
  const { state } = useApp();
  const events = [...state.agendaEvents].sort((a, b) =>
    a.time.localeCompare(b.time),
  );

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 transition-all duration-200 hover:border-slate-200">
      <div className="mb-4 flex items-center gap-2">
        <CalendarDays className="h-4 w-4 text-slate-400" />
        <h2 className="text-sm font-semibold text-slate-900">Agenda de hoy</h2>
      </div>

      <ul className="space-y-2">
        {events.map((event) => (
          <li
            key={event.id}
            className={`rounded-xl border border-slate-100 border-l-[3px] bg-slate-50/50 px-3 py-2.5 transition-all duration-200 hover:bg-slate-50 ${borderByType[event.type]}`}
          >
            <div className="flex items-start gap-3">
              <span className="shrink-0 text-xs font-semibold tabular-nums text-slate-500">
                {event.time}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-800">{event.title}</p>
                {event.subtitle && (
                  <p className="mt-0.5 text-xs text-amber-600">{event.subtitle}</p>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
