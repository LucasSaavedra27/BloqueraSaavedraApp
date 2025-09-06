import dynamic from 'next/dynamic'
import React, { ComponentType } from 'react'

// Lazy loading de componentes pesados con loading fallback
export const LazyStatCard = dynamic(() => import('./StatCard'), {
  loading: () => (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 animate-pulse">
      <div className="h-4 bg-slate-700 rounded w-1/2 mb-2"></div>
      <div className="h-8 bg-slate-700 rounded w-3/4"></div>
    </div>
  ),
  ssr: false
})

export const LazyInventoryTable = dynamic(() => import('./InventoryTable'), {
  loading: () => (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 animate-pulse">
      <div className="h-6 bg-slate-700 rounded w-1/3 mb-4"></div>
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-12 bg-slate-700 rounded"></div>
        ))}
      </div>
    </div>
  ),
  ssr: false
})

export const LazyMiniBarChart = dynamic(() => import('./MiniBarChart'), {
  loading: () => (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 animate-pulse">
      <div className="h-4 bg-slate-700 rounded w-1/2 mb-4"></div>
      <div className="h-32 bg-slate-700 rounded"></div>
    </div>
  ),
  ssr: false
})

export const LazyDataTable = dynamic(() => import('./DataTable'), {
  loading: () => (
    <div className="bg-slate-800 border border-slate-700 rounded-lg animate-pulse">
      <div className="p-6 border-b border-slate-700">
        <div className="h-6 bg-slate-700 rounded w-1/4"></div>
      </div>
      <div className="p-6 space-y-3">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="h-12 bg-slate-700 rounded"></div>
        ))}
      </div>
    </div>
  ),
  ssr: false
})

// HOC para memoización automática
export function withMemo<T extends ComponentType<Record<string, unknown>>>(Component: T): T {
  const MemoizedComponent = React.memo(Component) as unknown as T
  MemoizedComponent.displayName = `Memo(${Component.displayName || Component.name})`
  return MemoizedComponent
}
