'use client';

import React, { useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useDesignerStore } from '@/store/designerStore';
import { Seat, STATUS_COLORS, SEAT_COLORS, DEFAULT_SEAT_SIZE } from '@/types/seat';

// Dynamically import Konva components to avoid SSR issues
const Stage = dynamic(() => import('react-konva').then(mod => mod.Stage), { ssr: false });
const Layer = dynamic(() => import('react-konva').then(mod => mod.Layer), { ssr: false });
const Circle = dynamic(() => import('react-konva').then(mod => mod.Circle), { ssr: false });
const Text = dynamic(() => import('react-konva').then(mod => mod.Text), { ssr: false });
const Rect = dynamic(() => import('react-konva').then(mod => mod.Rect), { ssr: false });

type Konva = typeof import('konva');

interface SeatNodeProps {
  seat: Seat;
  isSelected: boolean;
  onSelect: (e: any) => void;
  onDragEnd: (x: number, y: number) => void;
}

const SeatNode: React.FC<SeatNodeProps> = ({ seat, isSelected, onSelect, onDragEnd }) => {
  const getColor = () => {
    if (isSelected) return STATUS_COLORS.selected;
    if (seat.status === 'booked') return STATUS_COLORS.booked;
    if (seat.status === 'blocked') return STATUS_COLORS.blocked;
    return SEAT_COLORS[seat.category];
  };

  return (
    <>
      <Circle
        x={seat.x}
        y={seat.y}
        radius={DEFAULT_SEAT_SIZE / 2}
        fill={getColor()}
        stroke={isSelected ? '#fff' : '#000'}
        strokeWidth={isSelected ? 3 : 1}
        draggable
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={(e) => {
          onDragEnd(e.target.x(), e.target.y());
        }}
        shadowBlur={isSelected ? 10 : 0}
        shadowColor="black"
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

const SeatDesignerCanvas: React.FC = () => {
  const stageRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const {
    seats,
    selectedSeatIds,
    scale,
    stagePosition,
    snapToGrid,
    gridSize,
    tool,
    selectSeat,
    updateSeat,
    setScale,
    setStagePosition,
    clearSelection,
    addSeat,
  } = useDesignerStore();

  const [dimensions, setDimensions] = React.useState({ width: 800, height: 600 });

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
    setScale(newScale);

    const newPos = {
      x: pointer.x - mousePointTo.x * newScale,
      y: pointer.y - mousePointTo.y * newScale,
    };
    setStagePosition(newPos);
  };

  const handleStageClick = (e: any) => {
    // Click on empty area
    if (e.target === e.target.getStage()) {
      if (tool === 'select') {
        clearSelection();
      } else if (tool === 'add-seat') {
        const stage = stageRef.current;
        if (!stage) return;
        
        const pointer = stage.getPointerPosition();
        if (!pointer) return;
        
        let x = (pointer.x - stagePosition.x) / scale;
        let y = (pointer.y - stagePosition.y) / scale;
        
        if (snapToGrid) {
          x = Math.round(x / gridSize) * gridSize;
          y = Math.round(y / gridSize) * gridSize;
        }
        
        addSeat({
          x,
          y,
          category: 'normal',
          price: 100,
          status: 'available',
          label: 'A1',
        });
      }
    }
  };

  const handleSeatSelect = (seatId: string, e: any) => {
    const isMultiSelect = e.evt.shiftKey || e.evt.ctrlKey || e.evt.metaKey;
    selectSeat(seatId, isMultiSelect);
  };

  const handleSeatDragEnd = (seatId: string, x: number, y: number) => {
    let newX = x;
    let newY = y;
    
    if (snapToGrid) {
      newX = Math.round(x / gridSize) * gridSize;
      newY = Math.round(y / gridSize) * gridSize;
    }
    
    updateSeat(seatId, { x: newX, y: newY });
  };

  return (
    <div ref={containerRef} className="w-full h-full bg-gray-900">
      <Stage
        ref={stageRef}
        width={dimensions.width}
        height={dimensions.height}
        scaleX={scale}
        scaleY={scale}
        x={stagePosition.x}
        y={stagePosition.y}
        draggable={tool === 'select'}
        onWheel={handleWheel}
        onClick={handleStageClick}
        onDragEnd={(e) => {
          setStagePosition({ x: e.target.x(), y: e.target.y() });
        }}
      >
        <Layer>
          {/* Grid */}
          {snapToGrid && (
            <>
              {Array.from({ length: Math.ceil(dimensions.width / gridSize) + 10 }).map((_, i) => (
                <Rect
                  key={`grid-v-${i}`}
                  x={i * gridSize - stagePosition.x / scale}
                  y={-stagePosition.y / scale}
                  width={1}
                  height={dimensions.height / scale + 1000}
                  fill="#333"
                />
              ))}
              {Array.from({ length: Math.ceil(dimensions.height / gridSize) + 10 }).map((_, i) => (
                <Rect
                  key={`grid-h-${i}`}
                  x={-stagePosition.x / scale}
                  y={i * gridSize - stagePosition.y / scale}
                  width={dimensions.width / scale + 1000}
                  height={1}
                  fill="#333"
                />
              ))}
            </>
          )}
          
          {/* Seats */}
          {seats.map((seat) => (
            <SeatNode
              key={seat.id}
              seat={seat}
              isSelected={selectedSeatIds.includes(seat.id)}
              onSelect={(e: any) => handleSeatSelect(seat.id, e)}
              onDragEnd={(x, y) => handleSeatDragEnd(seat.id, x, y)}
            />
          ))}
        </Layer>
      </Stage>
    </div>
  );
};

export default SeatDesignerCanvas;
