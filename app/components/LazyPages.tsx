'use client'

// Configuración del bundle splitting y lazy loading
import dynamic from 'next/dynamic'

// Configuración agresiva de lazy loading
const LazyProductionPage = dynamic(() => import('../production/page'), {
  ssr: false,
  loading: () => (
    <div className="space-y-4 animate-pulse">
      <div className="h-8 bg-slate-700 rounded w-1/4"></div>
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-12 bg-slate-700 rounded"></div>
          ))}
        </div>
      </div>
    </div>
  )
})

const LazyInventoryPage = dynamic(() => import('../inventory/page'), {
  ssr: false,
  loading: () => (
    <div className="space-y-4 animate-pulse">
      <div className="h-8 bg-slate-700 rounded w-1/4"></div>
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
        <div className="space-y-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-12 bg-slate-700 rounded"></div>
          ))}
        </div>
      </div>
    </div>
  )
})

const LazyEmployeesPage = dynamic(() => import('../employees/page'), {
  ssr: false,
  loading: () => (
    <div className="space-y-4 animate-pulse">
      <div className="h-8 bg-slate-700 rounded w-1/4"></div>
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-12 bg-slate-700 rounded"></div>
          ))}
        </div>
      </div>
    </div>
  )
})

const LazyExpensesPage = dynamic(() => import('../expenses/page'), {
  ssr: false,
  loading: () => (
    <div className="space-y-4 animate-pulse">
      <div className="h-8 bg-slate-700 rounded w-1/4"></div>
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
        <div className="space-y-3">
          {[1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div key={i} className="h-12 bg-slate-700 rounded"></div>
          ))}
        </div>
      </div>
    </div>
  )
})

// Preloading de rutas críticas
export { LazyProductionPage, LazyInventoryPage, LazyEmployeesPage, LazyExpensesPage }
