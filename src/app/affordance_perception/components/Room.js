"use client";
import React from 'react';
import { useLoader } from '@react-three/fiber';
import { TextureLoader, RepeatWrapping } from 'three';

const Room = () => {
  // Load textures for the laminated floor
  const floorTexture = useLoader(TextureLoader, '/textures/Poliigon_WoodVeneerOak_7760/1K/laminated_floor.jpg');
  const floorAmbientOcclusion = useLoader(TextureLoader, '/textures/Poliigon_WoodVeneerOak_7760/1K/Poliigon_WoodVeneerOak_7760_AmbientOcclusion.jpg');
  const floorDisplacement = useLoader(TextureLoader, '/textures/Poliigon_WoodVeneerOak_7760/1K/Poliigon_WoodVeneerOak_7760_Displacement.jpg');
  const floorMetallic = useLoader(TextureLoader, '/textures/Poliigon_WoodVeneerOak_7760/1K/Poliigon_WoodVeneerOak_7760_Metallic.jpg');
  const floorNormal = useLoader(TextureLoader, '/textures/Poliigon_WoodVeneerOak_7760/1K/Poliigon_WoodVeneerOak_7760_Normal.png');
  const floorRoughness = useLoader(TextureLoader, '/textures/Poliigon_WoodVeneerOak_7760/1K/Poliigon_WoodVeneerOak_7760_Roughness.jpg');

  // Set texture wrapping and repeat for floor textures
  floorTexture.wrapS = floorTexture.wrapT = RepeatWrapping;
  floorTexture.repeat.set(2, 2);
  floorAmbientOcclusion.wrapS = floorAmbientOcclusion.wrapT = RepeatWrapping;
  floorAmbientOcclusion.repeat.set(2, 2);
  floorDisplacement.wrapS = floorDisplacement.wrapT = RepeatWrapping;
  floorDisplacement.repeat.set(2, 2);
  floorMetallic.wrapS = floorMetallic.wrapT = RepeatWrapping;
  floorMetallic.repeat.set(2, 2);
  floorNormal.wrapS = floorNormal.wrapT = RepeatWrapping;
  floorNormal.repeat.set(2, 2);
  floorRoughness.wrapS = floorRoughness.wrapT = RepeatWrapping;
  floorRoughness.repeat.set(2, 2);

  // Load textures for the walls
  const wallTexture = useLoader(TextureLoader, '/textures/Poliigon_PlasterPainted_7664/512/wall_texture.jpg');
  const wallAmbientOcclusion = useLoader(TextureLoader, '/textures/Poliigon_PlasterPainted_7664/512/Poliigon_PlasterPainted_7664_AmbientOcclusion.jpg');
  const wallDisplacement = useLoader(TextureLoader, '/textures/Poliigon_PlasterPainted_7664/512/Poliigon_PlasterPainted_7664_Displacement.jpg');
  const wallMetallic = useLoader(TextureLoader, '/textures/Poliigon_PlasterPainted_7664/512/Poliigon_PlasterPainted_7664_Metallic.jpg');
  const wallNormal = useLoader(TextureLoader, '/textures/Poliigon_PlasterPainted_7664/512/Poliigon_PlasterPainted_7664_Normal.jpg');
  const wallRoughness = useLoader(TextureLoader, '/textures/Poliigon_PlasterPainted_7664/512/Poliigon_PlasterPainted_7664_Roughness.jpg');

  // Set texture wrapping and repeat for wall textures
  wallTexture.wrapS = wallTexture.wrapT = RepeatWrapping;
  wallTexture.repeat.set(2, 2);
  wallAmbientOcclusion.wrapS = wallAmbientOcclusion.wrapT = RepeatWrapping;
  wallAmbientOcclusion.repeat.set(2, 2);
  wallDisplacement.wrapS = wallDisplacement.wrapT = RepeatWrapping;
  wallDisplacement.repeat.set(2, 2);
  wallMetallic.wrapS = wallMetallic.wrapT = RepeatWrapping;
  wallMetallic.repeat.set(2, 2);
  wallNormal.wrapS = wallNormal.wrapT = RepeatWrapping;
  wallNormal.repeat.set(2, 2);
  wallRoughness.wrapS = wallRoughness.wrapT = RepeatWrapping;
  wallRoughness.repeat.set(2, 2);

  return (
    <>
      {/* Laminated Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial
          map={floorTexture}
          aoMap={floorAmbientOcclusion}
          displacementMap={floorDisplacement}
          displacementScale={0.1}
          metalnessMap={floorMetallic}
          normalMap={floorNormal}
          roughnessMap={floorRoughness}
        />
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 5, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#f0f0f0" />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 2.5, -5]} rotation={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 5]} />
        <meshStandardMaterial
          map={wallTexture}
          aoMap={wallAmbientOcclusion}
          displacementMap={wallDisplacement}
          displacementScale={0.1}
          metalnessMap={wallMetallic}
          normalMap={wallNormal}
          roughnessMap={wallRoughness}
        />
      </mesh>

      {/* Front Wall */}
      <mesh position={[0, 2.5, 5]} rotation={[0, Math.PI, 0]} receiveShadow>
        <planeGeometry args={[10, 5]} />
        <meshStandardMaterial
          map={wallTexture}
          aoMap={wallAmbientOcclusion}
          displacementMap={wallDisplacement}
          displacementScale={0.1}
          metalnessMap={wallMetallic}
          normalMap={wallNormal}
          roughnessMap={wallRoughness}
        />
      </mesh>

      {/* Left Wall */}
      <mesh position={[-5, 2.5, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10, 5]} />
        <meshStandardMaterial
          map={wallTexture}
          aoMap={wallAmbientOcclusion}
          displacementMap={wallDisplacement}
          displacementScale={0.1}
          metalnessMap={wallMetallic}
          normalMap={wallNormal}
          roughnessMap={wallRoughness}
        />
      </mesh>

      {/* Right Wall */}
      <mesh position={[5, 2.5, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10, 5]} />
        <meshStandardMaterial
          map={wallTexture}
          aoMap={wallAmbientOcclusion}
          displacementMap={wallDisplacement}
          displacementScale={0.1}
          metalnessMap={wallMetallic}
          normalMap={wallNormal}
          roughnessMap={wallRoughness}
        />
      </mesh>
    </>
  );
};

export default Room;