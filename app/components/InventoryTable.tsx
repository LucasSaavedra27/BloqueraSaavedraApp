'use client';

interface Material {
  name: string;
  quantity: string;
  status: 'Bajo' | 'Medio' | 'Alto';
}

interface InventoryTableProps {
  materials: Material[];
}

function getStatusBadge(status: Material['status']): string {
  const colors = {
    'Bajo': 'bg-red-100 text-red-800 border-red-200',
    'Medio': 'bg-yellow-100 text-yellow-800 border-yellow-200',
    'Alto': 'bg-green-100 text-green-800 border-green-200'
  };
  
  return `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colors[status]}`;
}

export default function InventoryTable({ materials }: InventoryTableProps) {
  return (
    <div className="bg-slate-800 rounded-lg border border-slate-700">
      <div className="p-4 sm:p-6 border-b border-slate-700">
        <h3 className="text-lg font-semibold text-white">Inventario de Materiales</h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full min-w-full">
          <thead className="bg-slate-750">
            <tr>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                Material
              </th>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                Cantidad
              </th>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                Estado
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {materials.map((material, index) => (
              <tr key={index} className="hover:bg-slate-750 transition-colors">
                <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-white">
                  {material.name}
                </td>
                <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-slate-300">
                  {material.quantity}
                </td>
                <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                  <span className={getStatusBadge(material.status)}>
                    {material.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
