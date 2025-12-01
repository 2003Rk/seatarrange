'use client';

import { useEffect } from 'react';
import { useDesignerStore } from '@/store/designerStore';

export function useKeyboardShortcuts() {
  const {
    selectedSeatIds,
    copySelectedSeats,
    pasteSeats,
    deleteSeats,
    selectAll,
  } = useDesignerStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Copy: Ctrl/Cmd + C
      if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
        e.preventDefault();
        if (selectedSeatIds.length > 0) {
          copySelectedSeats();
        }
      }

      // Paste: Ctrl/Cmd + V
      if ((e.ctrlKey || e.metaKey) && e.key === 'v') {
        e.preventDefault();
        pasteSeats();
      }

      // Delete: Delete or Backspace
      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        if (selectedSeatIds.length > 0) {
          deleteSeats(selectedSeatIds);
        }
      }

      // Select All: Ctrl/Cmd + A
      if ((e.ctrlKey || e.metaKey) && e.key === 'a') {
        e.preventDefault();
        selectAll();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedSeatIds, copySelectedSeats, pasteSeats, deleteSeats, selectAll]);
}
