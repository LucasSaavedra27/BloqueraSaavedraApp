# Block Factory Dashboard

Dashboard para la gestión de una bloquera, desarrollado con Next.js 15, TypeScript y Tailwind CSS.

## Características

- **Dashboard Responsivo**: Optimizado para dispositivos móviles, tablets y escritorio
- **Gestión de Ventas**: Visualización de ventas diarias, semanales y mensuales con gráficos
- **Sección de Ventas Completa**: Tabla de ventas con búsqueda, filtros y acciones (Download PDF, Add Sale)
- **Inventario de Materiales**: Tabla interactiva para gestionar materiales y su estado
- **Navegación Completa**: Sidebar con todas las secciones (Dashboard, Production, Inventory, Sales, Clients)
- **Diseño Moderno**: Interfaz oscura con elementos visuales atractivos
- **TypeScript**: Tipado fuerte para mayor seguridad y mantenibilidad
- **Componentes Reutilizables**: Arquitectura modular y escalable

## Tecnologías Utilizadas

- **Next.js 15**: Framework de React con App Router
- **TypeScript**: Tipado estático para JavaScript
- **Tailwind CSS**: Framework de CSS utilitario
- **Recharts**: Librería para gráficos responsivos
- **Lucide React**: Iconos modernos
- **clsx**: Utilidad para manejo condicional de clases CSS

## Estructura del Proyecto

```
app/
├── components/
│   ├── Layout.tsx          # Layout principal con sidebar y header
│   ├── StatCard.tsx        # Tarjeta de estadísticas reutilizable
│   ├── MiniBarChart.tsx    # Componente de gráfico de barras
│   ├── InventoryTable.tsx  # Tabla de inventario de materiales
│   └── DataTable.tsx       # Componente de tabla reutilizable
├── sales/
│   └── page.tsx           # Página de gestión de ventas
├── production/
│   └── page.tsx           # Página de producción (placeholder)
├── inventory/
│   └── page.tsx           # Página de inventario (placeholder)
├── clients/
│   └── page.tsx           # Página de clientes (placeholder)
├── globals.css            # Estilos globales
├── layout.tsx             # Layout raíz de la aplicación
└── page.tsx              # Página principal del dashboard
```

## Instalación y Desarrollo

### Prerrequisitos

- Node.js 18.17 o superior
- npm o yarn

### Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

### Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Construcción para producción
npm run build

# Iniciar aplicación en producción
npm start

# Linting
npm run lint
```

## Despliegue en Vercel

Este proyecto está optimizado para desplegarse en Vercel:

1. Conecta tu repositorio en [vercel.com](https://vercel.com)
2. El proyecto se desplegará automáticamente
3. Todas las configuraciones de TypeScript están optimizadas para producción

## Características del Dashboard

### Dashboard Principal
- **Ventas Diarias**: Muestra las ventas del día actual con tendencia
- **Ventas Semanales**: Resumen de ventas de la semana actual
- **Ventas Mensuales**: Totales mensuales con comparación
- **Inventario de Materiales**: Vista rápida del estado de materiales
- **Materiales Faltantes**: Contador de materiales que necesitan reabastecimiento
- **Gastos Mensuales**: Total de gastos del mes actual

### Sección de Ventas
- **Tabla de Ventas**: Lista completa de todas las transacciones
- **Búsqueda por Fecha**: Filtro de búsqueda por formato YYYY-MM-DD
- **Botón Download PDF**: Funcionalidad para exportar datos (placeholder)
- **Botón Add Sale**: Funcionalidad para agregar nueva venta (placeholder)
- **Detalles de Transacción**: Fecha, cliente, producto, cantidad, precio y total
- **Responsive Design**: Optimizado para todos los dispositivos

### Navegación Completa
- **Dashboard**: Página principal con resumen ejecutivo
- **Production**: Sección de producción (en desarrollo)
- **Inventory**: Gestión de inventario (en desarrollo)  
- **Sales**: Gestión completa de ventas
- **Clients**: Gestión de clientes (en desarrollo)

### Diseño Responsivo
- **Móvil**: Layout vertical con sidebar colapsable
- **Tablet**: Grid adaptativo con elementos reorganizados
- **Escritorio**: Layout completo con sidebar fijo

## Personalización

El dashboard es fácilmente personalizable:

1. **Colores**: Modifica los valores en `globals.css` y componentes
2. **Datos**: Actualiza los arrays de datos en `page.tsx`
3. **Componentes**: Añade nuevos componentes en el directorio `components/`
4. **Estilos**: Utiliza las clases de Tailwind CSS para personalizar la apariencia

## Consideraciones de Tipos

- No se utilizan tipos `any` para compatibilidad con Vercel
- Todos los componentes tienen interfaces tipadas
- Props y datos están fuertemente tipados para mayor seguridad
