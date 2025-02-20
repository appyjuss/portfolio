"use client";
import React from 'react';
import { useLoader } from '@react-three/fiber';
import { TextureLoader, RepeatWrapping } from 'three';

const Ramp = () => {
  // Load grass texture for ramp
  const grassTexture = useLoader(TextureLoader, '/textures/grass.jpg');
  grassTexture.wrapS = grassTexture.wrapT = RepeatWrapping;
  grassTexture.repeat.set(1, 1);

  return (
    <mesh position={[0, 0.5, -5]} rotation={[-Math.PI / 6, 0, 0]}>
      <planeGeometry args={[4, 3]} />
      <meshStandardMaterial map={grassTexture} />
    </mesh>
  );
};

export default Ramp;