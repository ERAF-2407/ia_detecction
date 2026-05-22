import React from 'react';
import { motion } from 'framer-motion';
import { Header } from './Header';
import { StatCard } from './StatCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Activity, Map as MapIcon, Server } from 'lucide-react';

import { PlatesHistory } from './PlatesHistory';
import { DetectorStatus } from './DetectorStatus';
import { DetectorMap } from './DetectorMap';
import { DatePickerWithRange } from './DateRangePicker';
import { useDashboard } from '@/hooks/useDashboard';
import type { DateRange } from "react-day-picker";
import { XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import footerLogo from '@/assets/futter/futter.png';

export const Dashboard: React.FC = () => {
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>(undefined);

  const {
    vehicleCounts,
    detections,
    resumenHoy,
    distribucionDetectores,
    tiposTotales,
    detectoresList,
    comunicationsList
  } = useDashboard(dateRange?.from, dateRange?.to);

  // Helper stats
  const totalHoy = resumenHoy?.total_hoy || 0;
  const totalTipos = tiposTotales.length;
  const totalDetectores = detectoresList.length;
  const activosDetectores = detectoresList.filter((d: any) => d.estatus === 'activo').length;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="p-4 lg:p-6">
        <div className="max-w-[1600px] mx-auto space-y-6">
          <Tabs defaultValue="resumen" className="w-full">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
              <div className="flex items-center gap-2">
                <span className="w-1 h-5 bg-primary rounded-full" />
                <h2 className="text-lg font-semibold text-foreground">
                  Centro de Control
                </h2>
              </div>
              <div className="flex items-center gap-4 flex-wrap">
                {dateRange?.from && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setDateRange(undefined)}
                    className="h-8 pr-2 gap-1 text-xs text-muted-foreground hover:text-foreground"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    Limpiar Filtro
                  </Button>
                )}
                <DatePickerWithRange date={dateRange} setDate={setDateRange} />
                <TabsList className="bg-secondary/50 border border-border">
                  <TabsTrigger value="resumen" className="gap-2">
                    <Activity className="w-4 h-4" />
                    <span>Resumen</span>
                  </TabsTrigger>
                  <TabsTrigger value="estado" className="gap-2">
                    <Server className="w-4 h-4" />
                    <span>Estado Detectores</span>
                  </TabsTrigger>
                  <TabsTrigger value="mapa" className="gap-2">
                    <MapIcon className="w-4 h-4" />
                    <span>Mapa Nacional</span>
                  </TabsTrigger>
                </TabsList>
              </div>
            </div>

            <TabsContent value="resumen" className="mt-0 space-y-6">
              {/* Stats Cards Row */}
              <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-md font-medium text-muted-foreground">Contadores en Tiempo Real</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Actualización:</span>
                    <span className="text-sm font-medium text-primary">Live (5s)</span>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {vehicleCounts.map((vehicle, index) => (
                    <StatCard key={vehicle.type} data={vehicle} index={index} />
                  ))}
                </div>
              </motion.section>

              {/* Main Content */}
              <div className="grid grid-cols-1 gap-6">
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="space-y-6"
                >
                  {/* Quick stats mapped to real values */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                      { label: dateRange?.from ? 'Vehículos en Periodo' : 'Vehículos Totales', value: totalHoy, text: null, color: 'text-primary' },
                      { label: 'Tipos en BD', value: tiposTotales.length, text: 'Categorías registradas', color: 'text-blue-400' },
                      { label: 'Detectores Activos', value: activosDetectores, text: `De ${totalDetectores} instalados`, color: 'text-amber-400' },
                      { label: 'Detecciones Recientes', value: detections.length, text: 'Registros mostrados', color: 'text-violet-400' },
                    ].map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className="p-4 rounded-lg bg-card border border-border"
                      >
                        <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
                        <p className={`text-2xl font-bold ${stat.color}`}>
                           {stat.value}
                        </p>
                        {stat.text && (
                          <p className="text-[10px] text-muted-foreground mt-1 opacity-80">{stat.text}</p>
                        )}
                      </motion.div>
                    ))}
                  </div>

                  {/* Plates History */}
                  <div className="bg-card border border-border rounded-xl">
                    <PlatesHistory detections={detections} />
                  </div>
                </motion.section>
              </div>
            </TabsContent>

            <TabsContent value="estado" className="mt-0 h-[600px]">
              <DetectorStatus detectoresList={detectoresList} />
            </TabsContent>

            <TabsContent value="mapa" className="mt-0 h-[600px]">
              <DetectorMap detectoresList={detectoresList} />
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-8 py-6 border-t border-border"
      >
        <div className="max-w-[1600px] mx-auto px-4 lg:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="h-16 overflow-hidden">
                <img src={footerLogo} alt="Alcaraván Logo" className="h-full w-auto object-contain" />
              </div>
              <span className="text-sm text-muted-foreground font-medium">
                © 2026 Sistemas Tecnológicos Alcaraván</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Arpía v2.1.0</span>          
              <span className="text-emerald-400">● Conectado</span>
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
};

export default Dashboard;
