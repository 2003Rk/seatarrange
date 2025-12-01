'use client';

import React, { useEffect, useState } from 'react';
import UserSeatSelection from '@/components/UserSeatSelection';
import { useUserSelectionStore } from '@/store/userSelectionStore';
import { Seat } from '@/types/seat';

export default function SelectionPage() {
  const { initializeSeats } = useUserSelectionStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load seat layout from API
    const loadSeats = async () => {
      try {
        const response = await fetch('/api/seats/load');
        const data = await response.json();
        
        if (data.success && data.layouts && data.layouts.length > 0) {
          // Load the most recent layout
          const latestLayout = data.layouts[data.layouts.length - 1];
          initializeSeats(latestLayout.seats);
        } else {
          // If no layouts exist, create some sample seats
          const sampleSeats: Seat[] = generateSampleSeats();
          initializeSeats(sampleSeats);
        }
      } catch (error) {
        console.error('Error loading seats:', error);
        // Fallback to sample seats
        const sampleSeats: Seat[] = generateSampleSeats();
        initializeSeats(sampleSeats);
      } finally {
        setLoading(false);
      }
    };

    loadSeats();
  }, [initializeSeats]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900 text-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p>Loading seats...</p>
        </div>
      </div>
    );
  }

  return <UserSeatSelection />;
}

// Generate sample seats for demo purposes
function generateSampleSeats(): Seat[] {
  const seats: Seat[] = [];
  const categories: Array<'normal' | 'vip' | 'premium'> = ['normal', 'vip', 'premium'];
  
  let seatId = 0;
  
  // Create 10 rows
  for (let row = 0; row < 10; row++) {
    const rowLabel = String.fromCharCode(65 + row); // A, B, C...
    
    // 15 seats per row
    for (let col = 0; col < 15; col++) {
      const category = row < 3 ? 'vip' : row < 6 ? 'premium' : 'normal';
      const price = category === 'vip' ? 500 : category === 'premium' ? 300 : 100;
      const isBooked = Math.random() < 0.2; // 20% chance of being booked
      
      seats.push({
        id: `seat_${seatId++}`,
        x: 200 + col * 60,
        y: 100 + row * 60,
        category,
        price,
        status: isBooked ? 'booked' : 'available',
        label: `${rowLabel}${col + 1}`,
      });
    }
  }
  
  return seats;
}
