'use client';

import StatCard from './components/StatCard';
import InventoryTable from './components/InventoryTable';
import MiniBarChart from './components/MiniBarChart';

// Datos simulados
const dailySalesData = [
  { name: 'Lun', value: 0 },
  { name: 'Mar', value: 0 },
  { name: 'Mie', value: 0 },
  { name: 'Jue', value: 0 },
  { name: 'Vie', value: 2500 },
  { name: 'Sab', value: 0 },
  { name: 'Dom', value: 0 },
];

const weeklySalesData = [
  { name: 'Sem 1', value: 0 },
  { name: 'Sem 2', value: 0 },
  { name: 'Sem 3', value: 0 },
  { name: 'Sem 4', value: 15000 },
];

const monthlySalesData = [
  { name: 'Ene', value: 0 },
  { name: 'Feb', value: 0 },
  { name: 'Mar', value: 0 },
  { name: 'Abr', value: 0 },
  { name: 'May', value: 0 },
  { name: 'Jun', value: 0 },
  { name: 'Jul', value: 60000 },
];

// Datos de gastos simulados
const dailyExpensesData = [
  { name: 'Lun', value: 0 },
  { name: 'Mar', value: 450 },
  { name: 'Mie', value: 0 },
  { name: 'Jue', value: 280 },
  { name: 'Vie', value: 650 },
  { name: 'Sab', value: 0 },
  { name: 'Dom', value: 0 },
];

const weeklyExpensesData = [
  { name: 'Sem 1', value: 2100 },
  { name: 'Sem 2', value: 1800 },
  { name: 'Sem 3', value: 2400 },
  { name: 'Sem 4', value: 1900 },
];

const monthlyExpensesData = [
  { name: 'Ene', value: 8500 },
  { name: 'Feb', value: 7200 },
  { name: 'Mar', value: 9100 },
  { name: 'Abr', value: 6800 },
  { name: 'May', value: 8900 },
  { name: 'Jun', value: 7600 },
  { name: 'Jul', value: 8200 },
];

const materialsData = [
  { name: 'Cemento', quantity: '500 kg', status: 'Bajo' as const },
  { name: 'Arena', quantity: '2000 kg', status: 'Medio' as const },
  { name: 'Agregado', quantity: '1000 kg', status: 'Alto' as const },
];

export default function Home() {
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
          <StatCard
            title="Ventas Diarias"
            value="$2,500"
            period="Hoy"
            percentage="+10%"
            isPositive={true}
          >
            <MiniBarChart data={dailySalesData} color="#3B82F6" />
          </StatCard>

          {/* Ventas Semanales */}
          <StatCard
            title="Ventas Semanales"
            value="$15,000"
            period="Esta Semana"
            percentage="+5%"
            isPositive={true}
          >
            <MiniBarChart data={weeklySalesData} color="#3B82F6" />
          </StatCard>

          {/* Ventas Mensuales */}
          <StatCard
            title="Ventas Mensuales"
            value="$60,000"
            period="Este Mes"
            percentage="+2%"
            isPositive={true}
          >
            <MiniBarChart data={monthlySalesData} color="#3B82F6" />
          </StatCard>
        </div>
      </div>

      {/* Gastos Section */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-3">Gastos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Gastos Diarios */}
          <StatCard
            title="Gastos Diarios"
            value="$1,380"
            period="Hoy"
            percentage="+8%"
            isPositive={false}
          >
            <MiniBarChart data={dailyExpensesData} color="#EF4444" />
          </StatCard>

          {/* Gastos Semanales */}
          <StatCard
            title="Gastos Semanales"
            value="$8,200"
            period="Esta Semana"
            percentage="-3%"
            isPositive={true}
          >
            <MiniBarChart data={weeklyExpensesData} color="#EF4444" />
          </StatCard>

          {/* Gastos Mensuales */}
          <StatCard
            title="Gastos Mensuales"
            value="$56,300"
            period="Este Mes"
            percentage="+12%"
            isPositive={false}
          >
            <MiniBarChart data={monthlyExpensesData} color="#EF4444" />
          </StatCard>
        </div>
      </div>

      {/* Resumen Section */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-3">Resumen</h2>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
          {/* Inventory Table */}
          <div className="xl:col-span-2">
            <InventoryTable materials={materialsData} />
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-4 sm:gap-6">
            <div className="bg-slate-800 rounded-lg p-4 sm:p-6 border border-slate-700">
              <h3 className="text-slate-300 text-sm font-medium mb-2">Materiales Faltantes</h3>
              <div className="text-2xl sm:text-3xl font-bold text-white">3</div>
            </div>

            <div className="bg-slate-800 rounded-lg p-4 sm:p-6 border border-slate-700">
              <h3 className="text-slate-300 text-sm font-medium mb-2">Gastos Mensuales</h3>
              <div className="text-2xl sm:text-3xl font-bold text-white">$12,000</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
