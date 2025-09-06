'use client';

import { useMemo } from 'react';
import { LazyStatCard, LazyInventoryTable, LazyMiniBarChart } from './components/LazyComponents';

// Datos simulados - memoizados para mejor performance
const createSalesData = () => [
  { name: 'Lun', value: 0 },
  { name: 'Mar', value: 0 },
  { name: 'Mie', value: 0 },
  { name: 'Jue', value: 0 },
  { name: 'Vie', value: 2500 },
  { name: 'Sab', value: 0 },
  { name: 'Dom', value: 0 },
];

const createWeeklySalesData = () => [
  { name: 'Sem 1', value: 0 },
  { name: 'Sem 2', value: 0 },
  { name: 'Sem 3', value: 0 },
  { name: 'Sem 4', value: 15000 },
];

const createMonthlySalesData = () => [
  { name: 'Ene', value: 0 },
  { name: 'Feb', value: 0 },
  { name: 'Mar', value: 0 },
  { name: 'Abr', value: 0 },
  { name: 'May', value: 0 },
  { name: 'Jun', value: 0 },
  { name: 'Jul', value: 60000 },
];

const createDailyExpensesData = () => [
  { name: 'Lun', value: 0 },
  { name: 'Mar', value: 450 },
  { name: 'Mie', value: 0 },
  { name: 'Jue', value: 280 },
  { name: 'Vie', value: 650 },
  { name: 'Sab', value: 0 },
  { name: 'Dom', value: 0 },
];

const createWeeklyExpensesData = () => [
  { name: 'Sem 1', value: 2100 },
  { name: 'Sem 2', value: 1800 },
  { name: 'Sem 3', value: 2400 },
  { name: 'Sem 4', value: 1900 },
];

const createMonthlyExpensesData = () => [
  { name: 'Ene', value: 8200 },
  { name: 'Feb', value: 7800 },
  { name: 'Mar', value: 9100 },
  { name: 'Abr', value: 8500 },
  { name: 'May', value: 7900 },
  { name: 'Jun', value: 8800 },
  { name: 'Jul', value: 9200 },
];

const createMaterialsData = () => [
  { name: 'Cemento', quantity: '120 kg', status: 'Alto' as const },
  { name: 'Arena', quantity: '85 m³', status: 'Bajo' as const },
  { name: 'Grava', quantity: '200 m³', status: 'Alto' as const },
  { name: 'Ladrillos', quantity: '25 unidades', status: 'Bajo' as const },
  { name: 'Hierro', quantity: '150 kg', status: 'Alto' as const },
];

export default function Home() {
  // Memoizar todos los datos para evitar recreaciones
  const chartData = useMemo(() => ({
    dailySales: createSalesData(),
    weeklySales: createWeeklySalesData(),
    monthlySales: createMonthlySalesData(),
    dailyExpenses: createDailyExpensesData(),
    weeklyExpenses: createWeeklyExpensesData(),
    monthlyExpenses: createMonthlyExpensesData(),
  }), []);

  const materialsData = useMemo(() => createMaterialsData(), []);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="mb-3">
        <h1 className="text-xl sm:text-2xl font-bold text-white">Dashboard</h1>
      </div>

      {/* Ventas Section */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-3">Ventas</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Ventas Diarias */}
          <LazyStatCard
            title="Ventas Diarias"
            value="$2,500"
            period="Hoy"
            percentage="+10%"
            isPositive={true}
          >
            <LazyMiniBarChart data={chartData.dailySales} color="#3B82F6" />
          </LazyStatCard>

          {/* Ventas Semanales */}
          <LazyStatCard
            title="Ventas Semanales"
            value="$15,000"
            period="Esta semana"
            percentage="+25%"
            isPositive={true}
          >
            <LazyMiniBarChart data={chartData.weeklySales} color="#3B82F6" />
          </LazyStatCard>

          {/* Ventas Mensuales */}
          <LazyStatCard
            title="Ventas Mensuales"
            value="$60,000"
            period="Este mes"
            percentage="+15%"
            isPositive={true}
          >
            <LazyMiniBarChart data={chartData.monthlySales} color="#3B82F6" />
          </LazyStatCard>
        </div>
      </div>

      {/* Gastos Section */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-3">Gastos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Gastos Diarios */}
          <LazyStatCard
            title="Gastos Diarios"
            value="$1,380"
            period="Hoy"
            percentage="+5%"
            isPositive={false}
          >
            <LazyMiniBarChart data={chartData.dailyExpenses} color="#EF4444" />
          </LazyStatCard>

          {/* Gastos Semanales */}
          <LazyStatCard
            title="Gastos Semanales"
            value="$8,200"
            period="Esta semana"
            percentage="-3%"
            isPositive={true}
          >
            <LazyMiniBarChart data={chartData.weeklyExpenses} color="#EF4444" />
          </LazyStatCard>

          {/* Gastos Mensuales */}
          <LazyStatCard
            title="Gastos Mensuales"
            value="$8,500"
            period="Este mes"
            percentage="+8%"
            isPositive={false}
          >
            <LazyMiniBarChart data={chartData.monthlyExpenses} color="#EF4444" />
          </LazyStatCard>
        </div>
      </div>

      {/* Inventory Section */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
          <h2 className="text-lg font-semibold text-white mb-2 sm:mb-0">Inventario de Materiales</h2>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-lg">
          <LazyInventoryTable materials={materialsData} />
        </div>
      </div>
    </div>
  );
}
