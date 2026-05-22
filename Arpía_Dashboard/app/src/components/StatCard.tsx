import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { getVehicleIcon } from './icons/VehicleIcons';
import type { VehicleCount } from '@/types';

interface StatCardProps {
  data: VehicleCount;
  index: number;
}

export const StatCard: React.FC<StatCardProps> = ({ data, index }) => {
  const isPositiveTrend = data.trend >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={{ 
        scale: 1.03,
        transition: { duration: 0.2 }
      }}
      className="relative group"
    >
      <div className="relative overflow-hidden rounded-xl bg-card border border-border p-5 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
        {/* Background gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Glow effect */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/0 via-primary/30 to-primary/0 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500 rounded-xl" />
        
        <div className="relative z-10">
          {/* Header with icon and label */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                {getVehicleIcon(data.type, { size: 28 })}
              </div>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                {data.label}
              </span>
            </div>
          </div>

          {/* Counter */}
          <div className="flex items-baseline gap-1 mb-3">
            <span className="text-4xl font-bold text-foreground font-mono-numbers tracking-tight">
              <CountUp
                end={data.count}
                duration={1.5}
                separator=","
                useEasing={true}
                preserveValue={true}
              />
            </span>
          </div>

          {/* Trend indicator */}
          <div className="flex items-center gap-2">
            <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
              isPositiveTrend 
                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' 
                : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
            }`}>
              {isPositiveTrend ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              <span>{isPositiveTrend ? '+' : ''}{data.trend}</span>
            </div>
            <span className="text-xs text-muted-foreground">
              en la última hora
            </span>
          </div>
        </div>

        {/* Bottom accent line */}
        <motion.div 
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent"
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  );
};

export default StatCard;
