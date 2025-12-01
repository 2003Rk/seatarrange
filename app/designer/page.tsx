'use client';

import React from 'react';
import SeatDesignerCanvas from '@/components/SeatDesignerCanvas';
import DesignerSidebar from '@/components/DesignerSidebar';
import PropertiesPanel from '@/components/PropertiesPanel';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';

export default function DesignerPage() {
  // Enable keyboard shortcuts
  useKeyboardShortcuts();

  return (
    <div className="flex h-screen bg-gray-900">
      <DesignerSidebar />
      <div className="flex-1">
        <SeatDesignerCanvas />
      </div>
      <PropertiesPanel />
    </div>
  );
}
