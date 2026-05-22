import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Clock, 
  Camera, 
  AlertCircle,
  Search,
  Filter,
  Download,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { getVehicleIcon } from './icons/VehicleIcons';
import type { Detection, VehicleType } from '@/types';

interface PlatesHistoryProps {
  detections: Detection[];
}

const getVehicleColor = (type: VehicleType): string => {
  const colors: Record<string, string> = {
    moto: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/30',
    car: 'text-blue-400 bg-blue-400/10 border-blue-400/30',
    liviano: 'text-sky-400 bg-sky-400/10 border-sky-400/30',
    c350: 'text-amber-300 bg-amber-300/10 border-amber-300/30',
    c750: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
    camion: 'text-orange-400 bg-orange-400/10 border-orange-400/30',
    truck: 'text-orange-500 bg-orange-500/10 border-orange-500/30',
    microbus: 'text-purple-400 bg-purple-400/10 border-purple-400/30',
    bus: 'text-violet-500 bg-violet-500/10 border-violet-500/30',
    triton: 'text-pink-400 bg-pink-400/10 border-pink-400/30',
    gandola: 'text-rose-400 bg-rose-400/10 border-rose-400/30',
    gandola_combustible: 'text-red-500 bg-red-500/10 border-red-500/30',
  };
  return colors[type] || colors.car;
};

export const PlatesHistory: React.FC<PlatesHistoryProps> = ({ detections }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const [selectedType, setSelectedType] = useState<VehicleType | 'all'>('all');

  // Auto-scroll to top when new detections arrive
  useEffect(() => {
    if (scrollRef.current && detections.length > 0) {
      scrollRef.current.scrollTop = 0;
    }
  }, [detections[0]?.id]);

  const filteredDetections = detections
    .filter(d => {
      const matchesSearch = d.plate.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           d.cameraId.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = selectedType === 'all' || d.vehicleType === selectedType;
      const isAllowedType = !['moto', 'car', 'truck'].includes(d.vehicleType);
      return matchesSearch && matchesType && isAllowedType;
    })
    .sort((a, b) => {
      const timeA = a.timestamp.getTime();
      const timeB = b.timestamp.getTime();
      return sortOrder === 'desc' ? timeB - timeA : timeA - timeB;
    });

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diff < 60) return 'Hace unos segundos';
    if (diff < 3600) return `Hace ${Math.floor(diff / 60)} min`;
    if (diff < 86400) return `Hace ${Math.floor(diff / 3600)} h`;
    return date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  };
  
  const handleExport = () => {
    if (filteredDetections.length === 0) return;

    // CSV Header
    const headers = ['ID', 'Placa', 'Vehiculo', 'Detector', 'Fecha', 'Hora', 'Confianza'];
    
    // CSV Content
    const rows = filteredDetections.map(d => [
      d.id,
      d.plate,
      d.vehicleType,
      d.cameraId,
      d.timestamp.toLocaleDateString(),
      d.timestamp.toLocaleTimeString(),
      (d.confidence * 100).toFixed(2) + '%'
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(value => `"${value}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    const timestamp = new Date().toISOString().split('T')[0];
    link.setAttribute('href', url);
    link.setAttribute('download', `detecciones_arpia_${timestamp}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const vehicleTypes: { value: VehicleType | 'all'; label: string }[] = [
    { value: 'all', label: 'Todos' },
    { value: 'liviano', label: 'Livianos' },
    { value: 'c350', label: 'Camiones 350' },
    { value: 'c750', label: 'Camiones 750' },
    { value: 'camion', label: 'Camiones' },
    { value: 'microbus', label: 'Microbuses' },
    { value: 'bus', label: 'Buses' },
    { value: 'triton', label: 'Tritones' },
    { value: 'gandola', label: 'Gandolas' },
    { value: 'gandola_combustible', label: 'G. Combustible' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="flex flex-col h-full rounded-xl bg-card border border-border overflow-hidden"
    >
      {/* Header */}
      <div className="p-4 border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-primary/10">
              <AlertCircle className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Historial de Detecciones</h3>
              <p className="text-xs text-muted-foreground">
                {detections.length} registros en total
              </p>
            </div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-2"
            onClick={handleExport}
            disabled={filteredDetections.length === 0}
          >
            <Download className="w-4 h-4" />
            Exportar
          </Button>
        </div>

        {/* Search and filters */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar placa o detector..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 bg-secondary/50 border-border"
            />
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
            className="shrink-0"
          >
            {sortOrder === 'desc' ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </Button>
        </div>

        {/* Vehicle type filters */}
        <div className="flex gap-1 mt-3 overflow-x-auto pb-1 scrollbar-hide">
          {vehicleTypes.map((type) => (
            <Button
              key={type.value}
              variant={selectedType === type.value ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setSelectedType(type.value)}
              className={`text-xs whitespace-nowrap ${
                selectedType === type.value 
                  ? 'bg-primary text-primary-foreground' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {type.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Table header */}
      <div className="grid grid-cols-12 gap-2 px-4 py-2 bg-secondary/30 text-xs font-medium text-muted-foreground border-b border-border">
        <div className="col-span-3">Placa</div>
        <div className="col-span-3">Vehículo</div>
        <div className="col-span-3">Detector</div>
        <div className="col-span-3 text-right">Tiempo</div>
      </div>

      {/* Scrollable list */}
      <ScrollArea className="flex-1" ref={scrollRef}>
        <div className="p-2">
          <AnimatePresence mode="popLayout">
            {filteredDetections.map((detection, index) => (
              <motion.div
                key={detection.id}
                layout
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ 
                  duration: 0.3,
                  delay: index < 5 ? index * 0.05 : 0
                }}
                className="group grid grid-cols-12 gap-2 px-3 py-3 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer border border-transparent hover:border-border"
              >
                {/* Plate */}
                <div className="col-span-3 flex items-center min-w-0 pr-2">
                  <Badge 
                    variant="outline" 
                    className="font-mono text-sm font-bold tracking-wider bg-yellow-400/10 text-yellow-400 border-yellow-400/30 truncate max-w-full"
                    title={detection.plate}
                  >
                    {detection.plate}
                  </Badge>
                </div>

                {/* Vehicle type */}
                <div className="col-span-3 flex items-center gap-2">
                  <div className={`p-1.5 rounded ${getVehicleColor(detection.vehicleType)}`}>
                    {getVehicleIcon(detection.vehicleType, { size: 16 })}
                  </div>
                  <span className="text-sm capitalize text-foreground">
                    {detection.vehicleType}
                  </span>
                </div>

                {/* Camera */}
                <div className="col-span-3 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Camera className="w-3.5 h-3.5" />
                  <span className="truncate">{detection.cameraId}</span>
                </div>

                {/* Time */}
                <div className="col-span-3 flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span>{formatTime(detection.timestamp)}</span>
                </div>

                {/* Confidence indicator (visible on hover) */}
                <div className="col-span-12 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Confianza:</span>
                    <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${detection.confidence * 100}%` }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className={`h-full rounded-full ${
                          detection.confidence > 0.9 
                            ? 'bg-emerald-500' 
                            : detection.confidence > 0.8 
                              ? 'bg-amber-500' 
                              : 'bg-rose-500'
                        }`}
                      />
                    </div>
                    <span className="text-xs font-medium text-foreground">
                      {(detection.confidence * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredDetections.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
              <Filter className="w-12 h-12 mb-3 opacity-30" />
              <p className="text-sm">No se encontraron detecciones</p>
              <p className="text-xs opacity-60">Intenta con otros filtros</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </motion.div>
  );
};

export default PlatesHistory;
