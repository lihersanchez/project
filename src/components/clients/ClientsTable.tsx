"use client";

import { ArrowDown, ArrowUp, ArrowUpDown, Plus, Trash2, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useApp } from "@/context/AppContext";
import type { Client, ClientSort, ClientSortField, PaymentStatus } from "@/types";

interface ColumnDef {
  field: ClientSortField;
  label: string;
}

const columns: ColumnDef[] = [
  { field: "nombre", label: "Nombre" },
  { field: "telefono", label: "Teléfono" },
  { field: "gmail", label: "Gmail" },
  { field: "ultimaCita", label: "Última Cita" },
  { field: "estadoPago", label: "Estado Pago" },
];

const inputClass = "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-slate-300 focus:ring-2 focus:ring-slate-100";
const labelClass = "mb-1.5 block text-xs font-medium text-slate-500";

function formatDate(dateStr: string): string {
  if (!dateStr) return "—";
  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(dateStr));
}

function compareClients(a: Client, b: Client, sort: ClientSort): number {
  const { field, direction } = sort;
  const multiplier = direction === "asc" ? 1 : -1;
  if (field === "estadoPago") {
    const order = { pendiente: 0, "al-dia": 1 };
    return (order[a.estadoPago] - order[b.estadoPago]) * multiplier;
  }
  if (field === "ultimaCita") {
    return (new Date(a.ultimaCita).getTime() - new Date(b.ultimaCita).getTime()) * multiplier;
  }
  return String(a[field]).localeCompare(String(b[field]), "es") * multiplier;
}

function PaymentPill({ client }: { client: Client }) {
  if (client.estadoPago === "al-dia") {
    return <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800">Al día</span>;
  }
  return <span className="inline-flex rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-800">Pendiente ({client.montoPendiente ?? 0}€)</span>;
}

function SortIcon({ field, sort }: { field: ClientSortField; sort: ClientSort }) {
  if (sort.field !== field) return <ArrowUpDown className="h-3.5 w-3.5 text-slate-300" />;
  return sort.direction === "asc"
    ? <ArrowUp className="h-3.5 w-3.5 text-slate-600" />
    : <ArrowDown className="h-3.5 w-3.5 text-slate-600" />;
}

interface NewClientForm {
  nombre: string;
  telefono: string;
  gmail: string;
  ultimaCita: string;
  estadoPago: PaymentStatus;
  montoPendiente: string;
}

const emptyForm: NewClientForm = {
  nombre: "",
  telefono: "",
  gmail: "",
  ultimaCita: new Date().toISOString().split("T")[0],
  estadoPago: "al-dia",
  montoPendiente: "",
};

export function ClientsTable() {
  const { state, dispatch } = useApp();
  const [sort, setSort] = useState<ClientSort>({ field: "nombre", direction: "asc" });
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<NewClientForm>(emptyForm);

  const sortedClients = useMemo(() => {
    return [...state.clients].sort((a, b) => compareClients(a, b, sort));
  }, [state.clients, sort]);

  const handleSort = (field: ClientSortField) => {
    setSort((current) =>
      current.field === field
        ? { field, direction: current.direction === "asc" ? "desc" : "asc" }
        : { field, direction: "asc" }
    );
  };

  const handleAdd = () => {
    if (!form.nombre.trim()) return;
    const newClient: Client = {
      id: `cli-${Date.now()}`,
      nombre: form.nombre.trim(),
      telefono: form.telefono.trim() || "—",
      gmail: form.gmail.trim() || "—",
      ultimaCita: form.ultimaCita || new Date().toISOString().split("T")[0],
      estadoPago: form.estadoPago,
      montoPendiente: form.estadoPago === "pendiente" ? Number(form.montoPendiente) || 0 : undefined,
    };
    dispatch({ type: "ADD_CLIENT", payload: newClient });
    setForm(emptyForm);
    setModalOpen(false);
  };

  const handleDelete = (id: string) => {
    dispatch({ type: "DELETE_CLIENT", payload: id });
  };

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white transition-all duration-200">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-slate-900">Clientes</h2>
            <p className="mt-0.5 text-sm text-slate-500">{state.clients.length} contactos registrados</p>
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-slate-800"
          >
            <Plus className="h-4 w-4" />
            Nuevo cliente
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                {columns.map((column) => (
                  <th key={column.field} className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => handleSort(column.field)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-slate-500 transition-all duration-200 hover:text-slate-800"
                    >
                      {column.label}
                      <SortIcon field={column.field} sort={sort} />
                    </button>
                  </th>
                ))}
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {sortedClients.map((client) => (
                <tr key={client.id} className="border-b border-slate-100 transition-all duration-200 last:border-b-0 hover:bg-slate-50">
                  <td className="px-4 py-3.5 font-medium text-slate-900">{client.nombre}</td>
                  <td className="px-4 py-3.5 tabular-nums text-slate-600">
                    <a href={`tel:${client.telefono.replace(/\s/g, "")}`} className="hover:text-slate-900">{client.telefono}</a>
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">
                    <a href={`mailto:${client.gmail}`} className="hover:text-slate-900">{client.gmail}</a>
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">{formatDate(client.ultimaCita)}</td>
                  <td className="px-4 py-3.5"><PaymentPill client={client} /></td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => handleDelete(client.id)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-300 transition-all duration-200 hover:bg-red-50 hover:text-red-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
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
              <h3 className="text-sm font-semibold text-slate-900">Nuevo cliente</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className={labelClass}>Nombre *</label>
                <input
                  type="text"
                  placeholder="Nombre del cliente o empresa"
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Teléfono</label>
                <input
                  type="tel"
                  placeholder="+34 600 000 000"
                  value={form.telefono}
                  onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Email</label>
                <input
                  type="email"
                  placeholder="cliente@empresa.es"
                  value={form.gmail}
                  onChange={(e) => setForm({ ...form, gmail: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Última cita</label>
                <input
                  type="date"
                  value={form.ultimaCita}
                  onChange={(e) => setForm({ ...form, ultimaCita: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Estado de pago</label>
                <select
                  value={form.estadoPago}
                  onChange={(e) => setForm({ ...form, estadoPago: e.target.value as PaymentStatus })}
                  className={inputClass}
                >
                  <option value="al-dia">Al día</option>
                  <option value="pendiente">Pendiente</option>
                </select>
              </div>
              {form.estadoPago === "pendiente" && (
                <div>
                  <label className={labelClass}>Monto pendiente (€)</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={form.montoPendiente}
                    onChange={(e) => setForm({ ...form, montoPendiente: e.target.value })}
                    className={inputClass}
                  />
                </div>
              )}
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleAdd}
                disabled={!form.nombre.trim()}
                className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-40"
              >
                Añadir cliente
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}