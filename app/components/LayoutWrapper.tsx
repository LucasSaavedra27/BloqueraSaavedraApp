'use client';

import { usePathname } from 'next/navigation';
import Layout from './Layout';
import PerformanceMonitor from './PerformanceMonitor';

interface LayoutWrapperProps {
  children: React.ReactNode;
}

export default function LayoutWrapper({ children }: LayoutWrapperProps) {
  const pathname = usePathname();
  
  // Si estamos en la página de login, no mostrar el layout
  if (pathname === '/login') {
    return (
      <>
        {children}
        <PerformanceMonitor />
      </>
    );
  }
  
  // Para todas las demás páginas, mostrar el layout completo
  return (
    <>
      <Layout>{children}</Layout>
      <PerformanceMonitor />
    </>
  );
}
