'use client';

import React, { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { useUserSelectionStore } from '@/store/userSelectionStore';
import { Seat, STATUS_COLORS, SEAT_COLORS, DEFAULT_SEAT_SIZE } from '@/types/seat';

// Dynamically import Konva components to avoid SSR issues
const Stage = dynamic(() => import('react-konva').then(mod => mod.Stage), { ssr: false });
const Layer = dynamic(() => import('react-konva').then(mod => mod.Layer), { ssr: false });
const Circle = dynamic(() => import('react-konva').then(mod => mod.Circle), { ssr: false });
const Text = dynamic(() => import('react-konva').then(mod => mod.Text), { ssr: false });

interface SeatNodeProps {
  seat: Seat;
  isSelected: boolean;
  onSelect: () => void;
}

const UserSeatNode: React.FC<SeatNodeProps> = ({ seat, isSelected, onSelect }) => {
  const getColor = () => {
    if (isSelected) return STATUS_COLORS.selected;
    if (seat.status === 'booked') return STATUS_COLORS.booked;
    return SEAT_COLORS[seat.category];
  };

  const isClickable = seat.status === 'available' || isSelected;

  return (
    <>
      <Circle
        x={seat.x}
        y={seat.y}
        radius={DEFAULT_SEAT_SIZE / 2}
        fill={getColor()}
        stroke={isSelected ? '#fff' : '#000'}
        strokeWidth={isSelected ? 3 : 1}
        onClick={isClickable ? onSelect : undefined}
        onTap={isClickable ? onSelect : undefined}
        opacity={seat.status === 'booked' ? 0.5 : 1}
        shadowBlur={isSelected ? 10 : 0}
        shadowColor="white"
        cursor={isClickable ? 'pointer' : 'not-allowed'}
      />
      <Text
        x={seat.x - 15}
        y={seat.y - 8}
        text={seat.label}
        fontSize={12}
        fill="#fff"
        fontStyle="bold"
        listening={false}
      />
    </>
  );
};

const UserSeatSelection: React.FC = () => {
  const stageRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { seats, selectedSeats, toggleSeat, getTotalPrice, getSelectedSeatsData, clearSelection } = useUserSelectionStore();

  const [dimensions, setDimensions] = React.useState({ width: 800, height: 600 });
  const [scale, setScale] = React.useState(1);
  const [stagePosition, setStagePosition] = React.useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const handleWheel = (e: any) => {
    e.evt.preventDefault();

    const stage = stageRef.current;
    if (!stage) return;

    const oldScale = scale;
    const pointer = stage.getPointerPosition();
    if (!pointer) return;

    const mousePointTo = {
      x: (pointer.x - stagePosition.x) / oldScale,
      y: (pointer.y - stagePosition.y) / oldScale,
    };

    const newScale = e.evt.deltaY > 0 ? oldScale * 0.9 : oldScale * 1.1;
    setScale(Math.max(0.5, Math.min(3, newScale)));

    const newPos = {
      x: pointer.x - mousePointTo.x * newScale,
      y: pointer.y - mousePointTo.y * newScale,
    };
    setStagePosition(newPos);
  };

  const totalPrice = getTotalPrice();
  const selectedSeatsData = getSelectedSeatsData();

  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }

    // Here you would typically make an API call to book the seats
    alert(`Booking ${selectedSeats.length} seat(s) for $${totalPrice}`);
  };

  return (
    <div className="flex h-screen">
      {/* Canvas */}
      <div ref={containerRef} className="flex-1 bg-gray-900">
        <Stage
          ref={stageRef}
          width={dimensions.width}
          height={dimensions.height}
          scaleX={scale}
          scaleY={scale}
          x={stagePosition.x}
          y={stagePosition.y}
          draggable
          onWheel={handleWheel}
          onDragEnd={(e) => {
            setStagePosition({ x: e.target.x(), y: e.target.y() });
          }}
        >
          <Layer>
            {seats.map((seat) => (
              <UserSeatNode
                key={seat.id}
                seat={seat}
                isSelected={selectedSeats.includes(seat.id)}
                onSelect={() => toggleSeat(seat.id)}
              />
            ))}
          </Layer>
        </Stage>
      </div>

      {/* Selection Panel */}
      <div className="w-96 bg-gray-800 text-white p-6 overflow-y-auto">
        <h2 className="text-2xl font-bold mb-6">Seat Selection</h2>

        {/* Legend */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold mb-3">Legend</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full" style={{ backgroundColor: STATUS_COLORS.available }}></div>
              <span className="text-sm">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full" style={{ backgroundColor: STATUS_COLORS.selected }}></div>
              <span className="text-sm">Selected</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full" style={{ backgroundColor: STATUS_COLORS.booked }}></div>
              <span className="text-sm">Booked</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full" style={{ backgroundColor: SEAT_COLORS.vip }}></div>
              <span className="text-sm">VIP</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full" style={{ backgroundColor: SEAT_COLORS.premium }}></div>
              <span className="text-sm">Premium</span>
            </div>
          </div>
        </div>

        {/* Selected Seats */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold mb-3">
            Selected Seats ({selectedSeats.length})
          </h3>
          {selectedSeatsData.length > 0 ? (
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {selectedSeatsData.map((seat) => (
                <div key={seat.id} className="flex justify-between items-center bg-gray-700 p-2 rounded">
                  <span className="font-semibold">{seat.label}</span>
                  <span className="text-sm">
                    {seat.category.toUpperCase()} - ${seat.price}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-sm">No seats selected</p>
          )}
        </div>

        {/* Total */}
        <div className="mb-6 p-4 bg-gray-700 rounded">
          <div className="flex justify-between items-center mb-2">
            <span className="text-lg font-semibold">Total:</span>
            <span className="text-2xl font-bold text-green-400">${totalPrice}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button
            onClick={handleBooking}
            disabled={selectedSeats.length === 0}
            className="w-full p-4 rounded bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed font-semibold text-lg"
          >
            Book Now
          </button>
          <button
            onClick={clearSelection}
            disabled={selectedSeats.length === 0}
            className="w-full p-3 rounded bg-red-600 hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed font-semibold"
          >
            Clear Selection
          </button>
        </div>

        {/* Instructions */}
        <div className="mt-6 pt-6 border-t border-gray-700">
          <h3 className="text-sm font-semibold mb-2">Instructions</h3>
          <ul className="text-xs text-gray-400 space-y-1">
            <li>• Click on a seat to select/deselect</li>
            <li>• Drag to pan around the view</li>
            <li>• Scroll to zoom in/out</li>
            <li>• Red seats are already booked</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default UserSeatSelection;
