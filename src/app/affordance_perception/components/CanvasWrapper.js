"use client";
import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

const LightHelpers = ({ showHelpers, pointLightRefs }) => {
  const { scene } = useThree();

  useEffect(() => {
    if (showHelpers) {
      pointLightRefs.current.forEach((light) => {
        if (light) {
          const pointLightHelper = new THREE.PointLightHelper(light, 1);
          scene.add(pointLightHelper);
        }
      });

      const gridHelper = new THREE.GridHelper(10, 10);
      scene.add(gridHelper);

      return () => {
        pointLightRefs.current.forEach((light) => {
          if (light) {
            scene.remove(scene.getObjectByName(`PointLightHelper_${light.uuid}`));
          }
        });

        scene.remove(gridHelper);
      };
    }
  }, [scene, showHelpers, pointLightRefs]);

  return null;
};

const CanvasWrapper = ({ children }) => {
  const [ambientIntensity, setAmbientIntensity] = useState(0.3);
  const [pointIntensity, setPointIntensity] = useState(0.8);
  const [directionalIntensity, setDirectionalIntensity] = useState(1);
  const [showHelpers, setShowHelpers] = useState(true);

  const pointLightRefs = useRef([]);

  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <Canvas
        camera={{ position: [0, 5, 10], fov: 50 }}
        shadows
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={ambientIntensity} />

        {[...Array(3)].map((_, index) => (
          <pointLight
            key={index}
            ref={(el) => (pointLightRefs.current[index] = el)}
            position={[index * 5 - 5, 5, 0]}
            intensity={pointIntensity}
            color="#ffffff"
            castShadow
          />
        ))}

        <LightHelpers showHelpers={showHelpers} pointLightRefs={pointLightRefs} />

        <ContactShadows
          position={[0, -1.5, 0]}
          opacity={0.5}
          scale={10}
          blur={1.5}
          far={10}
        />
        <OrbitControls />
        {children}
      </Canvas>

      {/* Light Controls */}
      <div style={{ position: 'absolute', top: '10px', left: '10px', zIndex: 100, background: 'rgba(0,0,0,0.5)', padding: '10px', borderRadius: '5px', color: 'white' }}>
        <div>
          <label>Ambient Light Intensity: </label>
          <input
            type="range"
            min="0"
            max="2"
            step="0.1"
            value={ambientIntensity}
            onChange={(e) => setAmbientIntensity(parseFloat(e.target.value))}
          />
        </div>
        <div>
          <label>Point Light Intensity: </label>
          <input
            type="range"
            min="0"
            max="5"
            step="0.1"
            value={pointIntensity}
            onChange={(e) => setPointIntensity(parseFloat(e.target.value))}
          />
        </div>
       
        <div>
          <label>Show Helpers: </label>
          <input
            type="checkbox"
            checked={showHelpers}
            onChange={(e) => setShowHelpers(e.target.checked)}
          />
        </div>
      </div>
    </div>
  );
};

export default CanvasWrapper;