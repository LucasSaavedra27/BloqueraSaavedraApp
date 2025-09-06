import React, { useState, useEffect } from 'react';

interface Material {
  id?: number;
  material: string;
  preciocosto: number;
  precioventa: number;
  stock: number;
  cantidadminima: number;
}

interface MaterialModalProps {
  material: Material | null;
  onClose: () => void;
  onSave: (material: Material) => void;
}

const MaterialModal: React.FC<MaterialModalProps> = ({ material, onClose, onSave }) => {
  const [formData, setFormData] = useState<Material>({
    material: '',
    preciocosto: 0,
    precioventa: 0,
    stock: 0,
    cantidadminima: 0,
  });

  useEffect(() => {
    if (material) {
      setFormData(material);
    } else {
      setFormData({
        material: '',
        preciocosto: 0,
        precioventa: 0,
        stock: 0,
        cantidadminima: 0,
      });
    }
  }, [material]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validar que todos los campos requeridos estén llenos
    if (!formData.material.trim()) {
      alert('Por favor ingresa el nombre del material');
      return;
    }

    // Convertir campos numéricos y validar
    const materialToSave: Material = {
      ...formData,
      material: formData.material.trim(),
      preciocosto: parseFloat(formData.preciocosto.toString()) || 0,
      precioventa: parseFloat(formData.precioventa.toString()) || 0,
      stock: parseFloat(formData.stock.toString()) || 0,
      cantidadminima: parseInt(formData.cantidadminima.toString()) || 0,
    };

    // Validaciones básicas
    if (materialToSave.preciocosto < 0 || materialToSave.precioventa < 0 || materialToSave.stock < 0 || materialToSave.cantidadminima < 0) {
      alert('Los valores no pueden ser negativos');
      return;
    }

    onSave(materialToSave);
  };

  const handleChange = (field: keyof Material, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 w-full max-w-md shadow-xl">
        <h2 className="text-xl font-bold text-white mb-4">
          {material ? 'Editar Material' : 'Nuevo Material'}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="material" className="block text-sm font-medium text-slate-300 mb-1">
              Nombre del Material
            </label>
            <input
              type="text"
              id="material"
              value={formData.material}
              onChange={(e) => handleChange('material', e.target.value)}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
              placeholder="Ej: Cemento Portland"
              required
            />
          </div>

          <div>
            <label htmlFor="preciocosto" className="block text-sm font-medium text-slate-300 mb-1">
              Precio de Costo
            </label>
            <input
              type="number"
              id="preciocosto"
              value={formData.preciocosto}
              onChange={(e) => handleChange('preciocosto', parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
              placeholder="0.00"
              min="0"
              step="0.01"
              required
            />
          </div>

          <div>
            <label htmlFor="precioventa" className="block text-sm font-medium text-slate-300 mb-1">
              Precio de Venta
            </label>
            <input
              type="number"
              id="precioventa"
              value={formData.precioventa}
              onChange={(e) => handleChange('precioventa', parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
              placeholder="0.00"
              min="0"
              step="0.01"
              required
            />
          </div>

          <div>
            <label htmlFor="stock" className="block text-sm font-medium text-slate-300 mb-1">
              Stock Actual
            </label>
            <input
              type="number"
              id="stock"
              value={formData.stock}
              onChange={(e) => handleChange('stock', parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
              placeholder="0.00"
              min="0"
              step="0.01"
              required
            />
          </div>

          <div>
            <label htmlFor="cantidadminima" className="block text-sm font-medium text-slate-300 mb-1">
              Cantidad Mínima
            </label>
            <input
              type="number"
              id="cantidadminima"
              value={formData.cantidadminima}
              onChange={(e) => handleChange('cantidadminima', parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
              placeholder="0"
              min="0"
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-slate-600 hover:bg-slate-500 text-white rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors"
            >
              {material ? 'Actualizar' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MaterialModal;
