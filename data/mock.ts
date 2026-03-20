// Mock data for the aquarium 3D scene
// All data is hardcoded for localhost-only benchmark testing

export interface FishData {
  id: string;
  type: 'clownfish' | 'bluefish';
  position: [number, number, number];
  color: string;
  scale: number;
  speed: number;
}

export interface PlantData {
  id: string;
  position: [number, number, number];
  height: number;
  segments: number;
  color: string;
}

export interface PebbleData {
  id: string;
  position: [number, number, number];
  scale: number;
  color: string;
}

export interface FilterData {
  position: [number, number, number];
  isOn: boolean;
  scumLevel: number; // 0-100, where 100 is fully covered
}

export interface ShipwreckData {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  name: string;
}

// Fish mock data
export const clownFishData: FishData = {
  id: 'F002',
  type: 'clownfish',
  position: [2.5, -2, 1.5],
  color: '#FF8A65', // Orange from design spec
  scale: 0.8,
  speed: 0.02,
};

export const blueFishData: FishData = {
  id: 'F004',
  type: 'bluefish',
  position: [0, 0, 0],
  color: '#1a237e', // Dark blue
  finColor: '#FFD700', // Yellow fins/tail
  scale: 1.0,
  speed: 0.015,
} as FishData & { finColor: string };

// Plant mock data
export const plantData: PlantData = {
  id: 'F007',
  position: [2.5, -3, 2],
  height: 3,
  segments: 8,
  color: '#4CD3A1', // Green from design spec accent_3
};

// Pebbles mock data - multiple pebbles at bottom
export const pebblesData: PebbleData[] = [
  { id: 'P001', position: [-2, -3.8, -1], scale: 0.3, color: '#D4A574' },
  { id: 'P002', position: [-1.5, -3.8, 0.5], scale: 0.25, color: '#C4956A' },
  { id: 'P003', position: [-1, -3.8, -0.5], scale: 0.35, color: '#D4A574' },
  { id: 'P004', position: [0, -3.8, 0], scale: 0.4, color: '#C4956A' },
  { id: 'P005', position: [1, -3.8, 1], scale: 0.3, color: '#D4A574' },
  { id: 'P006', position: [1.5, -3.8, -1], scale: 0.28, color: '#C4956A' },
  { id: 'P007', position: [2, -3.8, 0.5], scale: 0.32, color: '#D4A574' },
  { id: 'P008', position: [-0.5, -3.8, 1.5], scale: 0.26, color: '#C4956A' },
  { id: 'P009', position: [0.5, -3.8, -1.5], scale: 0.34, color: '#D4A574' },
  { id: 'P010', position: [-2.5, -3.8, 0], scale: 0.22, color: '#C4956A' },
];

// Tank filter mock data
export const filterData: FilterData = {
  position: [-2.5, 2, -1.5],
  isOn: true,
  scumLevel: 0,
};

// Shipwreck mock data
export const shipwreckData: ShipwreckData = {
  position: [-2, -3, -1],
  rotation: [0, Math.PI / 6, 0],
  scale: 1.2,
  name: 'seabench',
};

// Water line configuration
export const waterLineConfig = {
  position: [0, 3.5, 0],
  color: '#5DA9FF', // Accent blue from design spec
  shimmer: true,
  bubbles: true,
  waveSpeed: 0.5,
  waveHeight: 0.2,
};

// Tank boundaries
export const tankBounds = {
  width: 8,
  height: 8,
  depth: 6,
  glassThickness: 0.1,
};

// Animation timing constants
export const animationConfig = {
  filterScumAccumulationTime: 10000, // 10 seconds to full scum
  fishWriggleDuration: 3000, // 3 seconds
  plantElasticity: 0.3,
  swaySpeed: 0.02,
};
