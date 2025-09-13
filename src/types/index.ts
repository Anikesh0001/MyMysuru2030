export interface User {
  id: string;
  email: string;
  name: string;
  role: 'citizen' | 'worker' | 'champion' | 'admin';
  avatar?: string;
  tokens: number;
  level: number;
  badges: string[];
  trainingCompleted: boolean;
}

export interface WasteBin {
  id: string;
  location: {
    lat: number;
    lng: number;
  };
  address: string;
  fillLevel: number;
  lastUpdated: Date;
  status: 'normal' | 'warning' | 'critical';
  type: 'wet' | 'dry' | 'hazardous';
}

export interface Vehicle {
  id: string;
  driverName: string;
  route: string;
  location: {
    lat: number;
    lng: number;
  };
  status: 'active' | 'inactive' | 'maintenance';
  wasteCollected: number;
  nextCollection: Date;
}

export interface WasteReport {
  id: string;
  citizenId: string;
  location: {
    lat: number;
    lng: number;
  };
  address: string;
  image: string;
  description: string;
  status: 'pending' | 'verified' | 'resolved';
  createdAt: Date;
}

export interface TrainingModule {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  duration: number;
  quiz: QuizQuestion[];
  completed: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface GreenToken {
  id: string;
  amount: number;
  reason: string;
  date: Date;
  type: 'earned' | 'redeemed';
}

export interface Ward {
  id: string;
  name: string;
  segregationRate: number;
  complianceScore: number;
  population: number;
  wasteGenerated: number;
  recycled: number;
}