import { useState, useEffect } from 'react';
import type { VehicleCount, Detection, VehicleType } from '@/types';

// Define expected backend response structures
interface BackendCount { tipo: number | string; cantidad: number; }
interface BackendRegistro { id: number; fecha: string; tipo: number | string; placa: string; detector: number; filtro: number; }
interface BackendResumen { total_hoy: number; total_historico?: number; }
interface BackendFlujo { fecha: string; cantidad: number; }
interface BackendDetectorStat { detector: number; cantidad: number; }

const API_BASE_URL = 'http://127.0.0.1:8000';

const getVehicleLabel = (type: VehicleType): string => {
  const labels: Record<string, string> = {
    moto: 'Motos',
    car: 'Carros',
    liviano: 'Livianos',
    c350: 'Camiones 350',
    c750: 'Camiones 750',
    camion: 'Camiones',
    truck: 'Trucks',
    microbus: 'Microbuses',
    bus: 'Buses',
    triton: 'Tritones',
    gandola: 'Gandolas',
    gandola_combustible: 'G. Combustible'
  };
  return labels[type] || type;
};

// Directly cast to VehicleType since backend types string exactly matches our frontend types
const backendToVehicleType = (backendTipo: string | number): VehicleType => {
  const tipoStr = String(backendTipo).toLowerCase();
  
  // Direct mapping from the tipes JSON returned by API:
  const idToTypeMap: Record<string, VehicleType> = {
    '0': 'c350',
    '1': 'c750',
    '2': 'camion',
    '3': 'liviano',
    '4': 'microbus',
    '5': 'bus',
    '6': 'triton',
    '7': 'gandola',
    '8': 'gandola_combustible',
    '9': 'truck',
    '10': 'car'
    // 'moto' is not in the JSON but we support it
  };

  if (idToTypeMap[tipoStr]) {
    return idToTypeMap[tipoStr];
  }

  const validTypes: VehicleType[] = [
    'moto', 'car', 'liviano', 'c350', 'c750', 'camion', 
    'truck', 'microbus', 'bus', 'triton', 'gandola', 'gandola_combustible'
  ];

  if (validTypes.includes(tipoStr as VehicleType)) {
    return tipoStr as VehicleType;
  }
  
  // Fallbacks for older mapped data if any
  if (tipoStr.includes('moto')) return 'moto';
  if (tipoStr.includes('bus')) return 'bus';
  if (tipoStr.includes('camion') || tipoStr.includes('c350') || tipoStr.includes('c750') || tipoStr.includes('truck')) return 'camion';
  if (tipoStr.includes('gandola')) return 'gandola';
  
  return 'car'; // default
}

const initialVehicleCounts: VehicleCount[] = [
  { type: 'liviano', count: 0, trend: 0, label: 'Livianos' },
  { type: 'c350', count: 0, trend: 0, label: 'Camiones 350' },
  { type: 'c750', count: 0, trend: 0, label: 'Camiones 750' },
  { type: 'camion', count: 0, trend: 0, label: 'Camiones' },
  { type: 'microbus', count: 0, trend: 0, label: 'Microbuses' },
  { type: 'bus', count: 0, trend: 0, label: 'Buses' },
  { type: 'triton', count: 0, trend: 0, label: 'Tritones' },
  { type: 'gandola', count: 0, trend: 0, label: 'Gandolas' },
  { type: 'gandola_combustible', count: 0, trend: 0, label: 'Gandolas Combustible' },
];

export function useDashboard(startDate?: Date, endDate?: Date) {
  const [vehicleCounts, setVehicleCounts] = useState<VehicleCount[]>(initialVehicleCounts);
  const [detections, setDetections] = useState<Detection[]>([]);
  
  // New States to house all API data
  const [resumenHoy, setResumenHoy] = useState<BackendResumen | null>(null);
  const [flujoHistorico, setFlujoHistorico] = useState<BackendFlujo[]>([]);
  const [distribucionDetectores, setDistribucionDetectores] = useState<BackendDetectorStat[]>([]);
  const [tiposTotales, setTiposTotales] = useState<any[]>([]);
  const [detectoresList, setDetectoresList] = useState<any[]>([]);
  const [comunicationsList, setComunicationsList] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async (isInitial: boolean = false) => {
      try {
        const queryParams = new URLSearchParams();
        if (startDate) queryParams.append('fecha_inicio', startDate.toISOString());
        if (endDate) {
          const endOfDay = new Date(endDate);
          endOfDay.setHours(23, 59, 59, 999);
          queryParams.append('fecha_fin', endOfDay.toISOString());
        }
        const qs = queryParams.toString() ? `?${queryParams.toString()}` : '';

        const [
          resTiposStats, resDetectoresStats, resFlujo, resResumen, resHistory,
          resTipos, resDetectores, resComunications
        ] = await Promise.all([
          fetch(`${API_BASE_URL}/registros/dashboard/por-tipo${qs}`),
          fetch(`${API_BASE_URL}/registros/dashboard/por-detector${qs}`),
          fetch(`${API_BASE_URL}/registros/dashboard/flujo-historico${qs}`),
          fetch(`${API_BASE_URL}/registros/dashboard/resumen${qs}`),
          fetch(`${API_BASE_URL}/registros/?limit=50${qs ? '&' + qs.slice(1) : ''}`),
          fetch(`${API_BASE_URL}/tipos/`),
          fetch(`${API_BASE_URL}/detectores/`),
          fetch(`${API_BASE_URL}/comunications/`)
        ]);

        if (resTiposStats.ok) {
          const apiData: BackendCount[] = await resTiposStats.json();
          // Create fresh counts array to trigger React re-render properly
          const newCounts: VehicleCount[] = initialVehicleCounts.map(vc => ({...vc}));

          apiData.forEach(item => {
            const mappedType = backendToVehicleType(item.tipo);
            if (['moto', 'car', 'truck'].includes(mappedType)) return;

            const found = newCounts.find(x => x.type === mappedType);
            if (found) {
              found.count += item.cantidad; // In case multiple IDs map to same type
            } else if (item.tipo && item.cantidad > 0) {
              newCounts.push({
                type: mappedType,
                count: item.cantidad,
                trend: 0,
                label: getVehicleLabel(mappedType)
              });
            }
          });
          
          setVehicleCounts(newCounts);
        }

        if (resDetectoresStats.ok) setDistribucionDetectores(await resDetectoresStats.json());
        if (resFlujo.ok) setFlujoHistorico(await resFlujo.json());
        if (resResumen.ok) setResumenHoy(await resResumen.json());

        if (resHistory.ok) {
          const data: BackendRegistro[] = await resHistory.json();
          setDetections(data.map(item => ({
            id: String(item.id),
            plate: item.placa || 'Desconocida',
            vehicleType: backendToVehicleType(item.tipo),
            confidence: 0.9, 
            timestamp: new Date(item.fecha),
            cameraId: `Detector ${item.detector}`, 
          })));
        }

        if (resTipos) {
           if (resTipos.ok) setTiposTotales(await resTipos.json());
           if (resDetectores && resDetectores.ok) setDetectoresList(await resDetectores.json());
           if (resComunications && resComunications.ok) setComunicationsList(await resComunications.json());
        }

      } catch (error) {
        console.error("Error fetching data from API:", error);
      }
    };

    // Initial fetch of everything
    fetchData(true);
    
    // Polling fetch of only live data
    const interval = setInterval(() => fetchData(false), 5000);
    return () => clearInterval(interval);
  }, [startDate, endDate]);

  return {
    vehicleCounts,
    detections,
    resumenHoy,
    flujoHistorico,
    distribucionDetectores,
    tiposTotales,
    detectoresList,
    comunicationsList
  };
}
