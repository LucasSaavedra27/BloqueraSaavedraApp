'use client';

import { useEffect, useMemo, useState } from 'react';
import { FileText, Plus } from 'lucide-react';
import { LazyDataTable } from '../components/LazyComponents';
import { createClient } from '@/lib/supabase-client';
import MaterialModal from '../components/MaterialModal';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { AutoTableOptions } from 'jspdf-autotable';

// Ajustamos el tipo de Material para cumplir con la estructura esperada por LazyDataTable
export interface Material {
  id?: number;
  material: string;
  preciocosto: number;
  precioventa: number;
  stock: number;
  cantidadminima: number;
}

const supabase = createClient();

export default function InventoryPage() {
  const [materialData, setMaterialData] = useState<Material[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<Material | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchMaterials = async () => {
    const { data, error } = await supabase
      .from('inventario')
      .select('id, material, preciocosto, precioventa, stock, cantidadminima');
    
    if (error) {
      console.error('Error fetching materials:', error.message);
    } else {
      setMaterialData(data || []);
    }
  };

  useEffect(() => {
    fetchMaterials();
  }, []);

  // Ajustar el tipo de los datos antes de pasarlos a LazyDataTable
  const transformedData = useMemo(() => {
    const filtered = materialData.filter(material => 
      material.material.toLowerCase().includes(searchTerm.toLowerCase()) ||
      material.id?.toString().includes(searchTerm)
    );
    
    return filtered.map(material => ({
      ...material,
      acciones: '', // Campo adicional para acciones, si es necesario
    }));
  }, [materialData, searchTerm]);

  // Métricas memoizadas
  const totalMateriales = useMemo(() => materialData.length, [materialData]);
  const stockCritico = useMemo(() => materialData.filter(m => m.stock <= m.cantidadminima).length, [materialData]);
  const valorTotalStock = useMemo(() => materialData.reduce((total, m) => total + (m.stock * m.preciocosto), 0), [materialData]);
  const margenPromedio = useMemo(() => {
    if (materialData.length === 0) return 0;
    return Math.round(materialData.reduce((total, m) => total + ((m.precioventa - m.preciocosto) / m.preciocosto * 100), 0) / materialData.length);
  }, [materialData]);

  // Ajustar `handleEditMaterial` para manejar correctamente los tipos
  const handleEditMaterial = (row: Record<string, string | number | boolean>) => {
    const material: Material = {
      id: Number(row.id),
      material: row.material?.toString() || '',
      preciocosto: parseFloat(row.preciocosto?.toString() || '0'),
      precioventa: parseFloat(row.precioventa?.toString() || '0'),
      stock: parseFloat(row.stock?.toString() || '0'),
      cantidadminima: parseInt(row.cantidadminima?.toString() || '0', 10),
    };
    setEditingMaterial(material);
    setIsModalOpen(true);
  };

  // Ajustar el tipo de la columna para que sea compatible con LazyDataTable
  const columns = [
    { key: 'id', label: 'ID', width: 'w-24' },
    { key: 'material', label: 'Material/Insumo', width: 'flex-1' },
    {
      key: 'acciones',
      label: 'Acciones',
      width: 'w-32',
      render: (_: string | number | boolean, row: Record<string, string | number | boolean>) => (
        <button
          onClick={() => handleEditMaterial(row)}
          className="px-2 py-1 bg-yellow-500 text-white rounded"
        >
          Editar
        </button>
      ),
    },
    { 
      key: 'preciocosto', 
      label: 'Precio Costo', 
      width: 'w-32',
      render: (value: string | number | boolean) => `$${Number(value).toLocaleString()}`
    },
    { 
      key: 'precioventa', 
      label: 'Precio Venta', 
      width: 'w-32',
      render: (value: string | number | boolean) => `$${Number(value).toLocaleString()}`
    },
    { 
      key: 'stock', 
      label: 'Stock', 
      width: 'w-24',
      render: (value: string | number | boolean, row: Record<string, string | number | boolean>) => (
        <span className={Number(value) <= Number(row.cantidadminima) ? 'text-red-400 font-medium' : 'text-green-400'}>
          {value}
        </span>
      )
    },
    { key: 'cantidadminima', label: 'Mín.', width: 'w-20' },
  ];

  const handleAddMaterial = () => {
    setEditingMaterial(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingMaterial(null);
  };

  const generatePDFReport = () => {
    const doc = new jsPDF();
    
    // Título del reporte
    doc.setFontSize(20);
    doc.setTextColor(40);
    doc.text('Reporte de Inventario', 20, 20);
    
    // Fecha del reporte
    doc.setFontSize(12);
    doc.setTextColor(100);
    const today = new Date().toLocaleDateString('es-ES');
    doc.text(`Fecha: ${today}`, 20, 30);
    
    // Resumen estadístico
    doc.setFontSize(14);
    doc.setTextColor(40);
    doc.text('Resumen:', 20, 45);
    
    doc.setFontSize(10);
    doc.setTextColor(60);
    doc.text(`Total de materiales: ${totalMateriales}`, 20, 55);
    doc.text(`Materiales con stock crítico: ${stockCritico}`, 20, 62);
    doc.text(`Valor total del inventario: $${valorTotalStock.toLocaleString()}`, 20, 69);
    doc.text(`Margen promedio: ${margenPromedio}%`, 20, 76);
    
    // Configurar la tabla
    const tableColumns: import('jspdf-autotable').ColumnOptions[] = [
      { header: 'ID', dataKey: 'id' },
      { header: 'Material', dataKey: 'material' },
      { header: 'Precio Costo', dataKey: 'preciocosto' },
      { header: 'Precio Venta', dataKey: 'precioventa' },
      { header: 'Stock', dataKey: 'stock' },
      { header: 'Mín.', dataKey: 'cantidadminima' }
    ];
    
    const tableData: (string | number)[][] = materialData.map(material => [
      material.id?.toString() || 'N/A',
      material.material,
      `$${material.preciocosto.toLocaleString()}`,
      `$${material.precioventa.toLocaleString()}`,
      material.stock.toString(),
      material.cantidadminima.toString()
    ]);
    
    // Verificar si autoTable está disponible y generar la tabla
    if (typeof (doc as jsPDF & { autoTable?: (options: AutoTableOptions) => jsPDF }).autoTable === 'function') {
      (doc as jsPDF & { autoTable: (options: AutoTableOptions) => jsPDF }).autoTable({
        columns: tableColumns,
        body: tableData,
        startY: 85,
        styles: {
          fontSize: 9,
          cellPadding: 3
        },
        headStyles: {
          fillColor: [147, 51, 234], // purple-600
          textColor: [255, 255, 255],
          fontStyle: 'bold'
        },
        alternateRowStyles: {
          fillColor: [248, 250, 252] // slate-50
        },
        margin: { left: 20, right: 20 }
      });
    } else {
      // Fallback: crear tabla básica manualmente
      let currentY = 85;
      
      // Headers
      doc.setFontSize(10);
      doc.setFillColor(147, 51, 234);
      doc.setTextColor(255);
      doc.rect(20, currentY, 170, 8, 'F');
      
      doc.text('ID', 25, currentY + 6);
      doc.text('Material', 40, currentY + 6);
      doc.text('Precio Costo', 90, currentY + 6);
      doc.text('Precio Venta', 120, currentY + 6);
      doc.text('Stock', 150, currentY + 6);
      doc.text('Mín.', 170, currentY + 6);
      
      currentY += 8;
      
      // Filas de datos
      doc.setTextColor(0);
      tableData.forEach((row, index) => {
        if (index % 2 === 1) {
          doc.setFillColor(248, 250, 252);
          doc.rect(20, currentY, 170, 8, 'F');
        }
        
        doc.text(row[0].toString(), 25, currentY + 6);
        doc.text(row[1].toString().substring(0, 15), 40, currentY + 6);
        doc.text(row[2].toString(), 90, currentY + 6);
        doc.text(row[3].toString(), 120, currentY + 6);
        doc.text(row[4].toString(), 150, currentY + 6);
        doc.text(row[5].toString(), 170, currentY + 6);
        
        currentY += 8;
      });
    }
    
    // Descargar el PDF
    doc.save(`reporte-inventario-${today.replace(/\//g, '-')}.pdf`);
  };

  const handleSaveMaterial = async (material: Material) => {
    if (editingMaterial) {
      // Editar material existente - excluir ID del objeto de actualización
      const materialForDB = {
        material: material.material,
        preciocosto: material.preciocosto,
        precioventa: material.precioventa,
        stock: material.stock,
        cantidadminima: material.cantidadminima
      };

      const { error } = await supabase
        .from('inventario')
        .update(materialForDB)
        .eq('id', editingMaterial.id);
      
      if (error) {
        console.error('Error updating material:', error.message);
      }
    } else {
      // Agregar nuevo material - excluir ID para que la DB lo genere automáticamente
      const materialForDB = {
        material: material.material,
        preciocosto: material.preciocosto,
        precioventa: material.precioventa,
        stock: material.stock,
        cantidadminima: material.cantidadminima
      };

      const { error } = await supabase
        .from('inventario')
        .insert([materialForDB]);
      
      if (error) {
        console.error('Error adding material:', error.message);
      }
    }
    handleCloseModal();
    fetchMaterials(); // Refrescar la lista de materiales
  };

  // Agregar estilos para el fondo con efecto blur al modal
  const modalBackdropStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    zIndex: 50,
  };

  return (
    <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Inventario</h1>
            <p className="text-slate-400 mt-1">Gestiona tus materiales e insumos</p>
          </div>
          
          <div className="flex gap-3">
            <button 
              onClick={generatePDFReport}
              className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">Reporte PDF</span>
            </button>
            <button
              onClick={handleAddMaterial}
              className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Nuevo Material</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Total Materiales</p>
                <p className="text-2xl font-bold text-white">{totalMateriales}</p>
              </div>
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <div className="w-5 h-4 border-2 border-purple-400 border-t-0 rounded-b"></div>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Stock Crítico</p>
                <p className="text-2xl font-bold text-red-400">{stockCritico}</p>
              </div>
              <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-red-400 rounded"></div>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Valor Inventario</p>
                <p className="text-2xl font-bold text-green-400">
                  ${valorTotalStock.toLocaleString()}
                </p>
              </div>
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-green-400 rounded"></div>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Margen Promedio</p>
                <p className="text-2xl font-bold text-yellow-400">{margenPromedio}%</p>
              </div>
              <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-yellow-400 rounded"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal para agregar/editar materiales */}
        {isModalOpen && (
          <div style={modalBackdropStyle}>
            <MaterialModal
              material={editingMaterial}
              onClose={handleCloseModal}
              onSave={handleSaveMaterial}
            />
          </div>
        )}

        {/* Inventory Table */}
        <LazyDataTable
          title="Lista de Materiales e Insumos"
          data={transformedData}
          columns={columns}
          onSearch={setSearchTerm}
          searchPlaceholder="Buscar materiales..."
        />
      </div>
  );
}
