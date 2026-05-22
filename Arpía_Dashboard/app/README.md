# Arpía Dashboard - Visualización de Tráfico en Tiempo Real

Panel de control interactivo diseñado para el monitoreo y análisis de flujos vehiculares a partir de la data capturada por el sistema Arpía.

## Características

- **Visualización en Tiempo Real:** Dashboard dinámico con contadores de vehículos, cámaras activas y gráficos de tendencia.
- **Mapa de Detectores:** Ubicación geográfica precisa de cada punto de control sobre el mapa de Venezuela, con agrupación inteligente de cámaras por ubicación.
- **Historial de Detecciones:** Tabla detallada con búsqueda y filtrado por placa, detector o tipo de vehículo.
- **Filtro de Fechas Global:** Capacidad de analizar periodos específicos con actualización automática de todos los componentes.
- **Exportación de Datos:** Herramienta para descargar el historial filtrado en formato CSV compatible con Excel.

## Tecnologías Utilizadas

- **Frontend:** React + Vite
- **Estilos:** Tailwind CSS
- **Componentes UI:** Shadcn/UI (Radix UI, Framer Motion)
- **Mapas:** Leaflet / React-Leaflet
- **Gráficos:** Recharts

## Instalación

1. **Navegar al directorio de la app:**
   ```bash
   cd Arpía_Dashboard/app
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo:**
   ```bash
   npm run dev
   ```
   La aplicación estará disponible en `http://localhost:5173`.

## Estructura del Proyecto

- `src/components/`: Componentes modulares (Mapas, Tablas, Gráficos).
- `src/hooks/`: Hooks personalizados para el consumo de la API (`useDashboard`).
- `src/lib/`: Utilidades y configuraciones (axios, etc.).
