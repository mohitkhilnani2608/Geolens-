import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars, useTexture } from '@react-three/drei';
import * as THREE from 'three';

export default function Earth({ zoomProgress }) {
  const earthRef = useRef();
  const cloudsRef = useRef();

  // Load high-res textures for the Earth
  const [colorMap, bumpMap, specularMap, cloudsMap] = useTexture([
    '/earth-blue-marble.jpg',
    '/earth-topology.png',
    '/earth-water.png',
    '/earth-clouds.png'
  ]);

  useFrame(({ clock }) => {
    const elapsedTime = clock.getElapsedTime();
    if (earthRef.current) {
      earthRef.current.rotation.y = elapsedTime / 15;
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = elapsedTime / 12;
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 3, 5]} intensity={2.0} />
      <directionalLight position={[-5, -3, -5]} intensity={0.5} color="#1e3a8a" />
      
      {/* Stars Background */}
      <Stars radius={100} depth={50} count={8000} factor={4} saturation={0} fade speed={1} />

      {/* Earth Sphere */}
      <mesh ref={earthRef} position={[0, 0, 0]}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial 
          map={colorMap}
          bumpMap={bumpMap}
          bumpScale={0.015}
          roughnessMap={specularMap}
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      {/* Clouds Sphere */}
      <mesh ref={cloudsRef} position={[0, 0, 0]}>
        <sphereGeometry args={[2.02, 64, 64]} />
        <meshStandardMaterial 
          map={cloudsMap}
          transparent={true} 
          opacity={0.4} 
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </>
  );
}
