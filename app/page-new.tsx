'use client';

import Layout from './components/Layout';
import StatCard from './components/StatCard';
import InventoryTable from './components/InventoryTable';
import MiniBarChart from './components/MiniBarChart';

// Datos simulados
const dailySalesData = [
  { name: 'Lun', value: 0 },
  { name: 'Mar', value: 0 },
  { name: 'Mié', value: 0 },
  { name: 'Jue', value: 0 },
  { name: 'Vie', value: 2500 },
  { name: 'Sáb', value: 0 },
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

const materialsData = [
  { name: 'Cemento', quantity: '500 kg', status: 'Bajo' as const },
  { name: 'Arena', quantity: '2000 kg', status: 'Medio' as const },
  { name: 'Agregado', quantity: '1000 kg', status: 'Alto' as const },
];

export default function Home() {
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Dashboard</h1>
        </div>

        {/* Ventas Section */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Ventas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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

        {/* Resumen Section */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Resumen</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Inventory Table */}
            <div className="lg:col-span-2">
              <InventoryTable materials={materialsData} />
            </div>

            {/* Stats Cards */}
            <div className="space-y-6">
              <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                <h3 className="text-slate-300 text-sm font-medium mb-2">Materiales Faltantes</h3>
                <div className="text-3xl font-bold text-white">3</div>
              </div>

              <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                <h3 className="text-slate-300 text-sm font-medium mb-2">Gastos Mensuales</h3>
                <div className="text-3xl font-bold text-white">$12,000</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
