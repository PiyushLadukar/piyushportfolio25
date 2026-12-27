import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const SPOKES = 18;
const RINGS = 11;
const R = 2.6;

type Pluck = { x: number; y: number; t: number };

/** Builds the rest positions of an orb web: spokes plus a capture spiral, as line segments. */
function buildWeb() {
  const nodes: { x: number; y: number; r: number }[][] = [];
  for (let i = 1; i <= RINGS; i++) {
    const t = i / RINGS;
    const radius = R * (0.06 + 0.94 * Math.pow(t, 1.2));
    const row = [];
    for (let s = 0; s < SPOKES; s++) {
      const a = (s / SPOKES) * Math.PI * 2 + Math.sin(s * 12.9898 + i) * 0.03;
      const rr = radius * (1 + Math.sin(s * 78.233 + i * 3.1) * 0.03);
      row.push({ x: Math.cos(a) * rr, y: Math.sin(a) * rr, r: rr });
    }
    nodes.push(row);
  }

  const seg: number[] = [];
  const push = (a: { x: number; y: number }, b: { x: number; y: number }) => seg.push(a.x, a.y, 0, b.x, b.y, 0);
  // spokes from the hub outward
  for (let s = 0; s < SPOKES; s++) {
    let prev = { x: 0, y: 0 };
    for (let i = 0; i < RINGS; i++) {
      push(prev, nodes[i][s]);
      prev = nodes[i][s];
    }
  }
  // capture spiral, each span sagging slightly toward the hub
  const spiral: number[] = [];
  for (let i = 0; i < RINGS; i++) {
    for (let s = 0; s < SPOKES; s++) {
      const a = nodes[i][s];
      const b = nodes[i][(s + 1) % SPOKES];
      const steps = 4;
      for (let k = 0; k < steps; k++) {
        const t0 = k / steps;
        const t1 = (k + 1) / steps;
        const p = (t: number) => {
          const x = a.x + (b.x - a.x) * t;
          const y = a.y + (b.y - a.y) * t;
          const sag = Math.sin(Math.PI * t) * 0.04;
          return { x: x * (1 - sag), y: y * (1 - sag) };
        };
        const p0 = p(t0);
        const p1 = p(t1);
        spiral.push(p0.x, p0.y, 0, p1.x, p1.y, 0);
      }
    }
  }
  return { spokes: new Float32Array(seg), spiral: new Float32Array(spiral) };
}

/** z offset of the web surface: a gentle cone plus travelling ripples from each pluck. */
function surfaceZ(x: number, y: number, time: number, plucks: Pluck[]) {
  const r = Math.hypot(x, y);
  let z = (1 - r / R) * 0.35; // hub pulled slightly toward the viewer
  for (const p of plucks) {
    const age = time - p.t;
    if (age < 0 || age > 3) continue;
    const d = Math.hypot(x - p.x, y - p.y);
    const front = age * 2.4;
    const envelope = Math.exp(-Math.pow(d - front, 2) * 3) * Math.exp(-age * 1.1);
    z += Math.sin((d - front) * 7) * 0.35 * envelope;
  }
  return z;
}

function Web({ plucks }: { plucks: React.MutableRefObject<Pluck[]> }) {
  const group = useRef<THREE.Group>(null);
  const { spokes, spiral } = useMemo(buildWeb, []);
  const spokeGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(spokes.slice(), 3));
    return g;
  }, [spokes]);
  const spiralGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(spiral.slice(), 3));
    return g;
  }, [spiral]);
  const dew = useMemo(() => {
    const pts: number[] = [];
    for (let i = 0; i < spiral.length; i += 6 * 9) pts.push(spiral[i], spiral[i + 1], 0);
    return new Float32Array(pts);
  }, [spiral]);
  const dewGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(dew.slice(), 3));
    return g;
  }, [dew]);
  const { pointer } = useThree();
  const nextAuto = useRef(1.2);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    // pluck itself now and then so the web always feels alive
    if (t > nextAuto.current) {
      const a = Math.random() * Math.PI * 2;
      const rr = R * (0.3 + Math.random() * 0.5);
      plucks.current.push({ x: Math.cos(a) * rr, y: Math.sin(a) * rr, t });
      nextAuto.current = t + 3.5 + Math.random() * 2;
    }
    plucks.current = plucks.current.filter((p) => t - p.t < 3);

    for (const [geo, rest] of [
      [spokeGeo, spokes],
      [spiralGeo, spiral],
      [dewGeo, dew],
    ] as const) {
      const pos = geo.attributes.position as THREE.BufferAttribute;
      const arr = pos.array as Float32Array;
      for (let i = 0; i < arr.length; i += 3) arr[i + 2] = surfaceZ(rest[i], rest[i + 1], t, plucks.current);
      pos.needsUpdate = true;
    }

    if (group.current) {
      // tilt toward the pointer, plus a slow drift
      const tx = -pointer.y * 0.45 + Math.sin(t * 0.3) * 0.05;
      const ty = pointer.x * 0.55 + Math.cos(t * 0.25) * 0.05;
      group.current.rotation.x += (tx - group.current.rotation.x) * 0.06;
      group.current.rotation.y += (ty - group.current.rotation.y) * 0.06;
      group.current.rotation.z = t * 0.03;
    }
  });

  return (
    <group ref={group}>
      <lineSegments geometry={spokeGeo}>
        <lineBasicMaterial color="#2a1a1a" transparent opacity={0.45} />
      </lineSegments>
      <lineSegments geometry={spiralGeo}>
        <lineBasicMaterial color="#c8222f" transparent opacity={0.42} />
      </lineSegments>
      <points geometry={dewGeo}>
        <pointsMaterial color="#c8222f" size={0.06} sizeAttenuation transparent opacity={0.9} />
      </points>
    </group>
  );
}

function PluckOnClick({ plucks }: { plucks: React.MutableRefObject<Pluck[]> }) {
  const { camera, gl, clock } = useThree();
  // map a click onto the z=0 plane in web space (close enough under the gentle tilt)
  useEffect(() => {
    const el = gl.domElement;
    const ray = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const hit = new THREE.Vector3();
    const onDown = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const ndc = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      if (ray.ray.intersectPlane(plane, hit)) plucks.current.push({ x: hit.x, y: hit.y, t: clock.getElapsedTime() });
    };
    el.addEventListener("pointerdown", onDown);
    return () => el.removeEventListener("pointerdown", onDown);
  }, [gl, camera, clock, plucks]);
  return null;
}

export default function Web3D({ className = "" }: { className?: string }) {
  const plucks = useRef<Pluck[]>([]);
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={wrap} className={className}>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6.2], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        frameloop={visible ? "always" : "never"}
        style={{ cursor: "pointer" }}
      >
        <Web plucks={plucks} />
        <PluckOnClick plucks={plucks} />
      </Canvas>
    </div>
  );
}
