import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

// A stylized 3D hostel built from simple shapes: no model files needed.
const NAVY = '#0B2A5B';
const NAVY_L = '#1D4C9E';
const WALL = '#F7FAFF';
const GLASS = '#9CC4FF';
const GREEN = '#2E8B57';
const SKY = '#DCE8FA';

function Box({ args, position, color, emissive, emissiveIntensity = 0, rough = 0.55, cast = true }) {
  return (
    <mesh position={position} castShadow={cast} receiveShadow>
      <boxGeometry args={args} />
      <meshStandardMaterial color={color} roughness={rough} metalness={0.05} emissive={emissive || '#000'} emissiveIntensity={emissiveIntensity} />
    </mesh>
  );
}

function Building() {
  const windows = [];
  const cols = [-1.05, -0.35, 0.35, 1.05];
  [1.05, 1.85].forEach((y, r) => {
    cols.forEach((x, c) => {
      windows.push(<Box key={`w${r}${c}`} args={[0.36, 0.46, 0.06]} position={[x, y + 0.15, 0.97]} color={GLASS} emissive="#BBD6FF" emissiveIntensity={0.35} cast={false} />);
    });
  });
  const wingWindows = [-0.35, 0.35].map((x) => (
    <Box key={`ww${x}`} args={[0.3, 0.4, 0.06]} position={[-2.2 + x, 1.1, 0.78]} color={GLASS} emissive="#BBD6FF" emissiveIntensity={0.3} cast={false} />
  ));
  return (
    <group position={[0, 0.15, 0]}>
      <Box args={[3.1, 2.7, 1.9]} position={[0, 1.35, 0]} color={WALL} />
      <Box args={[3.4, 0.2, 2.2]} position={[0, 2.8, 0]} color={NAVY} />
      <Box args={[1.5, 0.34, 0.1]} position={[0, 2.36, 0.98]} color={NAVY} />
      <Box args={[1.3, 0.18, 0.04]} position={[0, 2.36, 1.04]} color="#FFFFFF" cast={false} />
      {windows}
      <Box args={[0.55, 0.95, 0.08]} position={[0, 0.5, 0.97]} color={NAVY_L} />
      <Box args={[1.1, 0.1, 0.5]} position={[0, 0.05, 1.2]} color="#D4DFF2" />
      <Box args={[1.4, 1.6, 1.5]} position={[-2.35, 0.8, 0.1]} color={WALL} />
      <Box args={[1.65, 0.16, 1.75]} position={[-2.35, 1.68, 0.1]} color={NAVY} />
      {wingWindows}
      <Box args={[0.9, 0.02, 1.7]} position={[0, 0.0, 2.1]} color="#C9D8F0" cast={false} />
      {/* tree */}
      <mesh position={[2.45, 0.35, 0.9]} castShadow><cylinderGeometry args={[0.07, 0.1, 0.7, 10]} /><meshStandardMaterial color="#7A5A3A" roughness={0.8} /></mesh>
      <mesh position={[2.45, 1.0, 0.9]} castShadow><icosahedronGeometry args={[0.55, 1]} /><meshStandardMaterial color={GREEN} roughness={0.7} flatShading /></mesh>
      <mesh position={[2.45, 1.5, 0.9]} castShadow><icosahedronGeometry args={[0.38, 1]} /><meshStandardMaterial color="#3FA06A" roughness={0.7} flatShading /></mesh>
    </group>
  );
}

function Floater({ position, speed = 1, amp = 0.12, spin = 0, children }) {
  const ref = useRef();
  const phase = useRef(Math.random() * Math.PI * 2);
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + phase.current;
    if (!ref.current) return;
    ref.current.position.y = position[1] + Math.sin(t) * amp;
    if (spin) ref.current.rotation.y += spin;
  });
  return <group ref={ref} position={position}>{children}</group>;
}

function Key() {
  return (
    <group rotation={[0.3, 0, 0.5]} scale={0.9}>
      <mesh castShadow><torusGeometry args={[0.28, 0.08, 14, 32]} /><meshStandardMaterial color={NAVY} roughness={0.35} metalness={0.4} /></mesh>
      <mesh position={[0.62, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.06, 0.06, 0.9, 12]} /><meshStandardMaterial color={NAVY} roughness={0.35} metalness={0.4} /></mesh>
      <Box args={[0.1, 0.2, 0.06]} position={[0.9, -0.12, 0]} color={NAVY} />
      <Box args={[0.1, 0.14, 0.06]} position={[0.74, -0.1, 0]} color={NAVY} />
    </group>
  );
}

function Pin() {
  return (
    <group>
      <mesh position={[0, 0.3, 0]} castShadow><sphereGeometry args={[0.3, 24, 24]} /><meshStandardMaterial color="#1D5FD1" roughness={0.3} /></mesh>
      <mesh position={[0, -0.12, 0]} rotation={[Math.PI, 0, 0]} castShadow><coneGeometry args={[0.24, 0.55, 24]} /><meshStandardMaterial color="#1D5FD1" roughness={0.3} /></mesh>
      <mesh position={[0, 0.3, 0.22]}><sphereGeometry args={[0.1, 16, 16]} /><meshStandardMaterial color="#fff" /></mesh>
    </group>
  );
}

function Bed() {
  return (
    <group scale={0.85}>
      <Box args={[1.0, 0.16, 0.6]} position={[0, 0, 0]} color="#FFFFFF" />
      <Box args={[1.0, 0.1, 0.62]} position={[0, -0.12, 0]} color={NAVY_L} />
      <Box args={[0.08, 0.42, 0.62]} position={[-0.52, 0.1, 0]} color={NAVY} />
      <Box args={[0.28, 0.1, 0.4]} position={[-0.3, 0.13, 0]} color={SKY} />
    </group>
  );
}

function Suitcase() {
  return (
    <group rotation={[0, -0.5, 0.08]}>
      <Box args={[0.62, 0.46, 0.22]} position={[0, 0, 0]} color="#1D5FD1" rough={0.4} />
      <Box args={[0.5, 0.04, 0.24]} position={[0, 0.0, 0]} color={NAVY} cast={false} />
      <mesh position={[0, 0.32, 0]}><torusGeometry args={[0.12, 0.025, 8, 20, Math.PI]} /><meshStandardMaterial color={NAVY} /></mesh>
    </group>
  );
}

function World() {
  const group = useRef();
  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const targetY = Math.sin(t * 0.25) * 0.28 + state.pointer.x * 0.55 - 0.25;
    const targetX = -state.pointer.y * 0.1;
    g.rotation.y += (targetY - g.rotation.y) * 0.05;
    g.rotation.x += (targetX - g.rotation.x) * 0.05;
  });
  return (
    <group ref={group} position={[0, -1.0, 0]}>
      <mesh position={[0, 0.07, 0]} receiveShadow><cylinderGeometry args={[3.9, 4.0, 0.15, 64]} /><meshStandardMaterial color="#E4EDFB" roughness={0.9} /></mesh>
      <mesh position={[0, 0.16, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[3.55, 3.62, 64]} /><meshBasicMaterial color={NAVY_L} transparent opacity={0.35} /></mesh>
      <Building />
      <Floater position={[-3.0, 3.1, 1.2]} speed={1.1} amp={0.14} spin={0.012}><Key /></Floater>
      <Floater position={[2.9, 3.5, 0.4]} speed={0.9} amp={0.16}><Pin /></Floater>
      <Floater position={[-1.5, 4.0, -0.8]} speed={1.0} amp={0.12}><Bed /></Floater>
      <Floater position={[3.0, 1.9, 1.9]} speed={1.2} amp={0.1}><Suitcase /></Floater>
      {[[-3.4, 1.6, -1.4, 0.16], [3.4, 2.6, -1.2, 0.12], [0.2, 4.6, 0.4, 0.1], [-0.2, 3.6, 2.4, 0.09]].map(([x, y, z, r], i) => (
        <Floater key={i} position={[x, y, z]} speed={0.8 + i * 0.15} amp={0.18}>
          <mesh><sphereGeometry args={[r, 16, 16]} /><meshStandardMaterial color={i % 2 ? '#7FA8EA' : '#BFD6F7'} roughness={0.3} /></mesh>
        </Floater>
      ))}
    </group>
  );
}

export default function Scene3D() {
  const wrap = useRef(null);
  const [visible, setVisible] = useState(true);

  // stop rendering while the hero is off-screen
  useEffect(() => {
    const el = wrap.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
      <Canvas
        shadows
        dpr={[1, 1.6]}
        frameloop={visible ? 'always' : 'never'}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        camera={{ position: [7.6, 5.2, 9.2], fov: 32, near: 0.1, far: 60 }}
        onCreated={({ camera }) => camera.lookAt(0, 1.0, 0)}
      >
        <hemisphereLight args={['#FFFFFF', '#B9CCEB', 0.95]} />
        <directionalLight
          position={[5, 9, 6]}
          intensity={1.5}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-6}
          shadow-camera-right={6}
          shadow-camera-top={6}
          shadow-camera-bottom={-6}
          shadow-bias={-0.0004}
        />
        <World />
      </Canvas>
    </div>
  );
}
