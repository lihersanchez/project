"use client";

// Dashboard metric card with optional privacy blur on monetary values.

import type { LucideIcon } from "lucide-react";
import { TrendingUp } from "lucide-react";
import { useApp } from "@/context/AppContext";

interface MetricCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon?: LucideIcon;
  isMonetary?: boolean;
  trend?: number;
}

export function MetricCard({
  title,
  value,
  subtitle,
  icon: Icon,
  isMonetary = false,
  trend,
}: MetricCardProps) {
  const { state } = useApp();
  const { privacyMode } = state;

  const showBlur = isMonetary && privacyMode;

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 transition-all duration-200 hover:border-slate-200">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
          {title}
        </p>
        {Icon && (
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-50 text-slate-500">
            <Icon className="h-4 w-4" />
          </span>
        )}
      </div>

      <p
        className={`mt-3 text-2xl font-semibold tracking-tight text-slate-900 transition-all duration-200 ${
          showBlur ? "select-none blur-md" : ""
        }`}
        aria-hidden={showBlur}
      >
        {value}
      </p>

      {trend !== undefined && (
        <div
          className={`mt-2 flex items-center gap-1 text-sm transition-all duration-200 ${
            showBlur ? "select-none blur-md" : "text-emerald-600"
          }`}
          aria-hidden={showBlur}
        >
          <TrendingUp className="h-3.5 w-3.5" />
          <span>+{trend.toFixed(1)}% vs mes anterior</span>
        </div>
      )}

      {subtitle && !trend && (
        <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
      )}

      {showBlur && (
        <p className="mt-2 text-[11px] font-medium text-slate-400">
          Modo privacidad activo
        </p>
      )}
    </div>
  );
}
