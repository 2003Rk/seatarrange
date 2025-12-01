'use client';

import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, Users } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            Seat Designer
          </h1>
          <p className="text-xl text-gray-300">
            Professional seat management system for venues and events
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Admin Designer Card */}
          <Link href="/designer">
            <div className="bg-gray-800 rounded-lg p-8 hover:bg-gray-750 transition-all duration-300 hover:scale-105 cursor-pointer border-2 border-gray-700 hover:border-blue-500">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                  <LayoutDashboard size={40} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Admin Designer</h2>
                <p className="text-gray-300 mb-6">
                  Create and manage seat layouts with drag-and-drop interface
                </p>
                <ul className="text-left text-sm text-gray-400 space-y-2">
                  <li>✓ Interactive canvas with zoom & pan</li>
                  <li>✓ Create rows and blocks of seats</li>
                  <li>✓ Set pricing and categories</li>
                  <li>✓ Bulk edit capabilities</li>
                  <li>✓ Save and load layouts</li>
                </ul>
              </div>
            </div>
          </Link>

          {/* User Selection Card */}
          <Link href="/selection">
            <div className="bg-gray-800 rounded-lg p-8 hover:bg-gray-750 transition-all duration-300 hover:scale-105 cursor-pointer border-2 border-gray-700 hover:border-purple-500">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center mb-6">
                  <Users size={40} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Seat Selection</h2>
                <p className="text-gray-300 mb-6">
                  Customer view for selecting and booking seats
                </p>
                <ul className="text-left text-sm text-gray-400 space-y-2">
                  <li>✓ Interactive seat selection</li>
                  <li>✓ Real-time availability</li>
                  <li>✓ Price calculation</li>
                  <li>✓ Color-coded categories</li>
                  <li>✓ Zoom and pan controls</li>
                </ul>
              </div>
            </div>
          </Link>
        </div>

        {/* Features Section */}
        <div className="mt-20 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Key Features</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-800 rounded-lg p-6 text-center">
              <h3 className="text-xl font-bold mb-2">Konva.js Canvas</h3>
              <p className="text-gray-400 text-sm">
                High-performance interactive canvas with drag, drop, zoom, and pan
              </p>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 text-center">
              <h3 className="text-xl font-bold mb-2">Zustand State</h3>
              <p className="text-gray-400 text-sm">
                Efficient state management for seamless user experience
              </p>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 text-center">
              <h3 className="text-xl font-bold mb-2">TypeScript</h3>
              <p className="text-gray-400 text-sm">
                Type-safe code with excellent developer experience
              </p>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 text-center">
              <h3 className="text-xl font-bold mb-2">Next.js 14</h3>
              <p className="text-gray-400 text-sm">
                Modern React framework with App Router and API routes
              </p>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 text-center">
              <h3 className="text-xl font-bold mb-2">TailwindCSS</h3>
              <p className="text-gray-400 text-sm">
                Beautiful, responsive UI with utility-first CSS
              </p>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 text-center">
              <h3 className="text-xl font-bold mb-2">MongoDB</h3>
              <p className="text-gray-400 text-sm">
                Flexible data storage for seat layouts and bookings
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
