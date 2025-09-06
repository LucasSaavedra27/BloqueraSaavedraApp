'use client';

import { Menu, X, LogOut } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import OptimizedLink from './OptimizedLink';
import Image from 'next/image';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 px-4 py-3 flex items-center justify-between fixed top-0 right-0 left-0 z-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 hover:bg-slate-700 rounded-lg"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 lg:hidden">
            <Image 
              src="/logo-nav.png" 
              alt="Bloquera Saavedra Logo" 
              width={32}
              height={32}
              className="w-8 h-8 object-contain"
            />
            <span className="font-semibold text-lg">Bloquera Saavedra</span>
          </div>
          {/* Spacer para desktop */}
          <div className="hidden lg:block w-64"></div>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={handleLogout}
            className="p-2 hover:bg-slate-700 rounded-lg text-red-400 hover:text-red-300"
            title="Cerrar Sesión"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-slate-800 border-r border-slate-700 z-40 transform transition-transform duration-300 ease-in-out
        lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo section for desktop */}
        <div className="p-4 border-b border-slate-700 hidden lg:flex h-16 items-center relative z-60 bg-slate-800">
          <div className="flex items-center gap-2">
            <Image 
              src="/logo-nav.png" 
              alt="Bloquera Saavedra Logo" 
              width={32}
              height={32}
              className="w-8 h-8 object-contain"
            />
            <span className="font-semibold text-lg">Bloquera Saavedra</span>
          </div>
        </div>
        
        {/* Mobile header */}
        <div className="p-4 border-b border-slate-700 lg:hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Image 
                src="/logo-nav.png" 
                alt="Bloquera Saavedra Logo" 
                width={32}
                height={32}
                className="w-8 h-8 object-contain"
              />
              <span className="font-semibold text-lg">Bloquera Saavedra</span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 hover:bg-slate-700 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <nav className="p-4">
          <div className="space-y-2">
            <OptimizedLink 
              href="/" 
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors font-medium ${
                pathname === '/' 
                  ? 'bg-blue-600 text-white' 
                  : 'hover:bg-slate-700 text-slate-300 hover:text-white'
              }`}
            >
              <div className="w-5 h-5 grid grid-cols-2 gap-0.5">
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
              </div>
              Dashboard
            </OptimizedLink>
            <OptimizedLink 
              href="/production" 
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors font-medium ${
                pathname === '/production' 
                  ? 'bg-blue-600 text-white' 
                  : 'hover:bg-slate-700 text-slate-300 hover:text-white'
              }`}
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-current rounded"></div>
              </div>
              Productos
            </OptimizedLink>
            <OptimizedLink 
              href="/inventory" 
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors font-medium ${
                pathname === '/inventory' 
                  ? 'bg-blue-600 text-white' 
                  : 'hover:bg-slate-700 text-slate-300 hover:text-white'
              }`}
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <div className="w-3 h-4 border-2 border-current border-t-0 rounded-b"></div>
              </div>
              Inventario
            </OptimizedLink>
            <OptimizedLink 
              href="/sales" 
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors font-medium ${
                pathname === '/sales' 
                  ? 'bg-blue-600 text-white' 
                  : 'hover:bg-slate-700 text-slate-300 hover:text-white'
              }`}
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <div className="w-4 h-3 border-2 border-current rounded-sm relative">
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-current rounded-full"></div>
                </div>
              </div>
              Ventas
            </OptimizedLink>
            <OptimizedLink 
              href="/employees" 
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors font-medium ${
                pathname === '/employees' 
                  ? 'bg-blue-600 text-white' 
                  : 'hover:bg-slate-700 text-slate-300 hover:text-white'
              }`}
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-current rounded-full relative">
                  <div className="absolute top-1 left-1 w-1 h-1 bg-current rounded-full"></div>
                  <div className="absolute bottom-0.5 left-0.5 right-0.5 h-1 bg-current rounded-full"></div>
                </div>
              </div>
              Empleados
            </OptimizedLink>
            <OptimizedLink 
              href="/expenses" 
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors font-medium ${
                pathname === '/expenses' 
                  ? 'bg-blue-600 text-white' 
                  : 'hover:bg-slate-700 text-slate-300 hover:text-white'
              }`}
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-current rounded relative">
                  <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-current rounded-full"></div>
                  <div className="absolute top-0.5 right-0.5 w-1 h-1 bg-current rounded-full"></div>
                </div>
              </div>
              Gastos
            </OptimizedLink>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 min-h-screen bg-slate-900 pt-20 lg:pt-20">
        <div className="px-4 py-3 lg:px-6 lg:py-4">
          {children}
        </div>
      </main>
    </div>
  );
}
