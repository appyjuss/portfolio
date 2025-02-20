"use client";
import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

const CanvasWrapper = ({ children }) => {
  return (
    <Canvas camera={{ position: [0, 5, 10], fov: 50 }}>
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />

      {/* Camera Controls */}
      <OrbitControls />

      {/* Render Child Components (e.g., Room, Ramp) */}
      {children}
    </Canvas>
  );
};

export default CanvasWrapper;