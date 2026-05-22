import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

export const MotoIcon: React.FC<IconProps> = ({ className = '', size = 48 }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 48 48" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path 
      d="M14 32C10.6863 32 8 29.3137 8 26C8 22.6863 10.6863 20 14 20C17.3137 20 20 22.6863 20 26C20 29.3137 17.3137 32 14 32Z" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      fill="none"
    />
    <path 
      d="M34 32C30.6863 32 28 29.3137 28 26C28 22.6863 30.6863 20 34 20C37.3137 20 40 22.6863 40 26C40 29.3137 37.3137 32 34 32Z" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      fill="none"
    />
    <path 
      d="M19 26H29" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round"
    />
    <path 
      d="M16 20L20 12H28L32 20" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      fill="none"
    />
    <path 
      d="M24 12V8" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round"
    />
    <path 
      d="M20 12L18 8" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round"
    />
    <path 
      d="M28 12L30 8" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round"
    />
    <circle cx="24" cy="8" r="2" fill="currentColor"/>
  </svg>
);

export const CarIcon: React.FC<IconProps> = ({ className = '', size = 48 }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 48 48" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path 
      d="M8 32V22L12 14H36L40 22V32" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      fill="none"
    />
    <path 
      d="M6 32H42" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round"
    />
    <path 
      d="M12 32C12 35.3137 9.31371 38 6 38" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round"
      fill="none"
    />
    <path 
      d="M36 32C36 35.3137 38.6863 38 42 38" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round"
      fill="none"
    />
    <path 
      d="M12 24H18" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round"
    />
    <path 
      d="M30 24H36" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round"
    />
    <path 
      d="M8 32C8 29.7909 9.79086 28 12 28C14.2091 28 16 29.7909 16 32" 
      stroke="currentColor" 
      strokeWidth="2"
      fill="none"
    />
    <path 
      d="M32 32C32 29.7909 33.7909 28 36 28C38.2091 28 40 29.7909 40 32" 
      stroke="currentColor" 
      strokeWidth="2"
      fill="none"
    />
  </svg>
);

export const TruckIcon: React.FC<IconProps> = ({ className = '', size = 48 }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 48 48" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <rect 
      x="4" 
      y="14" 
      width="24" 
      height="18" 
      rx="2" 
      stroke="currentColor" 
      strokeWidth="2.5"
      fill="none"
    />
    <path 
      d="M28 20H38L44 26V32H28" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      fill="none"
    />
    <path 
      d="M4 32H44" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round"
    />
    <circle 
      cx="12" 
      cy="36" 
      r="4" 
      stroke="currentColor" 
      strokeWidth="2"
      fill="none"
    />
    <circle 
      cx="36" 
      cy="36" 
      r="4" 
      stroke="currentColor" 
      strokeWidth="2"
      fill="none"
    />
    <path 
      d="M20 36H28" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round"
    />
    <path 
      d="M34 20V26H40" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
  </svg>
);

export const BusIcon: React.FC<IconProps> = ({ className = '', size = 48 }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 48 48" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <rect 
      x="4" 
      y="10" 
      width="40" 
      height="24" 
      rx="3" 
      stroke="currentColor" 
      strokeWidth="2.5"
      fill="none"
    />
    <path 
      d="M4 18H44" 
      stroke="currentColor" 
      strokeWidth="2"
    />
    <path 
      d="M4 34H44" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round"
    />
    <circle 
      cx="12" 
      cy="38" 
      r="4" 
      stroke="currentColor" 
      strokeWidth="2"
      fill="none"
    />
    <circle 
      cx="36" 
      cy="38" 
      r="4" 
      stroke="currentColor" 
      strokeWidth="2"
      fill="none"
    />
    <path 
      d="M20 38H28" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round"
    />
    <path 
      d="M10 14V10" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round"
    />
    <path 
      d="M38 14V10" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round"
    />
    <rect x="8" y="21" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <rect x="18" y="21" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <rect x="28" y="21" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <rect x="38" y="21" width="4" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/>
  </svg>
);

export const GandolaIcon: React.FC<IconProps> = ({ className = '', size = 48 }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 48 48" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Cabina */}
    <path 
      d="M32 16H42L46 24V32H32" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      fill="none"
    />
    {/* Trailer */}
    <rect 
      x="2" 
      y="12" 
      width="28" 
      height="20" 
      rx="2" 
      stroke="currentColor" 
      strokeWidth="2.5"
      fill="none"
    />
    {/* Líneas del trailer */}
    <path 
      d="M2 20H30" 
      stroke="currentColor" 
      strokeWidth="2"
    />
    <path 
      d="M2 32H46" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round"
    />
    {/* Ruedas */}
    <circle 
      cx="10" 
      cy="36" 
      r="4" 
      stroke="currentColor" 
      strokeWidth="2"
      fill="none"
    />
    <circle 
      cx="24" 
      cy="36" 
      r="4" 
      stroke="currentColor" 
      strokeWidth="2"
      fill="none"
    />
    <circle 
      cx="40" 
      cy="36" 
      r="4" 
      stroke="currentColor" 
      strokeWidth="2"
      fill="none"
    />
    {/* Conexión */}
    <path 
      d="M30 28H32" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round"
    />
    {/* Ventana cabina */}
    <path 
      d="M36 20V24H42" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
  </svg>
);

export const getVehicleIcon = (type: string, props?: IconProps) => {
  switch (type) {
    case 'moto':
      return <MotoIcon {...props} />;
    case 'car':
    case 'liviano':
      return <CarIcon {...props} />;
    case 'microbus':
    case 'bus':
      return <BusIcon {...props} />;
    case 'c350':
    case 'c750':
    case 'triton':
    case 'camion':
    case 'truck':
      return <TruckIcon {...props} />;
    case 'gandola':
    case 'gandola_combustible':
      return <GandolaIcon {...props} />;
    default:
      return <CarIcon {...props} />;
  }
};
