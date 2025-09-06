'use client';

import { Download, Plus } from 'lucide-react';
import { useMemo } from 'react';
import { LazyDataTable } from '../components/LazyComponents';

// Datos de ventas simulados
const salesData = [
  {
    date: '2024-01-15',
    client: 'Construction Inc.',
    product: 'Cement Blocks',
    quantity: 1000,
    price: '$1.50',
    total: '$1500.00'
  },
  {
    date: '2024-01-16',
    client: 'Building Co.',
    product: 'Sand Blocks',
    quantity: 500,
    price: '$1.20',
    total: '$600.00'
  },
  {
    date: '2024-01-17',
    client: 'Metro Builders',
    product: 'Concrete Blocks',
    quantity: 2000,
    price: '$1.80',
    total: '$3600.00'
  }
];

const columns = [
  { key: 'date', label: 'Date' },
  { key: 'client', label: 'Client' },
  { key: 'product', label: 'Product' },
  { key: 'quantity', label: 'Quantity' },
  { key: 'price', label: 'Unit Price' },
  { key: 'total', label: 'Total' }
];

export default function SalesPage() {
  // Memoizar los datos de ventas para mejor performance
  const memoizedSalesData = useMemo(() => salesData, []);
  const memoizedColumns = useMemo(() => columns, []);

  const handleSearch = (searchTerm: string) => {
    console.log('Search term:', searchTerm);
  };

  const tableActions = [
    {
      label: 'Export',
      icon: <Download className="w-4 h-4" />,
      variant: 'secondary' as const,
      onClick: () => console.log('Export clicked')
    },
    {
      label: 'Add Sale',
      icon: <Plus className="w-4 h-4" />,
      variant: 'primary' as const,
      onClick: () => console.log('Add sale clicked')
    }
  ];

  return (
    <div className="space-y-4">
      <LazyDataTable
        title="Sales"
        columns={memoizedColumns}
        data={memoizedSalesData}
        actions={tableActions}
        searchPlaceholder="Search by date (e.g., YYYY-MM-DD)"
        onSearch={handleSearch}
      />
    </div>
  );
}
