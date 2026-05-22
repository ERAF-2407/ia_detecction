import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { divIcon } from 'leaflet';
import { Layers } from 'lucide-react';

interface DetectorMapProps {
  detectoresList: any[];
}

const MAP_LAYERS = {
  standard: {
    name: 'Estándar',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19
  },
  topo: {
    name: 'Topográfico',
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://opentopomap.org">OpenTopoMap</a>',
    maxZoom: 17
  },
  terrain: {
    name: 'Terreno (Esri)',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; <a href="https://www.esri.com">Esri</a>',
    maxZoom: 19
  },
  satellite: {
    name: 'Satélite',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; <a href="https://www.esri.com">Esri</a>',
    maxZoom: 19
  }
};

export const DetectorMap: React.FC<DetectorMapProps> = ({ detectoresList }) => {
  const center: [number, number] = [8.140, -66.576];
  const [activeLayer, setActiveLayer] = useState<keyof typeof MAP_LAYERS>('standard');

  const createCustomIcon = (hasActive: boolean) => {
    return divIcon({
      className: 'bg-transparent border-none',
      html: `<div class="w-4 h-4 rounded-full border-2 border-white shadow-md ${
        hasActive ? 'bg-emerald-500' : 'bg-rose-500'
      }"></div>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8],
      popupAnchor: [0, -8]
    });
  };

  // Agrupar detectores por coordenadas exactas (sin modificar lat/lng)
  const groupedByLocation = useMemo(() => {
    const grouped: Record<string, any[]> = {};
    
    detectoresList.forEach(d => {
      const lat = parseFloat(d.latitud);
      const lng = parseFloat(d.longitud);
      if (isNaN(lat) || isNaN(lng)) return;
      
      // Usar coordenadas exactas como key
      const key = `${d.latitud},${d.longitud}`;
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(d);
    });

    // Convertir a array de ubicaciones con sus detectores
    return Object.entries(grouped).map(([key, detectores]) => ({
      key,
      lat: parseFloat(detectores[0].latitud),
      lng: parseFloat(detectores[0].longitud),
      punto: detectores[0].punto,
      estado: detectores[0].estado,
      municipio: detectores[0].municipio,
      detectores,
      hasActive: detectores.some(d => d.estatus === 'activo'),
      total: detectores.length,
      activos: detectores.filter(d => d.estatus === 'activo').length,
      inactivos: detectores.filter(d => d.estatus === 'inactivo').length
    }));
  }, [detectoresList]);

  const totalActivos = groupedByLocation.reduce((sum, loc) => sum + loc.activos, 0);
  const totalInactivos = groupedByLocation.reduce((sum, loc) => sum + loc.inactivos, 0);
  const totalDetectores = detectoresList.filter(d => {
    const lat = parseFloat(d.latitud);
    const lng = parseFloat(d.longitud);
    return !isNaN(lat) && !isNaN(lng);
  }).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full h-full min-h-[500px] rounded-xl overflow-hidden border border-border shadow-sm flex flex-col"
    >
      <div className="p-4 border-b border-border bg-card flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-foreground">
            Mapa Interactivo de Detectores
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            <span className="text-emerald-600 font-medium">{totalActivos} activos</span> • 
            <span className="text-rose-600 font-medium ml-1">{totalInactivos} inactivos</span> • 
            <span className="ml-1">{groupedByLocation.length} ubicaciones</span>
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-muted-foreground" />
          <select 
            value={activeLayer}
            onChange={(e) => setActiveLayer(e.target.value as keyof typeof MAP_LAYERS)}
            className="text-sm bg-secondary border border-border rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {Object.entries(MAP_LAYERS).map(([key, layer]) => (
              <option key={key} value={key}>{layer.name}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="flex-1 relative z-0">
        <MapContainer 
          center={center} 
          zoom={6} 
          scrollWheelZoom={true} 
          className="w-full h-full min-h-[500px] z-0"
        >
          <TileLayer
            attribution={MAP_LAYERS[activeLayer].attribution}
            url={MAP_LAYERS[activeLayer].url}
            maxZoom={MAP_LAYERS[activeLayer].maxZoom}
          />
          
          {groupedByLocation.map((location) => (
            <Marker 
              key={location.key}
              position={[location.lat, location.lng]}
              icon={createCustomIcon(location.hasActive)}
            >
              <Popup>
                <div className="p-1 min-w-[220px]">
                  {/* Header del punto */}
                  <div className="border-b pb-2 mb-2">
                    <h4 className="font-bold text-sm">{location.punto}</h4>
                    <p className="text-xs text-muted-foreground">
                      {location.estado}, {location.municipio}
                    </p>
                    <div className="flex gap-2 mt-1 text-[10px]">
                      <span className="text-emerald-600 font-medium">
                        {location.activos} activos
                      </span>
                      <span className="text-rose-600 font-medium">
                        {location.inactivos} inactivos
                      </span>
                      <span className="text-muted-foreground">
                        ({location.total} total)
                      </span>
                    </div>
                  </div>

                  {/* Lista de detectores */}
                  <div className="space-y-1 max-h-48 overflow-y-auto">
                    {location.detectores.map((detector: any) => (
                      <div 
                        key={detector.detector}
                        className="flex items-center justify-between text-xs p-2 rounded bg-secondary/30 hover:bg-secondary/50 transition-colors"
                      >
                        <div className="flex flex-col">
                          <span className="font-medium">Detector {detector.detector}</span>
                          <span className="text-[10px] text-muted-foreground truncate max-w-[140px]">
                            {detector.direccion}
                          </span>
                        </div>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] uppercase font-bold ${
                          detector.estatus === 'activo' 
                            ? 'bg-emerald-500/20 text-emerald-600' 
                            : 'bg-rose-500/20 text-rose-600'
                        }`}>
                          {detector.estatus}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </motion.div>
  );
};