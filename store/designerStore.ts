import { create } from 'zustand';
import { Seat, DesignerState, DEFAULT_SEAT_SIZE, DEFAULT_SEAT_SPACING } from '@/types/seat';

interface DesignerStore extends DesignerState {
  // Seat operations
  addSeat: (seat: Omit<Seat, 'id'>) => void;
  addSeats: (seats: Omit<Seat, 'id'>[]) => void;
  updateSeat: (id: string, updates: Partial<Seat>) => void;
  updateSeats: (ids: string[], updates: Partial<Seat>) => void;
  deleteSeat: (id: string) => void;
  deleteSeats: (ids: string[]) => void;
  
  // Selection
  selectSeat: (id: string, multi?: boolean) => void;
  deselectSeat: (id: string) => void;
  clearSelection: () => void;
  selectAll: () => void;
  
  // Copy/Paste
  copySelectedSeats: () => void;
  pasteSeats: (offsetX?: number, offsetY?: number) => void;
  
  // Canvas operations
  setScale: (scale: number) => void;
  setStagePosition: (position: { x: number; y: number }) => void;
  setTool: (tool: DesignerState['tool']) => void;
  toggleSnapToGrid: () => void;
  setGridSize: (size: number) => void;
  
  // Layout operations
  loadLayout: (seats: Seat[]) => void;
  clearLayout: () => void;
  
  // Bulk operations
  createRow: (startX: number, startY: number, count: number, category: Seat['category'], basePrice: number, startLabel: string) => void;
  createBlock: (startX: number, startY: number, rows: number, seatsPerRow: number, category: Seat['category'], basePrice: number, startLabel: string) => void;
}

let seatIdCounter = 0;
const generateSeatId = () => `seat_${++seatIdCounter}`;

export const useDesignerStore = create<DesignerStore>((set, get) => ({
  // Initial state
  seats: [],
  selectedSeatIds: [],
  copiedSeats: [],
  scale: 1,
  stagePosition: { x: 0, y: 0 },
  snapToGrid: false,
  gridSize: 50,
  tool: 'select',
  
  // Add single seat
  addSeat: (seatData) => {
    const seat: Seat = { ...seatData, id: generateSeatId() };
    set((state) => ({ seats: [...state.seats, seat] }));
  },
  
  // Add multiple seats
  addSeats: (seatsData) => {
    const newSeats = seatsData.map((seatData) => ({ ...seatData, id: generateSeatId() }));
    set((state) => ({ seats: [...state.seats, ...newSeats] }));
  },
  
  // Update single seat
  updateSeat: (id, updates) => {
    set((state) => ({
      seats: state.seats.map((seat) =>
        seat.id === id ? { ...seat, ...updates } : seat
      ),
    }));
  },
  
  // Update multiple seats
  updateSeats: (ids, updates) => {
    set((state) => ({
      seats: state.seats.map((seat) =>
        ids.includes(seat.id) ? { ...seat, ...updates } : seat
      ),
    }));
  },
  
  // Delete single seat
  deleteSeat: (id) => {
    set((state) => ({
      seats: state.seats.filter((seat) => seat.id !== id),
      selectedSeatIds: state.selectedSeatIds.filter((seatId) => seatId !== id),
    }));
  },
  
  // Delete multiple seats
  deleteSeats: (ids) => {
    set((state) => ({
      seats: state.seats.filter((seat) => !ids.includes(seat.id)),
      selectedSeatIds: state.selectedSeatIds.filter((id) => !ids.includes(id)),
    }));
  },
  
  // Select seat
  selectSeat: (id, multi = false) => {
    set((state) => {
      if (multi) {
        const isSelected = state.selectedSeatIds.includes(id);
        return {
          selectedSeatIds: isSelected
            ? state.selectedSeatIds.filter((seatId) => seatId !== id)
            : [...state.selectedSeatIds, id],
        };
      }
      return { selectedSeatIds: [id] };
    });
  },
  
  // Deselect seat
  deselectSeat: (id) => {
    set((state) => ({
      selectedSeatIds: state.selectedSeatIds.filter((seatId) => seatId !== id),
    }));
  },
  
  // Clear selection
  clearSelection: () => {
    set({ selectedSeatIds: [] });
  },
  
  // Select all seats
  selectAll: () => {
    set((state) => ({
      selectedSeatIds: state.seats.map((seat) => seat.id),
    }));
  },
  
  // Copy selected seats
  copySelectedSeats: () => {
    const { seats, selectedSeatIds } = get();
    const copiedSeats = seats.filter((seat) => selectedSeatIds.includes(seat.id));
    set({ copiedSeats });
  },
  
  // Paste seats
  pasteSeats: (offsetX = 50, offsetY = 50) => {
    const { copiedSeats, snapToGrid, gridSize } = get();
    if (copiedSeats.length === 0) return;
    
    const newSeats = copiedSeats.map((seat) => {
      let x = seat.x + offsetX;
      let y = seat.y + offsetY;
      
      if (snapToGrid) {
        x = Math.round(x / gridSize) * gridSize;
        y = Math.round(y / gridSize) * gridSize;
      }
      
      return {
        ...seat,
        x,
        y,
      };
    });
    
    get().addSeats(newSeats);
  },
  
  // Set scale
  setScale: (scale) => {
    set({ scale: Math.max(0.1, Math.min(5, scale)) });
  },
  
  // Set stage position
  setStagePosition: (position) => {
    set({ stagePosition: position });
  },
  
  // Set tool
  setTool: (tool) => {
    set({ tool });
  },
  
  // Toggle snap to grid
  toggleSnapToGrid: () => {
    set((state) => ({ snapToGrid: !state.snapToGrid }));
  },
  
  // Set grid size
  setGridSize: (size) => {
    set({ gridSize: Math.max(10, Math.min(200, size)) });
  },
  
  // Load layout
  loadLayout: (seats) => {
    // Update counter to avoid ID conflicts
    seats.forEach((seat) => {
      const idNum = parseInt(seat.id.split('_')[1] || '0');
      if (idNum > seatIdCounter) {
        seatIdCounter = idNum;
      }
    });
    set({ seats, selectedSeatIds: [] });
  },
  
  // Clear layout
  clearLayout: () => {
    set({ seats: [], selectedSeatIds: [], copiedSeats: [] });
  },
  
  // Create row of seats
  createRow: (startX, startY, count, category, basePrice, startLabel) => {
    const { snapToGrid, gridSize } = get();
    const seats: Omit<Seat, 'id'>[] = [];
    
    for (let i = 0; i < count; i++) {
      let x = startX + i * (DEFAULT_SEAT_SIZE + DEFAULT_SEAT_SPACING);
      let y = startY;
      
      if (snapToGrid) {
        x = Math.round(x / gridSize) * gridSize;
        y = Math.round(y / gridSize) * gridSize;
      }
      
      seats.push({
        x,
        y,
        category,
        price: basePrice,
        status: 'available',
        label: `${startLabel}${i + 1}`,
      });
    }
    
    get().addSeats(seats);
  },
  
  // Create block of seats
  createBlock: (startX, startY, rows, seatsPerRow, category, basePrice, startLabel) => {
    const { snapToGrid, gridSize } = get();
    const seats: Omit<Seat, 'id'>[] = [];
    
    for (let row = 0; row < rows; row++) {
      const rowLabel = String.fromCharCode(65 + row); // A, B, C...
      
      for (let col = 0; col < seatsPerRow; col++) {
        let x = startX + col * (DEFAULT_SEAT_SIZE + DEFAULT_SEAT_SPACING);
        let y = startY + row * (DEFAULT_SEAT_SIZE + DEFAULT_SEAT_SPACING);
        
        if (snapToGrid) {
          x = Math.round(x / gridSize) * gridSize;
          y = Math.round(y / gridSize) * gridSize;
        }
        
        seats.push({
          x,
          y,
          category,
          price: basePrice,
          status: 'available',
          label: `${rowLabel}${col + 1}`,
        });
      }
    }
    
    get().addSeats(seats);
  },
}));
