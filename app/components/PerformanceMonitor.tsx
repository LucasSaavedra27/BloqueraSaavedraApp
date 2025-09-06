'use client'

import { useEffect, useState } from 'react'

interface PerformanceMetrics {
  navigationStart: number
  loadTime: number
  domContentLoaded: number
  firstPaint: number | null
  firstContentfulPaint: number | null
}

export default function PerformanceMonitor() {
  const [metrics, setMetrics] = useState<PerformanceMetrics | null>(null)

  useEffect(() => {
    const measurePerformance = () => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming
      const paint = performance.getEntriesByType('paint')
      
      const fp = paint.find(entry => entry.name === 'first-paint')?.startTime || null
      const fcp = paint.find(entry => entry.name === 'first-contentful-paint')?.startTime || null

      setMetrics({
        navigationStart: navigation.startTime,
        loadTime: navigation.loadEventEnd - navigation.startTime,
        domContentLoaded: navigation.domContentLoadedEventEnd - navigation.startTime,
        firstPaint: fp,
        firstContentfulPaint: fcp
      })
    }

    if (document.readyState === 'complete') {
      measurePerformance()
    } else {
      window.addEventListener('load', measurePerformance)
      return () => window.removeEventListener('load', measurePerformance)
    }
  }, [])

  // Solo mostrar en desarrollo
  if (process.env.NODE_ENV !== 'development' || !metrics) {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 bg-slate-800 border border-slate-600 rounded-lg p-3 text-xs text-slate-300 z-50">
      <div className="font-semibold mb-2">Performance Metrics</div>
      <div>Load Time: {Math.round(metrics.loadTime)}ms</div>
      <div>DOM Content Loaded: {Math.round(metrics.domContentLoaded)}ms</div>
      {metrics.firstPaint && <div>First Paint: {Math.round(metrics.firstPaint)}ms</div>}
      {metrics.firstContentfulPaint && <div>FCP: {Math.round(metrics.firstContentfulPaint)}ms</div>}
    </div>
  )
}
