'use client';

import React, { useState, useEffect } from 'react';
import { useDesignerStore } from '@/store/designerStore';
import { Download, RefreshCw } from 'lucide-react';

interface Layout {
  _id: string;
  name: string;
  seats: any[];
  createdAt: string;
  updatedAt: string;
}

const LoadLayoutModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [layouts, setLayouts] = useState<Layout[]>([]);
  const [loading, setLoading] = useState(true);
  const { loadLayout } = useDesignerStore();

  useEffect(() => {
    loadLayouts();
  }, []);

  const loadLayouts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/seats/load');
      const data = await response.json();
      
      if (data.success) {
        setLayouts(data.layouts || []);
      }
    } catch (error) {
      console.error('Error loading layouts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadLayout = (layout: Layout) => {
    loadLayout(layout.seats);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-white">Load Layout</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl"
          >
            ×
          </button>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <RefreshCw className="animate-spin mx-auto mb-2" size={32} />
            <p className="text-gray-400">Loading layouts...</p>
          </div>
        ) : layouts.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-400">No saved layouts found</p>
            <p className="text-sm text-gray-500 mt-2">Create and save a layout first</p>
          </div>
        ) : (
          <div className="space-y-3">
            {layouts.map((layout) => (
              <div
                key={layout._id}
                className="bg-gray-700 rounded p-4 hover:bg-gray-600 cursor-pointer transition-colors"
                onClick={() => handleLoadLayout(layout)}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{layout.name}</h3>
                    <p className="text-sm text-gray-400">
                      {layout.seats.length} seats
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Created: {new Date(layout.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <button className="text-blue-400 hover:text-blue-300">
                    <Download size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LoadLayoutModal;
