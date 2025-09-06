'use client';

import { useEffect, useMemo, useState } from 'react';
import { FileText, Plus } from 'lucide-react';
import { LazyDataTable } from '../components/LazyComponents';
import { createClient } from '@/lib/supabase-client';
import Modal from '../components/Modal';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

// Ajustamos el tipo de Producto para cumplir con la estructura esperada por LazyDataTable
export interface Producto {
  id?: string; // Hacer que el campo `id` sea opcional
  nombre: string;
  precioCosto: number;
  precioVenta: number;
  stock: number;
  cantidadMinima: number;
}

const supabase = createClient();

export default function ProductsPage() {
  const [productData, setProductData] = useState<Producto[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Producto | null>(null);

  const fetchProducts = async () => {
    // Primero intentamos con todas las columnas incluyendo cantidadMinima
    const { data, error } = await supabase
      .from('productos')
      .select('id, nombre, preciocosto, precioventa, stock, cantidadminima');
    
    // Si hay error con cantidadminima, intentamos sin esa columna
    if (error && error.message.includes('cantidadminima')) {
      console.warn('La columna cantidadminima no existe, usando valor por defecto');
      const { data: dataWithoutMinima, error: errorWithoutMinima } = await supabase
        .from('productos')
        .select('id, nombre, preciocosto, precioventa, stock');
      
      if (errorWithoutMinima) {
        console.error('Error fetching products:', errorWithoutMinima.message);
      } else {
        // Mapear los nombres de columnas de la DB a camelCase y agregar cantidadMinima por defecto
        setProductData((dataWithoutMinima || []).map(product => ({
          id: product.id,
          nombre: product.nombre,
          precioCosto: product.preciocosto,
          precioVenta: product.precioventa,
          stock: product.stock,
          cantidadMinima: 0
        })));
      }
    } else if (error) {
      console.error('Error fetching products:', error.message);
    } else {
      // Mapear los nombres de columnas de la DB a camelCase
      setProductData((data || []).map(product => ({
        id: product.id,
        nombre: product.nombre,
        precioCosto: product.preciocosto,
        precioVenta: product.precioventa,
        stock: product.stock,
        cantidadMinima: product.cantidadminima
      })));
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Ajustar el tipo de los datos antes de pasarlos a LazyDataTable
  const transformedData = useMemo(() => (
    productData.map(product => ({
      ...product,
      acciones: '', // Campo adicional para acciones, si es necesario
    }))
  ), [productData]);

  // Métricas memoizadas
  const totalProductos = useMemo(() => productData.length, [productData]);
  const stockBajo = useMemo(() => productData.filter(p => p.stock <= p.cantidadMinima).length, [productData]);
  const valorTotalStock = useMemo(() => productData.reduce((total, p) => total + (p.stock * p.precioCosto), 0), [productData]);
  const margenPromedio = useMemo(() => Math.round(productData.reduce((total, p) => total + ((p.precioVenta - p.precioCosto) / p.precioCosto * 100), 0) / productData.length), [productData]);

  // Ajustar `handleEditProduct` para manejar correctamente los tipos
  const handleEditProduct = (row: Record<string, string | number | boolean>) => {
    const product: Producto = {
      id: row.id?.toString(),
      nombre: row.nombre?.toString() || '',
      precioCosto: parseFloat(row.precioCosto?.toString() || '0'),
      precioVenta: parseFloat(row.precioVenta?.toString() || '0'),
      stock: parseInt(row.stock?.toString() || '0', 10),
      cantidadMinima: parseInt(row.cantidadMinima?.toString() || '0', 10),
    };
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  // Ajustar el tipo de la columna para que sea compatible con LazyDataTable
  const columns = [
    { key: 'id', label: 'ID', width: 'w-24' },
    { key: 'nombre', label: 'Nombre', width: 'flex-1' },
    {
      key: 'acciones',
      label: 'Acciones',
      width: 'w-32',
      render: (_: string | number | boolean, row: Record<string, string | number | boolean>) => (
        <button
          onClick={() => handleEditProduct(row)}
          className="px-2 py-1 bg-yellow-500 text-white rounded"
        >
          Editar
        </button>
      ),
    },
    { 
      key: 'precioCosto', 
      label: 'Precio Costo', 
      width: 'w-32',
      render: (value: string | number | boolean) => `$${Number(value).toLocaleString()}`
    },
    { 
      key: 'precioVenta', 
      label: 'Precio Venta', 
      width: 'w-32',
      render: (value: string | number | boolean) => `$${Number(value).toLocaleString()}`
    },
    { 
      key: 'stock', 
      label: 'Stock', 
      width: 'w-24',
      render: (value: string | number | boolean, row: Record<string, string | number | boolean>) => (
        <span className={Number(value) <= Number(row.cantidadMinima) ? 'text-red-400 font-medium' : 'text-green-400'}>
          {value}
        </span>
      )
    },
    { key: 'cantidadMinima', label: 'Mín.', width: 'w-20' },
  ];

  const handleAddProduct = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const generatePDFReport = () => {
    const doc = new jsPDF();
    
    // Título del reporte
    doc.setFontSize(20);
    doc.setTextColor(40);
    doc.text('Reporte de Productos', 20, 20);
    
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
    doc.text(`Total de productos: ${totalProductos}`, 20, 55);
    doc.text(`Productos con stock bajo: ${stockBajo}`, 20, 62);
    doc.text(`Valor total del stock: $${valorTotalStock.toLocaleString()}`, 20, 69);
    doc.text(`Margen promedio: ${margenPromedio}%`, 20, 76);
    
    // Configurar la tabla
    const tableColumns = [
      { header: 'ID', dataKey: 'id' },
      { header: 'Nombre', dataKey: 'nombre' },
      { header: 'Precio Costo', dataKey: 'precioCosto' },
      { header: 'Precio Venta', dataKey: 'precioVenta' },
      { header: 'Stock', dataKey: 'stock' },
      { header: 'Mín.', dataKey: 'cantidadMinima' }
    ];
    
    const tableData = productData.map(product => ({
      id: product.id ? String(product.id).substring(0, 8) + '...' : 'N/A',
      nombre: product.nombre,
      precioCosto: `$${product.precioCosto.toLocaleString()}`,
      precioVenta: `$${product.precioVenta.toLocaleString()}`,
      stock: product.stock.toString(),
      cantidadMinima: product.cantidadMinima.toString()
    }));
    
    // Verificar si autoTable está disponible y generar la tabla
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (typeof (doc as any).autoTable === 'function') {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (doc as any).autoTable({
        columns: tableColumns,
        body: tableData,
        startY: 85,
        styles: {
          fontSize: 9,
          cellPadding: 3
        },
        headStyles: {
          fillColor: [71, 85, 105], // slate-600
          textColor: 255,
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
      doc.setFillColor(71, 85, 105);
      doc.setTextColor(255);
      doc.rect(20, currentY, 170, 8, 'F');
      
      doc.text('ID', 25, currentY + 6);
      doc.text('Nombre', 50, currentY + 6);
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
        
        doc.text(row.id, 25, currentY + 6);
        doc.text(row.nombre.substring(0, 15), 50, currentY + 6);
        doc.text(row.precioCosto, 90, currentY + 6);
        doc.text(row.precioVenta, 120, currentY + 6);
        doc.text(row.stock, 150, currentY + 6);
        doc.text(row.cantidadMinima, 170, currentY + 6);
        
        currentY += 8;
      });
    }
    
    // Descargar el PDF
    doc.save(`reporte-productos-${today.replace(/\//g, '-')}.pdf`);
  };

  const handleSaveProduct = async (product: Producto) => {
    if (editingProduct) {
      // Editar producto existente - excluir ID del objeto de actualización
      const productForDB = {
        nombre: product.nombre,
        preciocosto: product.precioCosto,
        precioventa: product.precioVenta,
        stock: product.stock,
        cantidadminima: product.cantidadMinima
      };

      const productWithoutMinima = {
        nombre: product.nombre,
        preciocosto: product.precioCosto,
        precioventa: product.precioVenta,
        stock: product.stock
      };

      let { error } = await supabase
        .from('productos')
        .update(productForDB)
        .eq('id', editingProduct.id);
      
      // Si hay error con cantidadminima, intentamos sin esa columna
      if (error && error.message.includes('cantidadminima')) {
        console.warn('Actualizando sin cantidadminima porque la columna no existe');
        const result = await supabase
          .from('productos')
          .update(productWithoutMinima)
          .eq('id', editingProduct.id);
        error = result.error;
      }
      
      if (error) {
        console.error('Error updating product:', error.message);
      }
    } else {
      // Agregar nuevo producto - excluir ID para que la DB lo genere automáticamente
      const productForDB = {
        nombre: product.nombre,
        preciocosto: product.precioCosto,
        precioventa: product.precioVenta,
        stock: product.stock,
        cantidadminima: product.cantidadMinima
      };

      const productWithoutMinima = {
        nombre: product.nombre,
        preciocosto: product.precioCosto,
        precioventa: product.precioVenta,
        stock: product.stock
      };

      let { error } = await supabase
        .from('productos')
        .insert([productForDB]);
      
      // Si hay error con cantidadminima, intentamos sin esa columna
      if (error && error.message.includes('cantidadminima')) {
        console.warn('Insertando sin cantidadminima porque la columna no existe');
        const result = await supabase
          .from('productos')
          .insert([productWithoutMinima]);
        error = result.error;
      }
      
      if (error) {
        console.error('Error adding product:', error.message);
      }
    }
    handleCloseModal();
    fetchProducts(); // Refrescar la lista de productos
  };

  // Agregar estilos para el fondo con efecto blur al modal
  const modalBackdropStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    backdropFilter: 'blur(10px)', // Aseguramos compatibilidad con navegadores modernos
    WebkitBackdropFilter: 'blur(10px)', // Prefijo para navegadores basados en Webkit
    zIndex: 50,
  };

  return (
    <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Productos</h1>
            <p className="text-slate-400 mt-1">Gestiona tu catálogo de productos</p>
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
              onClick={handleAddProduct}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Nuevo Producto</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Total Productos</p>
                <p className="text-2xl font-bold text-white">{totalProductos}</p>
              </div>
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-blue-400 rounded"></div>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Stock Bajo</p>
                <p className="text-2xl font-bold text-red-400">
                  {stockBajo}
                </p>
              </div>
              <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-red-400 rounded"></div>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Valor Total Stock</p>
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
                <p className="text-2xl font-bold text-yellow-400">
                  {margenPromedio}%
                </p>
              </div>
              <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-yellow-400 rounded"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal para agregar/editar productos */}
        {isModalOpen && (
          <div style={modalBackdropStyle}>
            <Modal
              product={editingProduct}
              onClose={handleCloseModal}
              onSave={handleSaveProduct}
            />
          </div>
        )}

        {/* Products Table */}
        <LazyDataTable
          title="Lista de Productos"
          data={transformedData}
          columns={columns}
          searchPlaceholder="Buscar productos..."
        />
      </div>
  );
}
