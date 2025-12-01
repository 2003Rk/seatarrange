'use client';

import React from 'react';
import { useDesignerStore } from '@/store/designerStore';
import { SeatCategory } from '@/types/seat';

const PropertiesPanel: React.FC = () => {
  const { selectedSeatIds, seats, updateSeat, updateSeats } = useDesignerStore();

  const selectedSeats = seats.filter((s) => selectedSeatIds.includes(s.id));

  if (selectedSeats.length === 0) {
    return (
      <div className="w-80 bg-gray-800 text-white p-4">
        <h2 className="text-xl font-bold mb-4">Properties</h2>
        <p className="text-gray-400 text-sm">Select a seat to edit properties</p>
      </div>
    );
  }

  const isSingleSelection = selectedSeats.length === 1;
  const selectedSeat = selectedSeats[0];

  const handleLabelChange = (value: string) => {
    if (isSingleSelection) {
      updateSeat(selectedSeat.id, { label: value });
    }
  };

  const handleCategoryChange = (value: SeatCategory) => {
    if (isSingleSelection) {
      updateSeat(selectedSeat.id, { category: value });
    } else {
      updateSeats(selectedSeatIds, { category: value });
    }
  };

  const handlePriceChange = (value: number) => {
    if (isSingleSelection) {
      updateSeat(selectedSeat.id, { price: value });
    } else {
      updateSeats(selectedSeatIds, { price: value });
    }
  };

  const handleStatusChange = (value: 'available' | 'blocked') => {
    if (isSingleSelection) {
      updateSeat(selectedSeat.id, { status: value });
    } else {
      updateSeats(selectedSeatIds, { status: value });
    }
  };

  return (
    <div className="w-80 bg-gray-800 text-white p-4 overflow-y-auto">
      <h2 className="text-xl font-bold mb-4">Properties</h2>
      
      {selectedSeats.length > 1 && (
        <div className="mb-4 p-2 bg-blue-600 rounded text-sm">
          {selectedSeats.length} seats selected
        </div>
      )}

      {/* Label - only for single selection */}
      {isSingleSelection && (
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">Seat Label</label>
          <input
            type="text"
            value={selectedSeat.label}
            onChange={(e) => handleLabelChange(e.target.value)}
            className="w-full p-2 rounded bg-gray-700 text-white"
          />
        </div>
      )}

      {/* Position - only for single selection */}
      {isSingleSelection && (
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">Position</label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-gray-400">X</label>
              <input
                type="number"
                value={Math.round(selectedSeat.x)}
                onChange={(e) => updateSeat(selectedSeat.id, { x: Number(e.target.value) })}
                className="w-full p-2 rounded bg-gray-700 text-white"
              />
            </div>
            <div>
              <label className="text-xs text-gray-400">Y</label>
              <input
                type="number"
                value={Math.round(selectedSeat.y)}
                onChange={(e) => updateSeat(selectedSeat.id, { y: Number(e.target.value) })}
                className="w-full p-2 rounded bg-gray-700 text-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* Category */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2">Category</label>
        <select
          value={isSingleSelection ? selectedSeat.category : ''}
          onChange={(e) => handleCategoryChange(e.target.value as SeatCategory)}
          className="w-full p-2 rounded bg-gray-700 text-white"
        >
          {!isSingleSelection && <option value="">-- Select Category --</option>}
          <option value="normal">Normal</option>
          <option value="vip">VIP</option>
          <option value="premium">Premium</option>
        </select>
      </div>

      {/* Price */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2">Price</label>
        <input
          type="number"
          value={isSingleSelection ? selectedSeat.price : ''}
          onChange={(e) => handlePriceChange(Number(e.target.value))}
          placeholder={isSingleSelection ? '' : 'Set price for all'}
          className="w-full p-2 rounded bg-gray-700 text-white"
        />
      </div>

      {/* Status */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2">Status</label>
        <select
          value={isSingleSelection ? selectedSeat.status : ''}
          onChange={(e) => handleStatusChange(e.target.value as 'available' | 'blocked')}
          className="w-full p-2 rounded bg-gray-700 text-white"
        >
          {!isSingleSelection && <option value="">-- Select Status --</option>}
          <option value="available">Available</option>
          <option value="blocked">Blocked</option>
        </select>
      </div>

      {/* ID - only for single selection */}
      {isSingleSelection && (
        <div className="mt-6 pt-6 border-t border-gray-700">
          <p className="text-xs text-gray-400">Seat ID</p>
          <p className="text-sm font-mono">{selectedSeat.id}</p>
        </div>
      )}
    </div>
  );
};

export default PropertiesPanel;
