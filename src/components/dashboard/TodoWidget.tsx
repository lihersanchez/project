"use client";

// Pending tasks widget with checkboxes wired to global state.

import { Check, ClipboardList } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function TodoWidget() {
  const { state, toggleTodo } = useApp();
  const { todos } = state;

  const pendingCount = todos.filter((t) => !t.completed).length;

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 transition-all duration-200 hover:border-slate-200">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ClipboardList className="h-4 w-4 text-slate-400" />
          <h2 className="text-sm font-semibold text-slate-900">Tareas pendientes</h2>
        </div>
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
          {pendingCount} activas
        </span>
      </div>

      <ul className="space-y-1">
        {todos.map((todo) => (
          <li key={todo.id}>
            <button
              type="button"
              role="checkbox"
              aria-checked={todo.completed}
              onClick={() => toggleTodo(todo.id)}
              className={`flex w-full cursor-pointer items-start gap-3 rounded-xl px-2 py-2.5 transition-all duration-200 hover:bg-slate-50 ${
                todo.completed ? "opacity-50" : ""
              }`}
            >
              <span
                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all duration-200 ${
                  todo.completed
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-300 bg-white"
                }`}
              >
                {todo.completed && <Check className="h-3 w-3" strokeWidth={3} />}
              </span>
              <span
                className={`text-sm leading-snug text-slate-700 ${
                  todo.completed ? "line-through" : ""
                }`}
              >
                {todo.text}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}