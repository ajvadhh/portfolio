import React, { useRef, useState, memo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

function RotatingCube() {
  const meshRef = useRef();
  const wireframeRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.1);
    if (meshRef.current) {
      meshRef.current.rotation.x += safeDelta * (hovered ? 0.8 : 0.4);
      meshRef.current.rotation.y += safeDelta * (hovered ? 0.9 : 0.5);
    }
    if (wireframeRef.current) {
      wireframeRef.current.rotation.x -= safeDelta * 0.3;
      wireframeRef.current.rotation.y -= safeDelta * 0.4;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.5} floatIntensity={1.2}>
      <group
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* Inner Solid Metallic Cube */}
        <mesh ref={meshRef} scale={hovered ? 1.85 : 1.7}>
          <boxGeometry args={[1.5, 1.5, 1.5]} />
          <meshStandardMaterial
            color={hovered ? '#818cf8' : '#3b82f6'}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        {/* Outer Glowing Wireframe Cube */}
        <mesh ref={wireframeRef} scale={hovered ? 2.3 : 2.1}>
          <boxGeometry args={[1.5, 1.5, 1.5]} />
          <meshBasicMaterial
            color="#c084fc"
            wireframe={true}
            transparent={true}
            opacity={hovered ? 0.8 : 0.4}
          />
        </mesh>
      </group>
    </Float>
  );
}

const Hero3DCube = memo(function Hero3DCube() {
  return (
    <div className="w-full h-[320px] sm:h-[400px] lg:h-[450px] relative pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        style={{ background: 'transparent' }}
        dpr={[1, 2]}
        gl={{ powerPreference: 'high-performance', antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 10]} intensity={1.5} color="#60a5fa" />
        <pointLight position={[-10, -10, -10]} intensity={1.2} color="#a855f7" />
        <RotatingCube />
      </Canvas>
    </div>
  );
});

export default Hero3DCube;

