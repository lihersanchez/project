// src/app/page.tsx
"use client";

import { Mail, Phone, Calendar, TrendingUp } from "lucide-react"; // Agrupé los imports
import { AgendaWidget } from "@/components/dashboard/AgendaWidget";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { TodoWidget } from "@/components/dashboard/TodoWidget";
import { CalendarView } from "@/components/calendar/CalendarView";
import { ClientsTable } from "@/components/clients/ClientsTable";
import { InventoryView } from "@/components/inventory/InventoryView";
import { AccountForm } from "@/components/account/AccountForm";
import { useApp } from "@/context/AppContext";

function Dashboard() {
  const { state } = useApp();
  const { dashboardMetrics, quickContact } = state;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <MetricCard
          title="Ingresos estimados (mes)"
          value={`€ ${dashboardMetrics.ingresosMes.toLocaleString("es-ES", {
            minimumFractionDigits: 2,
          })}`}
          trend={dashboardMetrics.ingresosVariacion}
          icon={TrendingUp}
          isMonetary
        />
        <MetricCard
          title="Citas esta semana"
          value={String(dashboardMetrics.citasSemana)}
          subtitle="Próxima: hoy a las 10:00"
          icon={Calendar}
        />
        <AgendaWidget />
        <TodoWidget />
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-5 transition-all duration-200">
        <p className="mb-3 text-xs font-medium uppercase tracking-wide text-slate-400">
          Accesos rápidos
        </p>
        <div className="flex flex-wrap gap-3">
          {/* Se añadió la etiqueta <a> que faltaba */}
          <a
            href={`tel:${quickContact.telefono}`}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
          >
            <Phone className="h-4 w-4 text-slate-400" />
            Llamar
          </a>

          <a
            href={`mailto:${quickContact.email}`}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
          >
            <Mail className="h-4 w-4 text-slate-400" />
            Enviar Gmail
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  const { state } = useApp();
  const { activeSection } = state;

  const sectionMap: Record<string, React.ReactNode> = {
    dashboard: <Dashboard />,
    calendar: <CalendarView />,
    clients: <ClientsTable />,
    inventory: <InventoryView />,
    account: <AccountForm />,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      {sectionMap[activeSection] ?? <Dashboard />}
    </div>
  );
}