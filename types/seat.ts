export type SeatStatus = 'available' | 'booked' | 'blocked' | 'selected';
export type SeatCategory = 'normal' | 'vip' | 'premium';

export interface Seat {
  id: string;
  x: number;
  y: number;
  category: SeatCategory;
  price: number;
  status: SeatStatus;
  label: string;
  rotation?: number;
  width?: number;
  height?: number;
}

export interface SeatLayout {
  id?: string;
  name: string;
  seats: Seat[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface DesignerState {
  seats: Seat[];
  selectedSeatIds: string[];
  copiedSeats: Seat[];
  scale: number;
  stagePosition: { x: number; y: number };
  snapToGrid: boolean;
  gridSize: number;
  tool: 'select' | 'add-seat' | 'add-row' | 'add-block';
}

export interface UserSelectionState {
  selectedSeats: string[];
  totalPrice: number;
}

export const SEAT_COLORS: Record<SeatCategory, string> = {
  normal: '#10b981',
  vip: '#a855f7',
  premium: '#f59e0b',
};

export const STATUS_COLORS: Record<SeatStatus, string> = {
  available: '#10b981',
  booked: '#ef4444',
  blocked: '#6b7280',
  selected: '#3b82f6',
};

export const DEFAULT_SEAT_SIZE = 40;
export const DEFAULT_SEAT_SPACING = 10;
