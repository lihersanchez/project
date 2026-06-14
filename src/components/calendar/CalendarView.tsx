"use client";

import { ChevronLeft, ChevronRight, Plus, Trash2, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useApp } from "@/context/AppContext";
import type { CalendarEvent, CalendarEventType } from "@/types";

const WEEKDAYS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

const pillStyles: Record<CalendarEventType, string> = {
  confirmed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  "invoice-due": "bg-red-50 text-red-700 border-red-200",
};

const legendItems: { type: CalendarEventType; label: string }[] = [
  { type: "confirmed", label: "Cita cobrada / confirmada" },
  { type: "pending", label: "Pendiente de confirmación" },
  { type: "invoice-due", label: "Vencimiento factura" },
];

const inputClass = "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-slate-300 focus:ring-2 focus:ring-slate-100";
const labelClass = "mb-1.5 block text-xs font-medium text-slate-500";

function toDateKey(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function getMondayBasedOffset(firstDay: Date): number {
  const day = firstDay.getDay();
  return day === 0 ? 6 : day - 1;
}

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  dateKey: string;
}

interface NewEventForm {
  title: string;
  date: string;
  time: string;
  type: CalendarEventType;
}

const emptyForm = (defaultDate: string): NewEventForm => ({
  title: "",
  date: defaultDate,
  time: "",
  type: "pending",
});

export function CalendarView() {
  const { state, dispatch } = useApp();
  const [viewDate, setViewDate] = useState(() => new Date());
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [form, setForm] = useState<NewEventForm>(emptyForm(""));

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const monthLabel = new Intl.DateTimeFormat("es-ES", {
    month: "long",
    year: "numeric",
  }).format(viewDate);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    for (const event of state.calendarEvents) {
      const existing = map.get(event.date) ?? [];
      map.set(event.date, [...existing, event]);
    }
    return map;
  }, [state.calendarEvents]);

  const calendarDays = useMemo((): CalendarDay[] => {
    const today = new Date();
    const todayKey = toDateKey(today.getFullYear(), today.getMonth(), today.getDate());
    const firstOfMonth = new Date(year, month, 1);
    const offset = getMondayBasedOffset(firstOfMonth);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const totalCells = Math.ceil((offset + daysInMonth) / 7) * 7;
    const days: CalendarDay[] = [];

    for (let i = 0; i < totalCells; i++) {
      const dayNumber = i - offset + 1;
      const date = new Date(year, month, dayNumber);
      const isCurrentMonth = date.getMonth() === month;
      const dateKey = toDateKey(date.getFullYear(), date.getMonth(), date.getDate());
      days.push({ date, isCurrentMonth, isToday: dateKey === todayKey, dateKey });
    }
    return days;
  }, [year, month]);

  const openModal = (dateKey: string) => {
    setSelectedDate(dateKey);
    setForm(emptyForm(dateKey));
    setModalOpen(true);
  };

  const handleAdd = () => {
    if (!form.title.trim()) return;
    const newEvent: CalendarEvent = {
      id: `cal-${Date.now()}`,
      title: form.title.trim(),
      date: form.date,
      time: form.time || undefined,
      type: form.type,
    };
    dispatch({ type: "ADD_CALENDAR_EVENT", payload: newEvent });
    setModalOpen(false);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch({ type: "DELETE_CALENDAR_EVENT", payload: id });
  };

  return (
    <>
      <div className="rounded-2xl border border-slate-100 bg-white transition-all duration-200">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold capitalize tracking-tight text-slate-900">{monthLabel}</h2>
            <p className="mt-0.5 text-sm text-slate-500">Haz clic en un día para añadir una cita</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openModal(toDateKey(year, month, new Date().getDate()))}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-slate-800"
            >
              <Plus className="h-4 w-4" />
              Nueva cita
            </button>
            <button type="button" onClick={() => setViewDate(new Date(year, month - 1, 1))} aria-label="Mes anterior" className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => setViewDate(new Date(year, month + 1, 1))} aria-label="Mes siguiente" className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="hidden grid-cols-7 border-b border-slate-100 sm:grid">
          {WEEKDAYS.map((day) => (
            <div key={day} className="px-2 py-3 text-center text-xs font-medium uppercase tracking-wide text-slate-400">{day}</div>
          ))}
        </div>

        <div className="grid grid-cols-7">
          {calendarDays.map((day) => {
            const dayEvents = eventsByDate.get(day.dateKey) ?? [];
            return (
              <div
                key={day.dateKey}
                onClick={() => openModal(day.dateKey)}
                className={`group min-h-[88px] cursor-pointer border-b border-r border-slate-100 p-1.5 transition-all duration-200 sm:min-h-[110px] sm:p-2 ${
                  day.isCurrentMonth ? "bg-white hover:bg-slate-50/80" : "bg-slate-50/60"
                } ${day.isToday ? "bg-blue-50/40" : ""}`}
              >
                <div className="mb-1 flex justify-between">
                  <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${
                    day.isToday ? "bg-slate-900 text-white" : day.isCurrentMonth ? "text-slate-700" : "text-slate-300"
                  }`}>
                    {day.date.getDate()}
                  </span>
                  <span className="hidden h-5 w-5 items-center justify-center rounded-md text-slate-300 transition-all group-hover:flex hover:bg-slate-100 hover:text-slate-500">
                    <Plus className="h-3 w-3" />
                  </span>
                </div>

                <div className="space-y-1">
                  {dayEvents.slice(0, 2).map((event) => (
                    <div
                      key={event.id}
                      className={`group/event flex items-center justify-between truncate rounded-md border px-1.5 py-0.5 text-[10px] font-medium leading-tight sm:text-[11px] ${pillStyles[event.type]}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span className="truncate">
                        {event.time && <span className="mr-1 tabular-nums opacity-70">{event.time}</span>}
                        <span className="hidden sm:inline">{event.title}</span>
                        <span className="sm:hidden">{event.title.split(":")[0]}</span>
                      </span>
                      <button
                        type="button"
                        onClick={(e) => handleDelete(event.id, e)}
                        className="ml-1 hidden shrink-0 group-hover/event:block"
                      >
                        <Trash2 className="h-2.5 w-2.5 opacity-60 hover:opacity-100" />
                      </button>
                    </div>
                  ))}
                  {dayEvents.length > 2 && (
                    <p className="px-1 text-[10px] font-medium text-slate-400">+{dayEvents.length - 2} más</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-4 border-t border-slate-100 px-5 py-4">
          {legendItems.map((item) => (
            <div key={item.type} className="flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full border ${pillStyles[item.type]}`} />
              <span className="text-xs text-slate-500">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 px-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Nueva cita</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className={labelClass}>Título *</label>
                <input type="text" placeholder="Ej: Cita con Clínica Dental López" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputClass} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Fecha</label>
                  <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Hora</label>
                  <input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className={inputClass} />
                </div>
              </div>
              <div>
                <label className={labelClass}>Tipo</label>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as CalendarEventType })} className={inputClass}>
                  <option value="pending">Pendiente de confirmación</option>
                  <option value="confirmed">Cita cobrada / confirmada</option>
                  <option value="invoice-due">Vencimiento de factura</option>
                </select>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
                Cancelar
              </button>
              <button type="button" onClick={handleAdd} disabled={!form.title.trim()} className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-40">
                Añadir cita
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}