
export enum PookemonType {
  HYDRATION = 'Hydration Hero',
  FIBER = 'High Fiber',
  PROBIOTIC = 'Probiotic Pal',
  VEGGIE = 'Veggie Viking'
}

export interface Pookemon {
  id: string;
  name: string;
  type: PookemonType;
  imageUrl: string;
  caught: boolean;
}

export interface UserStats {
  level: number;
  xp: number;
  xpToNextLevel: number;
  streak: number;
  dailyWater: number;
  waterGoal: number;
  pooLogsCount: number;
}

export type View = 'HOME' | 'HYDRATE' | 'LOG' | 'DEX' | 'HEALTH' | 'CAPTURE_SUCCESS' | 'CAPTURE_FAILURE';
