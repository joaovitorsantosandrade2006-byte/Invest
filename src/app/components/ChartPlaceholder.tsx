'use client';

import { BarChart3 } from 'lucide-react';

export default function ChartPlaceholder() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
            Visão Geral de Vendas
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Últimos 12 meses
          </p>
        </div>
        <select className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm font-medium">
          <option>Mensal</option>
          <option>Semanal</option>
          <option>Anual</option>
        </select>
      </div>

      {/* Chart Placeholder */}
      <div className="h-80 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700">
        <div className="text-center">
          <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 mb-4">
            <BarChart3 className="w-8 h-8 text-white" />
          </div>
          <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Gráfico de Análise
          </h4>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">
            Aqui será exibido o gráfico interativo com dados em tempo real
          </p>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600" />
          <span className="text-sm text-gray-600 dark:text-gray-400">Vendas</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-600" />
          <span className="text-sm text-gray-600 dark:text-gray-400">Receita</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600" />
          <span className="text-sm text-gray-600 dark:text-gray-400">Lucro</span>
        </div>
      </div>
    </div>
  );
}
