'use client';

import { useMemo, useState } from 'react';
import { Download, FileText, Plus } from 'lucide-react';
import { LazyDataTable } from '../components/LazyComponents';

// Datos de ejemplo para gastos
const expensesData = [
  {
    id: 'GAS001',
    fecha: '2024-12-01',
    concepto: 'Compra Cemento Portland',
    categoria: 'Materiales',
    proveedor: 'Cementos del Norte',
    monto: 375000,
    descripcion: '30 sacos de cemento Portland',
  },
  {
    id: 'GAS002',
    fecha: '2024-12-01',
    concepto: 'Pago Flete - Entrega Arena',
    categoria: 'Transporte',
    proveedor: 'Transportes García',
    monto: 85000,
    descripcion: 'Flete para entrega de arena fina',
  },
  {
    id: 'GAS003',
    fecha: '2024-12-02',
    concepto: 'Sueldo Juan Pérez',
    categoria: 'Nómina',
    proveedor: 'Empleado',
    monto: 450000,
    descripcion: 'Sueldo quincenal operario',
  },
  {
    id: 'GAS004',
    fecha: '2024-12-02',
    concepto: 'Compra Aditivo Plastificante',
    categoria: 'Materiales',
    proveedor: 'Químicos Industriales',
    monto: 170000,
    descripcion: '2 bidones de aditivo plastificante',
  },
  {
    id: 'GAS005',
    fecha: '2024-12-03',
    concepto: 'Mantenimiento Mezcladora',
    categoria: 'Mantenimiento',
    proveedor: 'Taller Mecánico López',
    monto: 125000,
    descripcion: 'Cambio de aceite y revisión general',
  },
  {
    id: 'GAS006',
    fecha: '2024-12-03',
    concepto: 'Pago Servicios Públicos',
    categoria: 'Servicios',
    proveedor: 'Empresa de Energía',
    monto: 280000,
    descripcion: 'Factura de electricidad del mes',
  },
  {
    id: 'GAS007',
    fecha: '2024-12-04',
    concepto: 'Compra Moldes Nuevos',
    categoria: 'Equipos',
    proveedor: 'Moldes y Herramientas SA',
    monto: 650000,
    descripcion: '5 moldes para bloques de 8"',
  },
  {
    id: 'GAS008',
    fecha: '2024-12-04',
    concepto: 'Pago Flete - Entrega Productos',
    categoria: 'Transporte',
    proveedor: 'Fletes Rápidos',
    monto: 95000,
    descripcion: 'Entrega de pedido a cliente',
  },
  {
    id: 'GAS009',
    fecha: '2024-12-05',
    concepto: 'Sueldo María González',
    categoria: 'Nómina',
    proveedor: 'Empleado',
    monto: 380000,
    descripcion: 'Sueldo quincenal administrativa',
  },
  {
    id: 'GAS010',
    fecha: '2024-12-05',
    concepto: 'Compra Combustible',
    categoria: 'Operaciones',
    proveedor: 'Estación de Servicio',
    monto: 75000,
    descripcion: 'Diésel para maquinaria',
  },
];

const columns = [
  { key: 'fecha', label: 'Fecha', width: 'w-28' },
  { key: 'concepto', label: 'Concepto', width: 'flex-1' },
  { 
    key: 'categoria', 
    label: 'Categoría', 
    width: 'w-32',
    render: (value: string | number | boolean) => (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        value === 'Materiales' ? 'bg-blue-100 text-blue-800' :
        value === 'Nómina' ? 'bg-green-100 text-green-800' :
        value === 'Transporte' ? 'bg-yellow-100 text-yellow-800' :
        value === 'Mantenimiento' ? 'bg-purple-100 text-purple-800' :
        value === 'Servicios' ? 'bg-orange-100 text-orange-800' :
        value === 'Equipos' ? 'bg-indigo-100 text-indigo-800' :
        'bg-gray-100 text-gray-800'
      }`}>
        {value as string}
      </span>
    )
  },
  { key: 'proveedor', label: 'Proveedor', width: 'w-40' },
  { 
    key: 'monto', 
    label: 'Monto', 
    width: 'w-32',
    render: (value: string | number | boolean) => (
      <span className="text-red-400 font-semibold">
        -${Number(value).toLocaleString()}
      </span>
    )
  },
];

export default function ExpensesPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = useMemo(() => (
    expensesData.filter(expense =>
      expense.concepto.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.categoria.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.proveedor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.id.toLowerCase().includes(searchTerm.toLowerCase())
    )
  ), [searchTerm]);

  // Cálculo de estadísticas memoizado
  const totalGastos = useMemo(() => expensesData.reduce((total, expense) => total + expense.monto, 0), []);
  const gastosPorCategoria = useMemo(() => expensesData.reduce((acc, expense) => {
    acc[expense.categoria] = (acc[expense.categoria] || 0) + expense.monto;
    return acc;
  }, {} as Record<string, number>), []);
  const categoriaConMasGastos = useMemo(() => Object.entries(gastosPorCategoria).reduce((a, b) => 
    gastosPorCategoria[a[0]] > gastosPorCategoria[b[0]] ? a : b
  ), [gastosPorCategoria]);

  const gastosDelMes = useMemo(() => expensesData.filter(expense => 
    expense.fecha.startsWith('2024-12')
  ).reduce((total, expense) => total + expense.monto, 0), []);

  return (
    <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Gastos</h1>
            <p className="text-slate-400 mt-1">Registro y control de todos los gastos de la empresa</p>
          </div>
          
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors">
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Exportar</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors">
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">Reporte</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Nuevo Gasto</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Total Gastos</p>
                <p className="text-2xl font-bold text-red-400">
                  ${totalGastos.toLocaleString()}
                </p>
              </div>
              <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-red-400 rounded relative">
                  <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-red-400 rounded-full"></div>
                  <div className="absolute top-0.5 right-0.5 w-1 h-1 bg-red-400 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Gastos del Mes</p>
                <p className="text-2xl font-bold text-orange-400">
                  ${gastosDelMes.toLocaleString()}
                </p>
              </div>
              <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-orange-400 rounded"></div>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Mayor Categoría</p>
                <p className="text-2xl font-bold text-purple-400">{categoriaConMasGastos[0]}</p>
                <p className="text-sm text-slate-400">${categoriaConMasGastos[1].toLocaleString()}</p>
              </div>
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-purple-400 rounded"></div>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Registros</p>
                <p className="text-2xl font-bold text-blue-400">{expensesData.length}</p>
              </div>
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-blue-400 rounded"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Category Summary */}
        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Gastos por Categoría</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {Object.entries(gastosPorCategoria).map(([categoria, monto]) => (
              <div key={categoria} className="text-center">
                <p className="text-sm text-slate-400">{categoria}</p>
                <p className="text-lg font-semibold text-white">${monto.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Expenses Table */}
        <LazyDataTable
          title="Registro de Gastos"
          data={filteredData}
          columns={columns}
          onSearch={setSearchTerm}
          searchPlaceholder="Buscar gastos..."
        />
      </div>
  );
}
