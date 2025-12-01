'use client';

import React, { useState } from 'react';
import { useDesignerStore } from '@/store/designerStore';
import { SeatCategory } from '@/types/seat';
import { Plus, Grid, Square, Copy, Trash2, Save, FolderOpen } from 'lucide-react';
import LoadLayoutModal from './LoadLayoutModal';

const DesignerSidebar: React.FC = () => {
  const {
    tool,
    snapToGrid,
    gridSize,
    selectedSeatIds,
    seats,
    setTool,
    toggleSnapToGrid,
    setGridSize,
    createRow,
    createBlock,
    copySelectedSeats,
    pasteSeats,
    deleteSeats,
  } = useDesignerStore();

  const [rowConfig, setRowConfig] = useState({
    count: 10,
    category: 'normal' as SeatCategory,
    price: 100,
    startLabel: 'A',
  });

  const [blockConfig, setBlockConfig] = useState({
    rows: 5,
    seatsPerRow: 10,
    category: 'normal' as SeatCategory,
    price: 100,
    startLabel: 'A',
  });

  const handleCreateRow = () => {
    createRow(100, 100, rowConfig.count, rowConfig.category, rowConfig.price, rowConfig.startLabel);
  };

  const handleCreateBlock = () => {
    createBlock(
      100,
      100,
      blockConfig.rows,
      blockConfig.seatsPerRow,
      blockConfig.category,
      blockConfig.price,
      blockConfig.startLabel
    );
  };

  const handleSaveLayout = async () => {
    try {
      const response = await fetch('/api/seats/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'My Layout',
          seats,
        }),
      });
      
      if (response.ok) {
        alert('Layout saved successfully!');
      }
    } catch (error) {
      console.error('Error saving layout:', error);
      alert('Failed to save layout');
    }
  };

  const selectedSeats = seats.filter((s) => selectedSeatIds.includes(s.id));
  const [showLoadModal, setShowLoadModal] = useState(false);

  return (
    <>
      {showLoadModal && <LoadLayoutModal onClose={() => setShowLoadModal(false)} />}
      <div className="w-80 bg-gray-800 text-white p-4 overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">Seat Designer</h2>

      {/* Tools */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold mb-2">Tools</h3>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setTool('select')}
            className={`p-2 rounded flex items-center justify-center gap-2 ${
              tool === 'select' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
            }`}
          >
            <Grid size={16} />
            Select
          </button>
          <button
            onClick={() => setTool('add-seat')}
            className={`p-2 rounded flex items-center justify-center gap-2 ${
              tool === 'add-seat' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
            }`}
          >
            <Plus size={16} />
            Add Seat
          </button>
        </div>
      </div>

      {/* Grid Settings */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold mb-2">Grid Settings</h3>
        <label className="flex items-center gap-2 mb-2">
          <input
            type="checkbox"
            checked={snapToGrid}
            onChange={toggleSnapToGrid}
            className="w-4 h-4"
          />
          <span>Snap to Grid</span>
        </label>
        {snapToGrid && (
          <div>
            <label className="text-xs">Grid Size: {gridSize}px</label>
            <input
              type="range"
              min="10"
              max="100"
              value={gridSize}
              onChange={(e) => setGridSize(Number(e.target.value))}
              className="w-full"
            />
          </div>
        )}
      </div>

      {/* Create Row */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold mb-2">Create Row</h3>
        <div className="space-y-2">
          <input
            type="number"
            placeholder="Seats Count"
            value={rowConfig.count}
            onChange={(e) => setRowConfig({ ...rowConfig, count: Number(e.target.value) })}
            className="w-full p-2 rounded bg-gray-700 text-white"
          />
          <select
            value={rowConfig.category}
            onChange={(e) => setRowConfig({ ...rowConfig, category: e.target.value as SeatCategory })}
            className="w-full p-2 rounded bg-gray-700 text-white"
          >
            <option value="normal">Normal</option>
            <option value="vip">VIP</option>
            <option value="premium">Premium</option>
          </select>
          <input
            type="number"
            placeholder="Price"
            value={rowConfig.price}
            onChange={(e) => setRowConfig({ ...rowConfig, price: Number(e.target.value) })}
            className="w-full p-2 rounded bg-gray-700 text-white"
          />
          <input
            type="text"
            placeholder="Start Label (e.g., A)"
            value={rowConfig.startLabel}
            onChange={(e) => setRowConfig({ ...rowConfig, startLabel: e.target.value })}
            className="w-full p-2 rounded bg-gray-700 text-white"
          />
          <button
            onClick={handleCreateRow}
            className="w-full p-2 rounded bg-green-600 hover:bg-green-700 flex items-center justify-center gap-2"
          >
            <Square size={16} />
            Create Row
          </button>
        </div>
      </div>

      {/* Create Block */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold mb-2">Create Block</h3>
        <div className="space-y-2">
          <input
            type="number"
            placeholder="Rows"
            value={blockConfig.rows}
            onChange={(e) => setBlockConfig({ ...blockConfig, rows: Number(e.target.value) })}
            className="w-full p-2 rounded bg-gray-700 text-white"
          />
          <input
            type="number"
            placeholder="Seats Per Row"
            value={blockConfig.seatsPerRow}
            onChange={(e) => setBlockConfig({ ...blockConfig, seatsPerRow: Number(e.target.value) })}
            className="w-full p-2 rounded bg-gray-700 text-white"
          />
          <select
            value={blockConfig.category}
            onChange={(e) => setBlockConfig({ ...blockConfig, category: e.target.value as SeatCategory })}
            className="w-full p-2 rounded bg-gray-700 text-white"
          >
            <option value="normal">Normal</option>
            <option value="vip">VIP</option>
            <option value="premium">Premium</option>
          </select>
          <input
            type="number"
            placeholder="Price"
            value={blockConfig.price}
            onChange={(e) => setBlockConfig({ ...blockConfig, price: Number(e.target.value) })}
            className="w-full p-2 rounded bg-gray-700 text-white"
          />
          <button
            onClick={handleCreateBlock}
            className="w-full p-2 rounded bg-green-600 hover:bg-green-700 flex items-center justify-center gap-2"
          >
            <Square size={16} />
            Create Block
          </button>
        </div>
      </div>

      {/* Actions */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold mb-2">Actions</h3>
        <div className="space-y-2">
          <button
            onClick={copySelectedSeats}
            disabled={selectedSeatIds.length === 0}
            className="w-full p-2 rounded bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Copy size={16} />
            Copy Selected ({selectedSeatIds.length})
          </button>
          <button
            onClick={() => pasteSeats()}
            className="w-full p-2 rounded bg-blue-600 hover:bg-blue-700 flex items-center justify-center gap-2"
          >
            <Copy size={16} />
            Paste
          </button>
          <button
            onClick={() => deleteSeats(selectedSeatIds)}
            disabled={selectedSeatIds.length === 0}
            className="w-full p-2 rounded bg-red-600 hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Trash2 size={16} />
            Delete Selected
          </button>
        </div>
      </div>

      {/* Save/Load */}
      <div className="space-y-2">
        <button
          onClick={handleSaveLayout}
          className="w-full p-3 rounded bg-purple-600 hover:bg-purple-700 flex items-center justify-center gap-2 font-semibold"
        >
          <Save size={16} />
          Save Layout
        </button>
        <button
          onClick={() => setShowLoadModal(true)}
          className="w-full p-3 rounded bg-indigo-600 hover:bg-indigo-700 flex items-center justify-center gap-2 font-semibold"
        >
          <FolderOpen size={16} />
          Load Layout
        </button>
      </div>

      {/* Stats */}
      <div className="mt-6 pt-6 border-t border-gray-700">
        <h3 className="text-sm font-semibold mb-2">Stats</h3>
        <p className="text-sm">Total Seats: {seats.length}</p>
        <p className="text-sm">Selected: {selectedSeats.length}</p>
      </div>
    </div>
    </>
  );
};

export default DesignerSidebar;
