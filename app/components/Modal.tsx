import React, { useState, useEffect } from 'react';

interface Producto {
  id?: string;
  nombre: string;
  precioCosto: number;
  precioVenta: number;
  stock: number;
  cantidadMinima: number;
}

interface ModalProps {
  product: Producto | null;
  onClose: () => void;
  onSave: (product: Producto) => void;
}

const Modal: React.FC<ModalProps> = ({ product, onClose, onSave }) => {
  const [formData, setFormData] = useState<Producto>({
    id: '',
    nombre: '',
    precioCosto: 0,
    precioVenta: 0,
    stock: 0,
    cantidadMinima: 0,
  });

  useEffect(() => {
    if (product) {
      setFormData(product);
    }
  }, [product]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'number' ? parseFloat(value) || 0 : value, // Convertir a número si es un campo numérico
    });
  };

  const handleSubmit = () => {
    const validatedFormData = {
      ...formData,
      precioCosto: formData.precioCosto || 0,
      precioVenta: formData.precioVenta || 0,
      stock: formData.stock || 0,
      cantidadMinima: formData.cantidadMinima || 0,
    };
    console.log('Datos enviados a Supabase:', validatedFormData); // Depurar datos enviados
    onSave(validatedFormData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-white p-6 rounded-lg w-full max-w-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          {product ? 'Editar Producto' : 'Nuevo Producto'}
        </h2>
        <div className="space-y-4">
          <div>
            <label htmlFor="nombre" className="block text-sm font-medium text-gray-700">
              Nombre del producto
            </label>
            <input
              id="nombre"
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-blue-900"
            />
          </div>
          <div>
            <label htmlFor="precioCosto" className="block text-sm font-medium text-gray-700">
              Precio de costo
            </label>
            <input
              id="precioCosto"
              type="number"
              name="precioCosto"
              value={formData.precioCosto}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-blue-900"
            />
          </div>
          <div>
            <label htmlFor="precioVenta" className="block text-sm font-medium text-gray-700">
              Precio de venta
            </label>
            <input
              id="precioVenta"
              type="number"
              name="precioVenta"
              value={formData.precioVenta}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-blue-900"
            />
          </div>
          <div>
            <label htmlFor="stock" className="block text-sm font-medium text-gray-700">
              Cantidad en stock
            </label>
            <input
              id="stock"
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-blue-900"
            />
          </div>
          <div>
            <label htmlFor="cantidadMinima" className="block text-sm font-medium text-gray-700">
              Cantidad mínima
            </label>
            <input
              id="cantidadMinima"
              type="number"
              name="cantidadMinima"
              value={formData.cantidadMinima}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-blue-900"
            />
          </div>
        </div>
        <div className="flex justify-end mt-6 gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
