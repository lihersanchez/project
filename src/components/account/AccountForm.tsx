"use client";

// Account settings form with three sections and per-section save feedback.

import { Check, Gift, Receipt, User } from "lucide-react";
import { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import type { AffiliateProgram, BillingData, UserProfile } from "@/types";

type SavedSection = "perfil" | "facturacion" | "afiliados" | null;

const inputClassName =
  "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-slate-300 focus:ring-2 focus:ring-slate-100";

const labelClassName = "mb-1.5 block text-xs font-medium text-slate-500";

function SaveButton({
  onClick,
  saved,
  label = "Guardar",
}: {
  onClick: () => void;
  saved: boolean;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 ${
        saved
          ? "bg-emerald-50 text-emerald-700"
          : "bg-slate-900 text-white hover:bg-slate-800"
      }`}
    >
      {saved ? (
        <>
          Guardado <Check className="h-3.5 w-3.5" />
        </>
      ) : (
        label
      )}
    </button>
  );
}

export function AccountForm() {
  const { state, dispatch } = useApp();
  const { account } = state;

  const [perfil, setPerfil] = useState<UserProfile>(account.perfil);
  const [facturacion, setFacturacion] = useState<BillingData>(account.facturacion);
  const [afiliados, setAfiliados] = useState<AffiliateProgram>(account.afiliados);
  const [savedSection, setSavedSection] = useState<SavedSection>(null);

  useEffect(() => {
    setPerfil(account.perfil);
    setFacturacion(account.facturacion);
    setAfiliados(account.afiliados);
  }, [account]);

  useEffect(() => {
    if (!savedSection) return;
    const timer = setTimeout(() => setSavedSection(null), 2000);
    return () => clearTimeout(timer);
  }, [savedSection]);

  const handleSavePerfil = () => {
    dispatch({ type: "UPDATE_PROFILE", payload: perfil });
    setSavedSection("perfil");
  };

  const handleSaveFacturacion = () => {
    dispatch({ type: "UPDATE_BILLING", payload: facturacion });
    setSavedSection("facturacion");
  };

  const handleSaveAfiliados = () => {
    dispatch({ type: "UPDATE_AFFILIATES", payload: afiliados });
    setSavedSection("afiliados");
  };

  const affiliateProgress = Math.min(
    100,
    Math.round((afiliados.mesesGratis / afiliados.mesesMaximos) * 100),
  );

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-slate-900">
          Cuenta
        </h2>
        <p className="mt-0.5 text-sm text-slate-500">
          Gestiona tu perfil, facturación y programa de afiliados
        </p>
      </div>

      {/* Section 1: Perfil del autónomo */}
      <section className="rounded-2xl border border-slate-100 bg-white p-6 transition-all duration-200">
        <div className="mb-5 flex items-center gap-2 border-b border-slate-100 pb-4">
          <User className="h-4 w-4 text-slate-400" />
          <h3 className="text-sm font-semibold text-slate-900">
            Perfil del autónomo
          </h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="nombre" className={labelClassName}>
              Nombre completo
            </label>
            <input
              id="nombre"
              type="text"
              value={perfil.nombre}
              onChange={(e) => setPerfil({ ...perfil, nombre: e.target.value })}
              className={inputClassName}
            />
          </div>
          <div>
            <label htmlFor="email" className={labelClassName}>
              Gmail
            </label>
            <input
              id="email"
              type="email"
              value={perfil.email}
              onChange={(e) => setPerfil({ ...perfil, email: e.target.value })}
              className={inputClassName}
            />
          </div>
          <div>
            <label htmlFor="telefono" className={labelClassName}>
              Teléfono
            </label>
            <input
              id="telefono"
              type="tel"
              value={perfil.telefono}
              onChange={(e) => setPerfil({ ...perfil, telefono: e.target.value })}
              className={inputClassName}
            />
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <SaveButton
            onClick={handleSavePerfil}
            saved={savedSection === "perfil"}
          />
        </div>
      </section>

      {/* Section 2: Datos de facturación */}
      <section className="rounded-2xl border border-slate-100 bg-white p-6 transition-all duration-200">
        <div className="mb-5 flex items-center gap-2 border-b border-slate-100 pb-4">
          <Receipt className="h-4 w-4 text-slate-400" />
          <h3 className="text-sm font-semibold text-slate-900">
            Datos de facturación
          </h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="nombreEmpresa" className={labelClassName}>
              Nombre empresa
            </label>
            <input
              id="nombreEmpresa"
              type="text"
              value={facturacion.nombreEmpresa}
              onChange={(e) =>
                setFacturacion({ ...facturacion, nombreEmpresa: e.target.value })
              }
              className={inputClassName}
            />
          </div>
          <div>
            <label htmlFor="cifNif" className={labelClassName}>
              CIF / NIF
            </label>
            <input
              id="cifNif"
              type="text"
              value={facturacion.cifNif}
              onChange={(e) =>
                setFacturacion({ ...facturacion, cifNif: e.target.value })
              }
              className={inputClassName}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="direccion" className={labelClassName}>
              Dirección fiscal
            </label>
            <input
              id="direccion"
              type="text"
              value={facturacion.direccion}
              onChange={(e) =>
                setFacturacion({ ...facturacion, direccion: e.target.value })
              }
              className={inputClassName}
            />
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <SaveButton
            onClick={handleSaveFacturacion}
            saved={savedSection === "facturacion"}
          />
        </div>
      </section>

      {/* Section 3: Programa de afiliados */}
      <section className="rounded-2xl border border-slate-100 bg-white p-6 transition-all duration-200">
        <div className="mb-5 flex items-center gap-2 border-b border-slate-100 pb-4">
          <Gift className="h-4 w-4 text-slate-400" />
          <h3 className="text-sm font-semibold text-slate-900">
            Programa de afiliados
          </h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Meses gratis acumulados</span>
            <span className="font-semibold text-slate-900">
              {afiliados.mesesGratis} / {afiliados.mesesMaximos} meses
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-slate-900 transition-all duration-500"
              style={{ width: `${affiliateProgress}%` }}
            />
          </div>

          <p className="text-sm text-slate-500">
            Has referido{" "}
            <span className="font-medium text-slate-700">
              {afiliados.clientesReferidos} clientes
            </span>
            . Cada referido activo te acerca a más meses gratis.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="mesesGratis" className={labelClassName}>
                Meses gratis
              </label>
              <input
                id="mesesGratis"
                type="number"
                min={0}
                max={afiliados.mesesMaximos}
                value={afiliados.mesesGratis}
                onChange={(e) =>
                  setAfiliados({
                    ...afiliados,
                    mesesGratis: Number(e.target.value),
                  })
                }
                className={inputClassName}
              />
            </div>
            <div>
              <label htmlFor="clientesReferidos" className={labelClassName}>
                Clientes referidos
              </label>
              <input
                id="clientesReferidos"
                type="number"
                min={0}
                value={afiliados.clientesReferidos}
                onChange={(e) =>
                  setAfiliados({
                    ...afiliados,
                    clientesReferidos: Number(e.target.value),
                  })
                }
                className={inputClassName}
              />
            </div>
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <SaveButton
            onClick={handleSaveAfiliados}
            saved={savedSection === "afiliados"}
          />
        </div>
      </section>
    </div>
  );
}
