"use client";

import { Package, Plus, Trash2, Truck, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useApp } from "@/context/AppContext";
import type { InventoryTab, Product } from "@/types";

const tabs: { id: InventoryTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "stock", label: "Stock de Productos", icon: Package },
  { id: "proveedores", label: "Contactos Proveedores", icon: Truck },
];

const inputClass = "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-slate-300 focus:ring-2 focus:ring-slate-100";
const labelClass = "mb-1.5 block text-xs font-medium text-slate-500";

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(value);
}

interface NewProductForm {
  nombre: string;
  sku: string;
  categoria: string;
  stock: string;
  minStock: string;
  precioUnitario: string;
}

const emptyForm: NewProductForm = {
  nombre: "",
  sku: "",
  categoria: "",
  stock: "",
  minStock: "",
  precioUnitario: "",
};

export function InventoryView() {
  const { state, dispatch } = useApp();
  const [activeTab, setActiveTab] = useState<InventoryTab>("stock");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<NewProductForm>(emptyForm);

  const supplierMap = useMemo(() => {
    return new Map(state.suppliers.map((s) => [s.id, s.nombre]));
  }, [state.suppliers]);

  const lowStockCount = state.products.filter((p) => p.stock < p.minStock).length;

  const handleAdd = () => {
    if (!form.nombre.trim()) return;
    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      nombre: form.nombre.trim(),
      sku: form.sku.trim() || `SKU-${Date.now()}`,
      categoria: form.categoria.trim() || "General",
      stock: Number(form.stock) || 0,
      minStock: Number(form.minStock) || 0,
      precioUnitario: Number(form.precioUnitario) || 0,
      proveedorId: state.suppliers[0]?.id ?? "",
    };
    dispatch({ type: "ADD_PRODUCT", payload: newProduct });
    setForm(emptyForm);
    setModalOpen(false);
  };

  const handleDelete = (id: string) => {
    dispatch({ type: "DELETE_PRODUCT", payload: id });
  };

  return (
    <>
      <div className="rounded-2xl border border-slate-100 bg-white transition-all duration-200">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-slate-900">Inventario</h2>
            <p className="mt-0.5 text-sm text-slate-500">
              {state.products.length} productos · {state.suppliers.length} proveedores
              {lowStockCount > 0 && (
                <span className="text-amber-600"> · {lowStockCount} requieren reabastecimiento</span>
              )}
            </p>
          </div>
          {activeTab === "stock" && (
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-slate-800"
            >
              <Plus className="h-4 w-4" />
              Nuevo producto
            </button>
          )}
        </div>

        <div className="flex gap-1 border-b border-slate-100 px-5 pt-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-t-xl border-b-2 px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive ? "border-slate-900 text-slate-900" : "border-transparent text-slate-500 hover:text-slate-700"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === "stock" ? (
          <div className="max-h-[520px] overflow-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="sticky top-0 z-10 bg-white shadow-[0_1px_0_0_rgb(241_245_249)]">
                <tr className="border-b border-slate-100">
                  {["Producto", "SKU", "Categoría", "Stock", "Mínimo", "Precio", "Proveedor", "Alerta", ""].map((h) => (
                    <th key={h} className="px-4 py-3 text-xs font-medium uppercase tracking-wide text-slate-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {state.products.map((product) => {
                  const isLowStock = product.stock < product.minStock;
                  return (
                    <tr
                      key={product.id}
                      className={`border-b border-slate-100 transition-all duration-200 last:border-b-0 hover:bg-slate-50 ${isLowStock ? "bg-amber-50 hover:bg-amber-50/80" : ""}`}
                    >
                      <td className="px-4 py-3.5 font-medium text-slate-900">{product.nombre}</td>
                      <td className="px-4 py-3.5 font-mono text-xs text-slate-500">{product.sku}</td>
                      <td className="px-4 py-3.5 text-slate-600">{product.categoria}</td>
                      <td className={`px-4 py-3.5 tabular-nums ${isLowStock ? "font-semibold text-amber-800" : "text-slate-600"}`}>{product.stock}</td>
                      <td className="px-4 py-3.5 tabular-nums text-slate-600">{product.minStock}</td>
                      <td className="px-4 py-3.5 tabular-nums text-slate-600">{formatCurrency(product.precioUnitario)}</td>
                      <td className="px-4 py-3.5 text-slate-600">{supplierMap.get(product.proveedorId) ?? "—"}</td>
                      <td className="px-4 py-3.5">
                        {isLowStock ? (
                          <span className="inline-flex rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-800">⚠️ Reabastecer</span>
                        ) : (
                          <span className="text-xs text-slate-300">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() => handleDelete(product.id)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-300 transition-all duration-200 hover:bg-red-50 hover:text-red-500"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="max-h-[520px] overflow-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="sticky top-0 z-10 bg-white shadow-[0_1px_0_0_rgb(241_245_249)]">
                <tr className="border-b border-slate-100">
                  {["Empresa", "Contacto", "Teléfono", "Email", "Categoría"].map((h) => (
                    <th key={h} className="px-4 py-3 text-xs font-medium uppercase tracking-wide text-slate-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {state.suppliers.map((supplier) => (
                  <tr key={supplier.id} className="border-b border-slate-100 transition-all duration-200 last:border-b-0 hover:bg-slate-50">
                    <td className="px-4 py-3.5 font-medium text-slate-900">{supplier.nombre}</td>
                    <td className="px-4 py-3.5 text-slate-600">{supplier.contacto}</td>
                    <td className="px-4 py-3.5 tabular-nums text-slate-600">
                      <a href={`tel:${supplier.telefono.replace(/\s/g, "")}`} className="hover:text-slate-900">{supplier.telefono}</a>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">
                      <a href={`mailto:${supplier.email}`} className="hover:text-slate-900">{supplier.email}</a>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{supplier.categoria}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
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
              <h3 className="text-sm font-semibold text-slate-900">Nuevo producto</h3>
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
                <input type="text" placeholder="Nombre del producto" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} className={inputClass} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>SKU</label>
                  <input type="text" placeholder="SKU-001" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Categoría</label>
                  <input type="text" placeholder="General" value={form.categoria} onChange={(e) => setForm({ ...form, categoria: e.target.value })} className={inputClass} />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className={labelClass}>Stock</label>
                  <input type="number" placeholder="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Mínimo</label>
                  <input type="number" placeholder="0" value={form.minStock} onChange={(e) => setForm({ ...form, minStock: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Precio (€)</label>
                  <input type="number" placeholder="0.00" value={form.precioUnitario} onChange={(e) => setForm({ ...form, precioUnitario: e.target.value })} className={inputClass} />
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
                Cancelar
              </button>
              <button type="button" onClick={handleAdd} disabled={!form.nombre.trim()} className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-40">
                Añadir producto
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}