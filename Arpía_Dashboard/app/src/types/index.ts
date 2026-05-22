export type VehicleType = 
  | 'moto'
  | 'car'
  | 'liviano'
  | 'c350'
  | 'c750'
  | 'camion'
  | 'truck'
  | 'microbus'
  | 'bus'
  | 'triton'
  | 'gandola'
  | 'gandola_combustible';

export interface VehicleCount {
  type: VehicleType;
  count: number;
  trend: number;
  label: string;
}

export interface Detection {
  id: string;
  plate: string;
  vehicleType: VehicleType;
  confidence: number;
  timestamp: Date;
  cameraId: string;
  imageUrl?: string;
}

export interface Camera {
  id: string;
  name: string;
  url: string;
  status: 'online' | 'offline' | 'error';
  location: string;
}

export interface NeuralNetworkConfig {
  confidenceThreshold: number;
  nmsThreshold: number;
  inputSize: number;
  enabledClasses: VehicleType[];
}
