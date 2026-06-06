import { useRef, useMemo, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export function ParticleSphere({ scrollProgress = 0, isHovered = false }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const numParticles = 2000;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Generate initial particle positions on a sphere
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < numParticles; i++) {
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos((Math.random() * 2) - 1);
      const r = 2; // base radius
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      temp.push({ x, y, z, originalX: x, originalY: y, originalZ: z });
    }
    return temp;
  }, [numParticles]);

  const { clock } = useThree();

  useFrame((state) => {
    if (!mesh.current) return;
    
    const time = clock.getElapsedTime();
    const scrollEffect = scrollProgress * 5; // Expand with scroll

    particles.forEach((particle, i) => {
      // Add noise and movement
      const noiseX = Math.sin(time * 0.5 + particle.originalY) * 0.2;
      const noiseY = Math.cos(time * 0.5 + particle.originalX) * 0.2;
      const noiseZ = Math.sin(time * 0.5 + particle.originalZ) * 0.2;

      const expansionFactor = 1 + scrollEffect + (isHovered ? 0.2 : 0);

      dummy.position.set(
        particle.originalX * expansionFactor + noiseX,
        particle.originalY * expansionFactor + noiseY,
        particle.originalZ * expansionFactor + noiseZ
      );
      
      // Rotate particle to face origin or spin randomly
      dummy.rotation.x = time * 0.5 + i;
      dummy.rotation.y = time * 0.5 + i;
      
      // Scale based on distance from center
      const dist = dummy.position.length();
      const scale = Math.max(0.01, 0.1 - (dist * 0.01));
      dummy.scale.set(scale, scale, scale);

      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });

    mesh.current.instanceMatrix.needsUpdate = true;
    
    // Rotate the entire sphere
    mesh.current.rotation.y = time * 0.2;
    mesh.current.rotation.x = time * 0.1;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, numParticles]}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshPhysicalMaterial 
        ref={materialRef}
        color="#7C3AED"
        emissive="#A855F7"
        emissiveIntensity={1.5}
        transparent
        opacity={0.8}
        roughness={0.2}
        metalness={0.8}
      />
    </instancedMesh>
  );
}
