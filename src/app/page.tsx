'use client';

import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import StatsCards from './components/StatsCards';
import ChartPlaceholder from './components/ChartPlaceholder';
import DataTable from './components/DataTable';
import PricingSection from './components/PricingSection';
import { StatCard, TableRow } from './types';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tableData, setTableData] = useState<TableRow[]>([]);

  // Initialize data from localStorage or use default
  useEffect(() => {
    const savedData = localStorage.getItem('dashboardTableData');
    if (savedData) {
      setTableData(JSON.parse(savedData));
    } else {
      // Default data
      const defaultData: TableRow[] = [
        {
          id: '1',
          name: 'Zé da Silva',
          email: 'ze.silva@email.com',
          status: 'active',
          role: 'Admin',
          date: '15/01/2024',
        },
        {
          id: '2',
          name: 'Mariazinha Santos',
          email: 'mari.santos@email.com',
          status: 'active',
          role: 'Editor',
          date: '12/01/2024',
        },
        {
          id: '3',
          name: 'Pedrinho Oliveira',
          email: 'pedrinho.oliveira@email.com',
          status: 'pending',
          role: 'Viewer',
          date: '10/01/2024',
        },
        {
          id: '4',
          name: 'Aninha Costa',
          email: 'aninha.costa@email.com',
          status: 'active',
          role: 'Editor',
          date: '08/01/2024',
        },
        {
          id: '5',
          name: 'Carlão Ferreira',
          email: 'carlao.ferreira@email.com',
          status: 'inactive',
          role: 'Viewer',
          date: '05/01/2024',
        },
        {
          id: '6',
          name: 'Ju Alves',
          email: 'ju.alves@email.com',
          status: 'active',
          role: 'Admin',
          date: '03/01/2024',
        },
        {
          id: '7',
          name: 'Beto Lima',
          email: 'beto.lima@email.com',
          status: 'pending',
          role: 'Editor',
          date: '01/01/2024',
        },
        {
          id: '8',
          name: 'Fê Souza',
          email: 'fe.souza@email.com',
          status: 'active',
          role: 'Viewer',
          date: '28/12/2023',
        },
      ];
      setTableData(defaultData);
      localStorage.setItem('dashboardTableData', JSON.stringify(defaultData));
    }
  }, []);

  // Save to localStorage when data changes
  const handleDataChange = (newData: TableRow[]) => {
    setTableData(newData);
    localStorage.setItem('dashboardTableData', JSON.stringify(newData));
  };

  // Stats data
  const stats: StatCard[] = [
    {
      id: '1',
      title: 'Total de Usuários',
      value: '2,543',
      change: '+12.5%',
      trend: 'up',
      icon: 'users',
    },
    {
      id: '2',
      title: 'Receita Mensal',
      value: 'R$ 45.2K',
      change: '+8.2%',
      trend: 'up',
      icon: 'dollar',
    },
    {
      id: '3',
      title: 'Taxa de Conversão',
      value: '3.24%',
      change: '-2.1%',
      trend: 'down',
      icon: 'percent',
    },
    {
      id: '4',
      title: 'Vendas Totais',
      value: '892',
      change: '+15.3%',
      trend: 'up',
      icon: 'shopping',
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <main className="flex-1 overflow-x-hidden">
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-gray-100">
                Painel do Chefão
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                E aí, parceiro! Bora ver como tá o negócio hoje.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors text-sm font-medium">
                Exportar
              </button>
              <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-lg hover:shadow-cyan-500/50 transition-all text-sm font-medium">
                Novo Usuário
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-6 lg:p-8 space-y-6 lg:space-y-8">
          {/* Stats Cards */}
          <section>
            <StatsCards stats={stats} />
          </section>

          {/* Chart */}
          <section>
            <ChartPlaceholder />
          </section>

          {/* Pricing Section */}
          <section>
            <PricingSection />
          </section>

          {/* Data Table */}
          <section>
            <DataTable data={tableData} onDataChange={handleDataChange} />
          </section>
        </div>
      </main>
    </div>
  );
}
