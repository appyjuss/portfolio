"use client";
import React from 'react';
import { useLoader } from '@react-three/fiber';
import { TextureLoader, RepeatWrapping } from 'three';

const Ramp = ({ position = [0, 0, 1], rotation = [-Math.PI / 3, 0, 0] }) => {
  // Define variables for geometry size and texture repeat values
  let width = 2;
  const height = 10;

  // Check if the ramp is at 0 degree rotation
  if (rotation[0] === 0) {
    width = 1; // Set width to half if rotation is 0 degrees
  }

  const textureRepeatX = width / 2;
  const textureRepeatY = height / 2;

  // Load grass textures for ramp
  const grassTexture = useLoader(TextureLoader, '/textures/Poliigon_GrassPatchyGround_4585/1K/Poliigon_GrassPatchyGround_4585_BaseColor.jpg');
  const grassAmbientOcclusion = useLoader(TextureLoader, '/textures/Poliigon_GrassPatchyGround_4585/1K/Poliigon_GrassPatchyGround_4585_AmbientOcclusion.jpg');
  const grassDisplacement = useLoader(TextureLoader, '/textures/Poliigon_GrassPatchyGround_4585/1K/Poliigon_GrassPatchyGround_4585_Displacement.jpg');
  const grassMetallic = useLoader(TextureLoader, '/textures/Poliigon_GrassPatchyGround_4585/1K/Poliigon_GrassPatchyGround_4585_Metallic.jpg');
  const grassNormal = useLoader(TextureLoader, '/textures/Poliigon_GrassPatchyGround_4585/1K/Poliigon_GrassPatchyGround_4585_Normal.jpg');
  const grassRoughness = useLoader(TextureLoader, '/textures/Poliigon_GrassPatchyGround_4585/1K/Poliigon_GrassPatchyGround_4585_Roughness.jpg');

  // Set texture wrapping and repeat for grass textures
  grassTexture.wrapS = grassTexture.wrapT = RepeatWrapping;
  grassTexture.repeat.set(textureRepeatX, textureRepeatY);
  grassAmbientOcclusion.wrapS = grassAmbientOcclusion.wrapT = RepeatWrapping;
  grassAmbientOcclusion.repeat.set(textureRepeatX, textureRepeatY);
  grassDisplacement.wrapS = grassDisplacement.wrapT = RepeatWrapping;
  grassDisplacement.repeat.set(textureRepeatX, textureRepeatY);
  grassMetallic.wrapS = grassMetallic.wrapT = RepeatWrapping;
  grassMetallic.repeat.set(textureRepeatX, textureRepeatY);
  grassNormal.wrapS = grassNormal.wrapT = RepeatWrapping;
  grassNormal.repeat.set(textureRepeatX, textureRepeatY);
  grassRoughness.wrapS = grassRoughness.wrapT = RepeatWrapping;
  grassRoughness.repeat.set(textureRepeatX, textureRepeatY);

  return (
    <mesh position={position} rotation={rotation} receiveShadow>
      <planeGeometry args={[width, height]} />
      <meshStandardMaterial
        map={grassTexture}
        aoMap={grassAmbientOcclusion}
        displacementMap={grassDisplacement}
        displacementScale={0.1}
        metalnessMap={grassMetallic}
        normalMap={grassNormal}
        roughnessMap={grassRoughness}
      />
    </mesh>
  );
};

export default Ramp;