# Arpía API - Sistema de Monitoreo de Vehículos

Este es el backend del sistema Arpía, construido con **FastAPI**. Proporciona una API robusta para la gestión de detectores, tipos de vehículos y el registro masivo de detecciones.

## Requisitos Previos

- Python 3.9+
- PostgreSQL
- Pip (Gestor de paquetes de Python)

## Instalación y Configuración

1. **Clonar el repositorio:**
   ```bash
   git clone <url-del-repositorio>
   cd api-dashboard
   ```

2. **Crear y activar un entorno virtual:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # En Linux/macOS
   # o
   venv\Scripts\activate     # En Windows
   ```

3. **Instalar dependencias:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Variables de Entorno:**
   Crea un archivo `.env` basado en `.env.example`:
   ```env
   DATABASE_URL=postgresql://usuario:password@localhost:5432/arpia_db
   ```

5. **Ejecutar la API:**
   ```bash
   uvicorn app:app --reload
   ```
   La API estará disponible en `http://127.0.0.1:8000`.

## Endpoints Principales

### Dashboard
- `GET /registros/dashboard/resumen`: Estadísticas generales (total hoy, cámaras activas).
- `GET /registros/dashboard/por-tipo`: Distribución de vehículos por tipo.
- `GET /registros/dashboard/por-detector`: Conteo de vehículos por punto de control.
- `GET /registros/dashboard/flujo-historico`: Datos de flujo para gráficos de línea.

### Datos
- `GET /registros/`: Historial detallado de todas las detecciones (soporta filtrado por fecha).
- `GET /detectores/`: Listado de todos los puntos de control y sus coordenadas.
- `GET /tipos/`: Catálogo de tipos de vehículos detectados.

## Documentación API Automática
- Swagger UI: `http://127.0.0.1:8000/docs`
- ReDoc: `http://127.0.0.1:8000/redoc`
