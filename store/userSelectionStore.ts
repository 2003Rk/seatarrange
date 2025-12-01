import { create } from 'zustand';
import { Seat } from '@/types/seat';

interface UserSelectionStore {
  selectedSeats: string[];
  seats: Seat[];
  
  // Initialize with seat data
  initializeSeats: (seats: Seat[]) => void;
  
  // Selection operations
  toggleSeat: (seatId: string) => void;
  clearSelection: () => void;
  
  // Computed values
  getTotalPrice: () => number;
  getSelectedSeatsData: () => Seat[];
  canSelectSeat: (seatId: string) => boolean;
}

export const useUserSelectionStore = create<UserSelectionStore>((set, get) => ({
  selectedSeats: [],
  seats: [],
  
  initializeSeats: (seats) => {
    set({ seats, selectedSeats: [] });
  },
  
  toggleSeat: (seatId) => {
    const { seats, selectedSeats, canSelectSeat } = get();
    const seat = seats.find((s) => s.id === seatId);
    
    if (!seat) return;
    
    // If already selected, deselect
    if (selectedSeats.includes(seatId)) {
      set({ selectedSeats: selectedSeats.filter((id) => id !== seatId) });
      return;
    }
    
    // Check if can select
    if (!canSelectSeat(seatId)) return;
    
    // Add to selection
    set({ selectedSeats: [...selectedSeats, seatId] });
  },
  
  clearSelection: () => {
    set({ selectedSeats: [] });
  },
  
  getTotalPrice: () => {
    const { seats, selectedSeats } = get();
    return selectedSeats.reduce((total, seatId) => {
      const seat = seats.find((s) => s.id === seatId);
      return total + (seat?.price || 0);
    }, 0);
  },
  
  getSelectedSeatsData: () => {
    const { seats, selectedSeats } = get();
    return seats.filter((seat) => selectedSeats.includes(seat.id));
  },
  
  canSelectSeat: (seatId) => {
    const { seats } = get();
    const seat = seats.find((s) => s.id === seatId);
    return seat ? seat.status === 'available' : false;
  },
}));
