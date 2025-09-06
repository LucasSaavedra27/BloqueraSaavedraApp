import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types for our database tables
export interface Product {
  id: string
  nombre: string
  precio_costo: number
  precio_venta: number
  stock: number
  cantidad_minima: number
  activo: boolean
  created_at: string
  updated_at: string
}

export interface Employee {
  id: string
  nombre: string
  apellido: string
  domicilio: string
  telefono: string
  activo: boolean
  fecha_ingreso: string
  cargo: string
  created_at: string
  updated_at: string
}

export interface Sale {
  id: string
  fecha: string
  cliente: string
  producto_id: string
  cantidad: number
  precio_unitario: number
  total: number
  created_at: string
  updated_at: string
}

export interface Expense {
  id: string
  fecha: string
  concepto: string
  categoria: string
  proveedor: string
  monto: number
  descripcion: string
  created_at: string
  updated_at: string
}

export interface InventoryItem {
  id: string
  nombre: string
  precio_costo: number
  precio_venta: number
  stock: number
  cantidad_minima: number
  unidad: string
  categoria: string
  activo: boolean
  created_at: string
  updated_at: string
}
