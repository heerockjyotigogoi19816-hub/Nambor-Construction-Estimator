export interface MaterialConstant {
  id: string;
  name: string;
  unit: string;
  factor: number; // quantity per sq ft
  defaultRate: number; // price per unit
  category: 'Structure' | 'Finishing' | 'Fittings';
}

export interface WorkConstant {
  id: string;
  name: string;
  unit: string;
  factor: number; // multiplier for cost per sq ft or lumpsum
  defaultRate: number; // rate per unit
  isLumpSum?: boolean;
  category: 'Labor' | 'Services' | 'Misc';
}

export interface CalculatedItem {
  id: string;
  name: string;
  unit: string;
  quantity: number;
  rate: number;
  amount: number;
  percentage: number;
}

export interface ProjectSettings {
  builtUpArea: number;
  qualityTier: 'Economical' | 'Medium' | 'Luxurious';
}

export interface ScheduleItem {
  id: string;
  task: string;
  startDay: number;
  duration: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}