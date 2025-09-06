'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'

interface OptimizedLinkProps {
  href: string
  children: React.ReactNode
  className?: string
  prefetch?: boolean
}

export default function OptimizedLink({ 
  href, 
  children, 
  className = '',
  prefetch = true 
}: OptimizedLinkProps) {
  const router = useRouter()
  const [isPrefetched, setIsPrefetched] = useState(false)

  const criticalRoutes = useMemo(() => ['/', '/sales', '/inventory', '/production', '/employees', '/expenses'], [])

  // Prefetch agresivo en hover
  const handleMouseEnter = () => {
    if (!isPrefetched && prefetch) {
      router.prefetch(href)
      setIsPrefetched(true)
    }
  }

  // Prefetch en componentes críticos al montar
  useEffect(() => {
    if (prefetch && criticalRoutes.includes(href)) {
      router.prefetch(href)
      setIsPrefetched(true)
    }
  }, [href, prefetch, router, criticalRoutes])

  return (
    <Link 
      href={href} 
      className={className}
      onMouseEnter={handleMouseEnter}
      prefetch={prefetch}
    >
      {children}
    </Link>
  )
}
