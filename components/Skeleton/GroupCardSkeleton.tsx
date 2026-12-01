"use client";

import React from "react";

export function GroupCardSkeleton() {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-navy-900 p-5 shadow-sm animate-pulse">
      <div>
        {/* Topo: Logo + Badges */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-slate-200 dark:bg-slate-800 shrink-0" />
            <div className="space-y-2">
              <div className="h-4 w-36 rounded-md bg-slate-200 dark:bg-slate-800" />
              <div className="h-3 w-24 rounded-md bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>
          <div className="h-6 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
        </div>

        {/* Descrição */}
        <div className="mt-4 space-y-2">
          <div className="h-3.5 w-full rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-3.5 w-11/12 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-3.5 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
        </div>

        {/* Autor */}
        <div className="mt-4 flex items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800/80">
          <div className="h-6 w-6 rounded-full bg-slate-200 dark:bg-slate-800" />
          <div className="h-3 w-28 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>

      {/* Rodapé: Views, Comentários e Botão Juntar */}
      <div className="mt-5 flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="h-4 w-14 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-4 w-10 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
        <div className="h-9 w-24 rounded-xl bg-slate-200 dark:bg-slate-800" />
      </div>
    </div>
  );
}
