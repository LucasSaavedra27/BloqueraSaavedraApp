'use client'

import { useMemo, useCallback, useState, useEffect } from 'react'

// Hook para memoización de datos pesados
export function useOptimizedData<T>(dataFactory: () => T, deps: React.DependencyList = []): T {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(dataFactory, deps)
}

// Hook para debounce de búsquedas
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

// Hook para lazy loading de datos
export function useLazyData<T>(
  fetchFn: () => Promise<T>,
  initialValue: T,
  trigger: boolean = true
) {
  const [data, setData] = useState<T>(initialValue)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadData = useCallback(async () => {
    if (!trigger) return

    setLoading(true)
    setError(null)
    
    try {
      const result = await fetchFn()
      setData(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error loading data')
    } finally {
      setLoading(false)
    }
  }, [fetchFn, trigger])

  useEffect(() => {
    loadData()
  }, [loadData])

  return { data, loading, error, refetch: loadData }
}

// Hook para optimización de re-renders
export function useStableCallback<T extends (...args: unknown[]) => unknown>(callback: T): T {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useCallback(callback, [])
}

// Hook para intersección (lazy loading visual)
export function useIntersectionObserver(
  targetRef: React.RefObject<Element>,
  options: IntersectionObserverInit = {}
) {
  const [isIntersecting, setIsIntersecting] = useState(false)

  useEffect(() => {
    const target = targetRef.current
    if (!target) return

    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting)
    }, options)

    observer.observe(target)

    return () => {
      observer.unobserve(target)
    }
  }, [targetRef, options])

  return isIntersecting
}
