import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Server } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

interface DetectorStatusProps {
  detectoresList: any[];
}

export const DetectorStatus: React.FC<DetectorStatusProps> = ({ detectoresList }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstatus, setFilterEstatus] = useState<'all' | 'activo' | 'inactivo'>('all');

  const filteredDetectors = detectoresList.filter((d) => {
    const matchesSearch = 
      d.detectores_nombre?.toLowerCase().includes(searchTerm.toLowerCase()) || 
      d.estado?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEstatus = filterEstatus === 'all' || d.estatus === filterEstatus;

    return matchesSearch && matchesEstatus;
  });

  const getStatusColor = (estatus: string) => {
    if (estatus === 'activo') return 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20';
    return 'bg-rose-500/10 text-rose-600 border-rose-500/20';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col h-full bg-card rounded-xl border border-border overflow-hidden min-h-[500px]"
    >
      <div className="p-4 border-b border-border bg-card/50">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-lg bg-primary/10">
            <Server className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Estado de Servidores (Detectores)</h3>
            <p className="text-xs text-muted-foreground">{filteredDetectors.length} detectores encontrados</p>
          </div>
        </div>

        <div className="flex gap-2 mb-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre o estado..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 bg-secondary/50 border-border"
            />
          </div>
          <div className="flex rounded-md border border-border overflow-hidden self-stretch bg-secondary/30">
             <button
              onClick={() => setFilterEstatus('all')}
              className={`px-3 text-xs font-medium transition-colors ${filterEstatus === 'all' ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'}`}
            >
              Todos
            </button>
            <button
              onClick={() => setFilterEstatus('activo')}
              className={`px-3 text-xs font-medium transition-colors ${filterEstatus === 'activo' ? 'bg-emerald-500 text-white' : 'hover:bg-secondary'}`}
            >
              Activos
            </button>
            <button
              onClick={() => setFilterEstatus('inactivo')}
              className={`px-3 text-xs font-medium transition-colors ${filterEstatus === 'inactivo' ? 'bg-rose-500 text-white' : 'hover:bg-secondary'}`}
            >
              Inactivos
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-2 px-4 py-2 bg-secondary/30 text-xs font-medium text-muted-foreground border-b border-border">
         <div className="col-span-3">Nombre</div>
         <div className="col-span-2">Ubicación</div>
         <div className="col-span-3">Punto</div>
         <div className="col-span-2">Tipo / Estatus</div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-2">
          {filteredDetectors.length > 0 ? filteredDetectors.map((detector, index) => (
             <div key={index} className="grid grid-cols-12 gap-2 px-3 py-3 rounded-lg hover:bg-secondary/50 transition-colors border border-transparent hover:border-border items-center">
                <div className="col-span-3 text-sm font-medium truncate pr-2" title={detector.detectores_nombre}>
                  {detector.detectores_nombre}
                </div>
                <div className="col-span-2 flex flex-col justify-center">
                  <span className="text-sm">{detector.estado}</span>
                  <span className="text-xs text-muted-foreground truncate">{detector.municipio}</span>
                </div>
                <div className="col-span-3 flex flex-col justify-center pr-2">
                   <span className="text-sm truncate">{detector.punto}</span>
                   <span className="text-xs text-muted-foreground truncate">{detector.direccion}</span>
                </div>
                <div className="col-span-2 flex items-center gap-2">
                   <span className="text-xs font-mono text-muted-foreground border px-1.5 py-0.5 rounded uppercase">{detector.tipo}</span>
                   <Badge variant="outline" className={`text-[10px] uppercase cursor-default shadow-sm font-bold tracking-wide ${getStatusColor(detector.estatus)}`}>
                     {detector.estatus}
                   </Badge>
                </div>
             </div>
          )) : (
             <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
              <Filter className="w-12 h-12 mb-3 opacity-30" />
              <p className="text-sm">No se encontraron detectores</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </motion.div>
  );
}
