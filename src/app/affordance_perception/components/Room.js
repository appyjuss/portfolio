"use client";
import React from 'react';
import { useLoader } from '@react-three/fiber';
import { TextureLoader, RepeatWrapping } from 'three';

const Room = () => {
  // Load laminated floor texture
  const floorTexture = useLoader(TextureLoader, '/textures/laminated_floor.jpg');
  floorTexture.wrapS = floorTexture.wrapT = RepeatWrapping;
  floorTexture.repeat.set(4, 4);

  return (
    <>
      {/* Laminated Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial map={floorTexture} />
      </mesh>

      {/* Optional Wall for Depth */}
      <mesh position={[0, 5, -10]} rotation={[0, 0, 0]}>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#f0f0f0" />
      </mesh>
    </>
  );
};

export default Room;