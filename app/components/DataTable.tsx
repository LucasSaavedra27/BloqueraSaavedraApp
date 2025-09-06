'use client';

import React, { ReactNode, useEffect, useMemo, useState, memo } from 'react';

interface Column {
  key: string;
  label: string;
  width?: string;
  align?: 'left' | 'center' | 'right';
  render?: (value: string | number | boolean, row: Record<string, string | number | boolean>) => ReactNode;
}

interface TableAction {
  label: string;
  icon?: ReactNode;
  variant: 'primary' | 'secondary';
  onClick: () => void;
}

interface DataTableProps {
  title: string;
  columns: Column[];
  data: Record<string, string | number | boolean>[];
  actions?: TableAction[];
  searchPlaceholder?: string;
  onSearch?: (query: string) => void;
}

function DataTableComponent({ 
  title, 
  columns, 
  data, 
  actions = [],
  searchPlaceholder = "Search...",
  onSearch 
}: DataTableProps) {
  // Debounce interno para evitar llamadas en cada tecla
  const [localSearch, setLocalSearch] = useState('');

  useEffect(() => {
    if (!onSearch) return;
    const id = setTimeout(() => onSearch(localSearch), 200);
    return () => clearTimeout(id);
  }, [localSearch, onSearch]);

  // Memorizar cabeceras y filas para evitar renders innecesarios
  const headerCells = useMemo(() => (
    columns.map((column) => (
      <th 
        key={column.key}
        className={`
          px-4 sm:px-6 py-3 text-xs font-medium text-slate-300 uppercase tracking-wider
          ${column.align === 'center' ? 'text-center' : column.align === 'right' ? 'text-right' : 'text-left'}
          ${column.width || ''}
        `}
      >
        {column.label}
      </th>
    ))
  ), [columns]);

  const rows = useMemo(() => (
    data.map((row, index) => (
      <tr key={index} className="hover:bg-slate-750 transition-colors">
        {columns.map((column) => (
          <td 
            key={column.key}
            className={`
              px-4 sm:px-6 py-4 whitespace-nowrap text-sm
              ${column.align === 'center' ? 'text-center' : column.align === 'right' ? 'text-right' : 'text-left'}
              ${column.key === 'total' || column.key === 'price' ? 'text-white font-semibold' : 
                column.key === 'quantity' ? 'text-slate-200 font-medium' :
                column.key === 'date' ? 'text-slate-300 font-mono' : 'text-slate-300'}
            `}
          >
            {column.render ? column.render(row[column.key], row) : row[column.key]}
          </td>
        ))}
      </tr>
    ))
  ), [columns, data]);

  const actionButtons = useMemo(() => (
    actions.length > 0 && (
      <div className="flex gap-3">
        {actions.map((action, index) => (
          <button
            key={index}
            onClick={action.onClick}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors
              ${action.variant === 'primary' 
                ? 'bg-blue-600 text-white hover:bg-blue-700' 
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white'
              }
            `}
          >
            {action.icon}
            {action.label}
          </button>
        ))}
      </div>
    )
  ), [actions]);

  return (
    <div className="bg-slate-800 rounded-lg border border-slate-700">
      {/* Header */}
      <div className="p-4 sm:p-6 border-b border-slate-700">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-xl font-semibold text-white">{title}</h2>
          {actionButtons}
        </div>
        {/* Search */}
        {onSearch && (
          <div className="mt-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder={searchPlaceholder}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-slate-600 rounded-lg bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-full">
          <thead className="bg-slate-750">
            <tr>
              {headerCells}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {rows}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const DataTable = memo(DataTableComponent);
export default DataTable;
