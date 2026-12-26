import { Canvas, useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";

import type { Viz } from "@/lib/portfolio";

const ROSE = "#ff5c9d";
const AMBER = "#ffb24a";
const AQUA = "#4fe3d8";
const LIME = "#a6ee6a";

/** Stable pseudo-random numbers so a scene looks the same every visit. */
const noise = (i: number) => {
  const x = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};

function Spinner({ active, tilt, children }: { active: boolean; tilt: number; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    const group = ref.current;
    if (!group) return;
    group.rotation.y += delta * (active ? 1.3 : 0.28);
    const scale = THREE.MathUtils.damp(group.scale.x, active ? 1.18 : 1, 6, delta);
    group.scale.setScalar(scale);
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, active ? tilt + 0.18 : tilt, 5, delta);
  });
  return (
    <group ref={ref} rotation={[tilt, 0.5, 0]}>
      {children}
    </group>
  );
}

function Bars() {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  useFrame(({ clock }) => {
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const h = 0.35 + noise(i) * 1.2 + Math.sin(clock.elapsedTime * 1.4 + i) * 0.22;
      mesh.scale.y = h;
      mesh.position.y = h / 2 - 0.8;
    });
  });
  return (
    <group>
      {Array.from({ length: 16 }, (_, i) => (
        <mesh
          key={i}
          ref={(m) => {
            refs.current[i] = m;
          }}
          position={[((i % 4) - 1.5) * 0.52, 0, (Math.floor(i / 4) - 1.5) * 0.52]}
        >
          <boxGeometry args={[0.32, 1, 0.32]} />
          <meshStandardMaterial
            color={[ROSE, AMBER, AQUA, LIME][i % 4] ?? ROSE}
            roughness={0.3}
            metalness={0.3}
          />
        </mesh>
      ))}
    </group>
  );
}

function Scatter() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const count = 150;
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const rare = i % 11 === 0;
      const centre = rare ? [0.95, 0.65, 0.2] : [-0.3, -0.2, 0];
      const spread = rare ? 0.45 : 1.5;
      dummy.position.set(
        (centre[0] ?? 0) + (noise(i) - 0.5) * spread,
        (centre[1] ?? 0) + (noise(i + 300) - 0.5) * spread,
        (centre[2] ?? 0) + (noise(i + 600) - 0.5) * spread,
      );
      dummy.scale.setScalar(rare ? 1.6 : 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, color.set(rare ? ROSE : AQUA));
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.055, 12, 12]} />
      <meshBasicMaterial />
    </instancedMesh>
  );
}

function Donut() {
  const parts = [
    { from: 0, share: 0.52, color: AQUA, lift: 0 },
    { from: 0.52, share: 0.28, color: AMBER, lift: 0 },
    { from: 0.8, share: 0.2, color: ROSE, lift: 0.18 },
  ];
  return (
    <group>
      {parts.map((part) => {
        const mid = (part.from + part.share / 2) * Math.PI * 2;
        return (
          <mesh
            key={part.color}
            position={[Math.cos(mid) * part.lift, Math.sin(mid) * part.lift, 0]}
            rotation={[0, 0, part.from * Math.PI * 2]}
          >
            <torusGeometry args={[0.95, 0.3, 20, 60, part.share * Math.PI * 2 - 0.08]} />
            <meshStandardMaterial color={part.color} roughness={0.25} metalness={0.35} />
          </mesh>
        );
      })}
    </group>
  );
}

function Network() {
  const pulses = useRef<(THREE.Mesh | null)[]>([]);
  const { nodes, edges, lines } = useMemo(() => {
    const pts = Array.from(
      { length: 11 },
      (_, i) =>
        new THREE.Vector3(
          (noise(i) - 0.5) * 2.6,
          (noise(i + 40) - 0.5) * 1.8,
          (noise(i + 80) - 0.5) * 1.8,
        ),
    );
    const links: [THREE.Vector3, THREE.Vector3][] = [];
    pts.forEach((a, i) => {
      [pts[(i + 1) % pts.length], pts[(i + 4) % pts.length]].forEach((b) => {
        if (b) links.push([a, b]);
      });
    });
    return {
      nodes: pts,
      edges: links,
      lines: new Float32Array(links.flatMap(([a, b]) => [a.x, a.y, a.z, b.x, b.y, b.z])),
    };
  }, []);
  useFrame(({ clock }) => {
    pulses.current.forEach((mesh, i) => {
      const edge = edges[(i * 3) % edges.length];
      if (mesh && edge) mesh.position.lerpVectors(edge[0], edge[1], (clock.elapsedTime * 0.45 + i * 0.17) % 1);
    });
  });
  return (
    <group>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={AQUA} transparent opacity={0.4} />
      </lineSegments>
      {nodes.map((p, i) => (
        <mesh key={i} position={p}>
          <boxGeometry args={[0.17, 0.17, 0.17]} />
          <meshStandardMaterial color={i % 3 === 0 ? ROSE : AMBER} roughness={0.3} />
        </mesh>
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <mesh
          key={i}
          ref={(m) => {
            pulses.current[i] = m;
          }}
        >
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshBasicMaterial color={LIME} />
        </mesh>
      ))}
    </group>
  );
}

const scenes: Record<Viz, { Shape: () => ReactNode; tilt: number }> = {
  bars: { Shape: Bars, tilt: 0.45 },
  scatter: { Shape: Scatter, tilt: 0.2 },
  donut: { Shape: Donut, tilt: -0.5 },
  network: { Shape: Network, tilt: 0.25 },
};

export default function ProjectScene({
  viz,
  active,
  still,
}: {
  viz: Viz;
  active: boolean;
  still: boolean;
}) {
  const { Shape, tilt } = scenes[viz];
  return (
    <Canvas
      camera={{ position: [0, 0, 4.6], fov: 42 }}
      dpr={[1, 1.5]}
      frameloop={still ? "demand" : "always"}
      gl={{ alpha: true, antialias: true }}
      style={{ touchAction: "pan-y", pointerEvents: "none" }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 4, 5]} intensity={2} />
      <pointLight position={[-3, -2, 2]} intensity={14} color={ROSE} />
      <Spinner active={active && !still} tilt={tilt}>
        <Shape />
      </Spinner>
    </Canvas>
  );
}
