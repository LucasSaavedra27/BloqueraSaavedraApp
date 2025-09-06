'use client';

import { useMemo, useState } from 'react';
import { Download, FileText, Plus, Edit, UserCheck, UserX } from 'lucide-react';
import { LazyDataTable } from '../components/LazyComponents';

// Datos de ejemplo para empleados
const employeesData = [
  {
    id: 'EMP001',
    nombre: 'Juan',
    apellido: 'Pérez González',
    domicilio: 'Calle 15 #123, Barrio Centro',
    telefono: '+57 320 123 4567',
    activo: true,
    fechaIngreso: '2023-01-15',
    cargo: 'Operario de Producción',
  },
  {
    id: 'EMP002',
    nombre: 'María',
    apellido: 'González López',
    domicilio: 'Carrera 8 #45-67, Barrio Sur',
    telefono: '+57 315 987 6543',
    activo: true,
    fechaIngreso: '2023-03-10',
    cargo: 'Administrativa',
  },
  {
    id: 'EMP003',
    nombre: 'Carlos',
    apellido: 'Rodríguez Martín',
    domicilio: 'Avenida Principal #89, Sector Norte',
    telefono: '+57 301 456 7890',
    activo: false,
    fechaIngreso: '2022-11-20',
    cargo: 'Operario de Máquinas',
  },
  {
    id: 'EMP004',
    nombre: 'Ana',
    apellido: 'Martínez Silva',
    domicilio: 'Calle 22 #56-78, Urbanización Las Flores',
    telefono: '+57 312 654 3210',
    activo: true,
    fechaIngreso: '2023-05-08',
    cargo: 'Supervisora de Calidad',
  },
  {
    id: 'EMP005',
    nombre: 'Luis',
    apellido: 'Hernández Castro',
    domicilio: 'Transversal 5 #12-34, Barrio Obrero',
    telefono: '+57 318 111 2222',
    activo: true,
    fechaIngreso: '2023-07-01',
    cargo: 'Conductor',
  },
  {
    id: 'EMP006',
    nombre: 'Sandra',
    apellido: 'López Vargas',
    domicilio: 'Diagonal 10 #90-12, Sector Industrial',
    telefono: '+57 305 888 9999',
    activo: false,
    fechaIngreso: '2022-08-15',
    cargo: 'Operaria de Empaque',
  },
];

const columns = [
  { key: 'id', label: 'ID', width: 'w-20' },
  { 
    key: 'nombreCompleto', 
    label: 'Nombre Completo', 
    width: 'w-48',
    render: (value: string | number | boolean, row: Record<string, string | number | boolean>) => (
      <div>
        <p className="font-medium text-white">{`${row.nombre} ${row.apellido}`}</p>
        <p className="text-sm text-slate-400">{row.cargo as string}</p>
      </div>
    )
  },
  { key: 'domicilio', label: 'Domicilio', width: 'flex-1' },
  { key: 'telefono', label: 'Teléfono', width: 'w-36' },
  { 
    key: 'activo', 
    label: 'Estado', 
    width: 'w-24',
    render: (value: string | number | boolean) => (
      <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${
        value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
      }`}>
        {value ? <UserCheck className="w-3 h-3" /> : <UserX className="w-3 h-3" />}
        {value ? 'Activo' : 'Inactivo'}
      </span>
    )
  },
  { 
    key: 'acciones', 
    label: 'Acciones', 
    width: 'w-32',
    render: (value: string | number | boolean, row: Record<string, string | number | boolean>) => (
      <div className="flex gap-2">
        <button 
          className="p-1 hover:bg-slate-700 rounded text-blue-400 hover:text-blue-300"
          title="Editar empleado"
        >
          <Edit className="w-4 h-4" />
        </button>
        <button 
          className={`p-1 hover:bg-slate-700 rounded ${
            row.activo ? 'text-red-400 hover:text-red-300' : 'text-green-400 hover:text-green-300'
          }`}
          title={row.activo ? 'Desactivar empleado' : 'Activar empleado'}
        >
          {row.activo ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
        </button>
      </div>
    )
  },
];

export default function EmployeesPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = useMemo(() => (
    employeesData.filter(employee =>
      employee.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.apellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.cargo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.telefono.includes(searchTerm) ||
      employee.id.toLowerCase().includes(searchTerm.toLowerCase())
    )
  ), [searchTerm]);

  // Cálculo de estadísticas memoizado
  const totalEmpleados = useMemo(() => employeesData.length, []);
  const empleadosActivos = useMemo(() => employeesData.filter(emp => emp.activo).length, []);
  const empleadosInactivos = useMemo(() => employeesData.filter(emp => emp.activo === false).length, []);
  const empleadosPorCargo = useMemo(() => employeesData.reduce((acc, emp) => {
    if (emp.activo) acc[emp.cargo] = (acc[emp.cargo] || 0) + 1
    return acc
  }, {} as Record<string, number>), []);

  return (
    <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Empleados</h1>
            <p className="text-slate-400 mt-1">Gestiona la información de tu equipo de trabajo</p>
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
              <span className="hidden sm:inline">Nuevo Empleado</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Total Empleados</p>
                <p className="text-2xl font-bold text-white">{totalEmpleados}</p>
              </div>
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-blue-400 rounded-full relative">
                  <div className="absolute top-1 left-1 w-1 h-1 bg-blue-400 rounded-full"></div>
                  <div className="absolute bottom-0.5 left-0.5 right-0.5 h-1 bg-blue-400 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Activos</p>
                <p className="text-2xl font-bold text-green-400">{empleadosActivos}</p>
              </div>
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-green-400" />
              </div>
            </div>
          </div>
          
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Inactivos</p>
                <p className="text-2xl font-bold text-red-400">{empleadosInactivos}</p>
              </div>
              <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                <UserX className="w-5 h-5 text-red-400" />
              </div>
            </div>
          </div>
          
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Tasa Activos</p>
                <p className="text-2xl font-bold text-yellow-400">
                  {Math.round((empleadosActivos / totalEmpleados) * 100)}%
                </p>
              </div>
              <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-yellow-400 rounded"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Employees by Role */}
        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Empleados Activos por Cargo</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {Object.entries(empleadosPorCargo).map(([cargo, cantidad]) => (
              <div key={cargo} className="text-center">
                <p className="text-sm text-slate-400">{cargo}</p>
                <p className="text-lg font-semibold text-white">{cantidad}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Employees Table */}
        <LazyDataTable
          title="Registro de Empleados"
          data={filteredData}
          columns={columns}
          onSearch={setSearchTerm}
          searchPlaceholder="Buscar empleados..."
        />
      </div>
  );
}
