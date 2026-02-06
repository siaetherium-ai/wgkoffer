# PLAN DE EXPANSIÓN: PANEL DE CONTROL EMPRESARIAL WE GOT KICKS

Este documento detalla la hoja de ruta para transformar el prototipo actual en un ERP completo para la gestión de sneakers de lujo.

## FASE 1: VISIBILIDAD Y CONTROL (Implementación Actual)
**Objetivo:** Centralizar la información crítica y mejorar la gestión del catálogo.
- [x] **Dashboard Ejecutivo:**
    - Métricas en tiempo real con comparación de períodos.
    - Gráficos de ventas nativos (CSS) para evitar peso de librerías en fase inicial.
    - Feed de actividad reciente.
- [x] **Inventario Avanzado:**
    - Vista tabular con detalles visuales (tallas, colores).
    - Filtros compuestos (Marca + Estado + Stock).
    - Gestión de estados (Borrador/Publicado).

## FASE 2: GESTIÓN DE PEDIDOS Y CRM (3 Semanas)
**Objetivo:** Optimizar el flujo de "Order to Cash" y fidelización.
- **Módulo de Pedidos (Orders):**
    - **Tablero Kanban:** Implementar `react-beautiful-dnd` para mover pedidos entre estados (Pendiente -> Verificando -> Enviado).
    - **Detalle de Pedido:** Vista de impresión para "Picking List" y etiquetas de envío.
    - **Detección de Fraude:** Reglas simples (ej: IP diferente a dirección de facturación).
- **Módulo de Clientes (CRM):**
    - Perfil 360 del cliente: Historial de compras, tallas preferidas, LTV (Lifetime Value).
    - Segmentación automática: "VIP", "Whales", "Nuevos".

## FASE 3: PRICING INTELIGENTE Y MARKETING (2 Semanas)
**Objetivo:** Maximizar márgenes y velocidad de ventas.
- **Pricing Engine:**
    - Scraper simulado de precios de mercado (StockX API mock).
    - Reglas de "Repricing": Ajustar precio si el inventario > 60 días.
- **Marketing Hub:**
    - Generador de códigos de descuento masivos.
    - Gestor de banners para el Home (sin tocar código).

## FASE 4: AUTOMATIZACIÓN Y REPORTING (1 Semana)
**Objetivo:** Reducir carga operativa manual.
- **Reportes:**
    - Exportación a CSV/Excel de todas las tablas.
    - Generación de PDF para facturas.
- **Optimizaciones:**
    - Implementación de `React Query` para cache de datos.
    - Implementación de atajos de teclado globales (Command Palette).

---

## DEPENDENCIAS TÉCNICAS REQUERIDAS (Fases Futuras)
Para las siguientes fases, se recomienda instalar:
```json
{
  "dependencies": {
    "recharts": "^2.10.0",           // Para gráficos complejos
    "date-fns": "^3.0.0",            // Manipulación de fechas
    "react-beautiful-dnd": "^13.1.1",// Kanban board
    "jspdf": "^2.5.1",               // Generación de reportes PDF
    "xlsx": "^0.18.5",               // Exportación Excel
    "framer-motion": "^10.16.0"      // Animaciones fluidas de UI
  }
}
```