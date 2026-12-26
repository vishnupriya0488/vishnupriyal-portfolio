import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";

const ROSE = "#ff5c9d";
const AMBER = "#ffb24a";
const AQUA = "#4fe3d8";
const LIME = "#a6ee6a";

function Glossy({ color }: { color: string }) {
  return (
    <meshStandardMaterial
      color={color}
      emissive={color}
      emissiveIntensity={0.35}
      roughness={0.25}
      metalness={0.35}
    />
  );
}

/** A floating, slowly turning holder for one icon. */
function Orbiter({
  position,
  phase,
  children,
}: {
  position: [number, number, number];
  phase: number;
  children: ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const group = ref.current;
    if (!group) return;
    const t = clock.elapsedTime + phase;
    group.position.y = position[1] + Math.sin(t * 1.1) * 0.18;
    group.rotation.y = Math.sin(t * 0.6) * 0.7;
    group.rotation.x = 0.25 + Math.cos(t * 0.5) * 0.15;
  });
  return (
    <group ref={ref} position={position}>
      {children}
    </group>
  );
}

function BarsIcon() {
  return (
    <group>
      {(
        [
          [-0.36, 0.5, AQUA],
          [0, 0.82, AMBER],
          [0.36, 1.15, ROSE],
        ] as const
      ).map(([x, h, color]) => (
        <mesh key={x} position={[x, h / 2 - 0.55, 0]}>
          <boxGeometry args={[0.26, h, 0.26]} />
          <Glossy color={color} />
        </mesh>
      ))}
    </group>
  );
}

function DatabaseIcon() {
  return (
    <group>
      {[-0.34, 0, 0.34].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <cylinderGeometry args={[0.45, 0.45, 0.24, 32]} />
          <Glossy color={AQUA} />
        </mesh>
      ))}
    </group>
  );
}

function PieIcon() {
  return (
    <group rotation={[Math.PI / 2.4, 0, 0]}>
      <mesh>
        <cylinderGeometry args={[0.55, 0.55, 0.22, 48, 1, false, 0, Math.PI * 1.45]} />
        <Glossy color={ROSE} />
      </mesh>
      <mesh position={[-0.11, 0.06, 0.02]}>
        <cylinderGeometry args={[0.55, 0.55, 0.22, 32, 1, false, Math.PI * 1.45, Math.PI * 0.55]} />
        <Glossy color={AMBER} />
      </mesh>
    </group>
  );
}

function TrendIcon() {
  const { curve, points } = useMemo(() => {
    const pts = [
      new THREE.Vector3(-0.6, -0.35, 0),
      new THREE.Vector3(-0.2, 0.05, 0.1),
      new THREE.Vector3(0.15, -0.12, -0.1),
      new THREE.Vector3(0.62, 0.45, 0),
    ];
    return { curve: new THREE.CatmullRomCurve3(pts), points: pts };
  }, []);
  return (
    <group>
      <mesh>
        <tubeGeometry args={[curve, 48, 0.055, 10, false]} />
        <Glossy color={LIME} />
      </mesh>
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.12, 20, 20]} />
          <Glossy color={i === 3 ? AMBER : LIME} />
        </mesh>
      ))}
    </group>
  );
}

function SearchIcon() {
  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <mesh position={[0, 0.18, 0]}>
        <torusGeometry args={[0.36, 0.09, 16, 48]} />
        <Glossy color={AMBER} />
      </mesh>
      <mesh position={[0, -0.42, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.48, 16]} />
        <Glossy color={ROSE} />
      </mesh>
    </group>
  );
}

function TableIcon() {
  return (
    <group>
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={i} position={[((i % 3) - 1) * 0.36, (1 - Math.floor(i / 3)) * 0.3, 0]}>
          <boxGeometry args={[0.3, 0.24, 0.16]} />
          <Glossy color={i < 3 ? ROSE : AQUA} />
        </mesh>
      ))}
    </group>
  );
}

/** Wireframe globe of data points at the centre. */
function Core() {
  const shell = useRef<THREE.Mesh>(null);
  const cloud = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 420;
    const data = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.399963;
      const radius = 1.32;
      data.set([Math.cos(a) * r * radius, y * radius, Math.sin(a) * r * radius], i * 3);
    }
    return data;
  }, []);
  useFrame((_, delta) => {
    if (shell.current) {
      shell.current.rotation.y += delta * 0.22;
      shell.current.rotation.x += delta * 0.08;
    }
    if (cloud.current) cloud.current.rotation.y -= delta * 0.14;
  });
  return (
    <group>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.02, 1]} />
        <meshBasicMaterial color={ROSE} wireframe transparent opacity={0.55} />
      </mesh>
      <points ref={cloud}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color={AQUA} size={0.035} transparent opacity={0.85} />
      </points>
      <mesh>
        <sphereGeometry args={[0.48, 32, 32]} />
        <Glossy color={AMBER} />
      </mesh>
    </group>
  );
}

function Rig({ still }: { still: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();
  const scale = Math.min(viewport.width / 6.4, viewport.height / 5.6, 1.15);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame(({ clock }) => {
    const group = ref.current;
    if (!group || still) return;
    // Entrance: the constellation unfolds, then follows the pointer.
    const grow = Math.min(clock.elapsedTime / 1.4, 1);
    group.scale.setScalar(scale * (1 - Math.pow(1 - grow, 3)));
    group.rotation.y += (pointer.current.x * 0.45 - group.rotation.y) * 0.05;
    group.rotation.x += (pointer.current.y * 0.25 - group.rotation.x) * 0.05;
  });

  return (
    <group ref={ref} scale={still ? scale : 0.001}>
      <Core />
      <Orbiter position={[-2.25, 1.35, 0.2]} phase={0}>
        <BarsIcon />
      </Orbiter>
      <Orbiter position={[2.2, 1.55, -0.3]} phase={1.6}>
        <DatabaseIcon />
      </Orbiter>
      <Orbiter position={[2.45, -0.7, 0.4]} phase={3.1}>
        <PieIcon />
      </Orbiter>
      <Orbiter position={[-2.4, -1.05, 0.1]} phase={4.4}>
        <TrendIcon />
      </Orbiter>
      <Orbiter position={[0.35, -2.1, 0.5]} phase={2.3}>
        <SearchIcon />
      </Orbiter>
      <Orbiter position={[-0.3, 2.15, -0.4]} phase={5.2}>
        <TableIcon />
      </Orbiter>
    </group>
  );
}

export default function HeroScene({ still }: { still: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 42 }}
      dpr={[1, 1.75]}
      frameloop={still ? "demand" : "always"}
      gl={{ alpha: true, antialias: true }}
      style={{ touchAction: "pan-y", pointerEvents: "none" }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 5, 6]} intensity={1.6} />
      <pointLight position={[-5, -2, 3]} intensity={30} color={ROSE} />
      <pointLight position={[5, 2, 2]} intensity={30} color={AQUA} />
      <Rig still={still} />
    </Canvas>
  );
}
