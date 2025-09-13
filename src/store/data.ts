import { create } from 'zustand';
import type { WasteBin, Vehicle, WasteReport, TrainingModule, GreenToken, Ward } from '@/types';

interface DataState {
  wasteBins: WasteBin[];
  vehicles: Vehicle[];
  wasteReports: WasteReport[];
  trainingModules: TrainingModule[];
  greenTokens: GreenToken[];
  wards: Ward[];
  updateBinLevel: (binId: string, fillLevel: number) => void;
  addWasteReport: (report: Omit<WasteReport, 'id' | 'createdAt'>) => void;
  addGreenToken: (token: Omit<GreenToken, 'id'>) => void;
  updateVehicleLocation: (vehicleId: string, location: { lat: number; lng: number }) => void;
}

// Sample data
const sampleBins: WasteBin[] = [
  {
    id: '1',
    location: { lat: 12.2958, lng: 76.6394 },
    address: 'Mysuru Palace, Sayyaji Rao Road',
    fillLevel: 85,
    lastUpdated: new Date(),
    status: 'warning',
    type: 'wet',
  },
  {
    id: '2',
    location: { lat: 12.3051, lng: 76.6553 },
    address: 'Devaraja Market, Mysuru',
    fillLevel: 45,
    lastUpdated: new Date(),
    status: 'normal',
    type: 'dry',
  },
];

const sampleVehicles: Vehicle[] = [
  {
    id: '1',
    driverName: 'Manjunath Gowda',
    route: 'Mysuru Central Route A',
    location: { lat: 12.2958, lng: 76.6394 },
    status: 'active',
    wasteCollected: 1250,
    nextCollection: new Date(Date.now() + 2 * 60 * 60 * 1000),
  },
  {
    id: '2',
    driverName: 'Krishnamurthy',
    route: 'Vijayanagar Route B',
    location: { lat: 12.3373, lng: 76.6569 },
    status: 'active',
    wasteCollected: 980,
    nextCollection: new Date(Date.now() + 1 * 60 * 60 * 1000),
  },
];

const sampleTrainingModules: TrainingModule[] = [
  {
    id: '1',
    title: 'Waste Segregation Basics',
    description: 'Learn the fundamentals of proper waste segregation',
    videoUrl: 'https://example.com/video1',
    duration: 10,
    quiz: [
      {
        id: '1',
        question: 'Which bin should you use for food waste?',
        options: ['Green (Wet)', 'Blue (Dry)', 'Red (Hazardous)', 'Any bin'],
        correctAnswer: 0,
      },
    ],
    completed: false,
  },
  {
    id: '2',
    title: 'Hazardous Waste Handling',
    description: 'Safe disposal of hazardous materials',
    videoUrl: 'https://example.com/video2',
    duration: 15,
    quiz: [
      {
        id: '1',
        question: 'What should you do with expired medicines?',
        options: ['Throw in regular bin', 'Flush down toilet', 'Return to pharmacy', 'Bury in garden'],
        correctAnswer: 2,
      },
    ],
    completed: false,
  },
];

const sampleWards: Ward[] = [
  {
    id: '1',
    name: 'Krishnaraja Ward 15',
    segregationRate: 78,
    complianceScore: 85,
    population: 25000,
    wasteGenerated: 15000,
    recycled: 8500,
  },
  {
    id: '2',
    name: 'Chamaraja Ward 22',
    segregationRate: 82,
    complianceScore: 89,
    population: 30000,
    wasteGenerated: 18000,
    recycled: 11200,
  },
];

export const useDataStore = create<DataState>((set) => ({
  wasteBins: sampleBins,
  vehicles: sampleVehicles,
  wasteReports: [],
  trainingModules: sampleTrainingModules,
  greenTokens: [],
  wards: sampleWards,
  updateBinLevel: (binId, fillLevel) =>
    set((state) => ({
      wasteBins: state.wasteBins.map((bin) =>
        bin.id === binId
          ? {
              ...bin,
              fillLevel,
              status: fillLevel > 80 ? 'critical' : fillLevel > 60 ? 'warning' : 'normal',
              lastUpdated: new Date(),
            }
          : bin
      ),
    })),
  addWasteReport: (report) =>
    set((state) => ({
      wasteReports: [
        ...state.wasteReports,
        {
          ...report,
          id: Date.now().toString(),
          createdAt: new Date(),
          status: 'pending',
        },
      ],
    })),
  addGreenToken: (token) =>
    set((state) => ({
      greenTokens: [
        ...state.greenTokens,
        {
          ...token,
          id: Date.now().toString(),
        },
      ],
    })),
  updateVehicleLocation: (vehicleId, location) =>
    set((state) => ({
      vehicles: state.vehicles.map((vehicle) =>
        vehicle.id === vehicleId ? { ...vehicle, location } : vehicle
      ),
    })),
}));