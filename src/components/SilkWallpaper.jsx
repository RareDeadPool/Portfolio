"use client";
import { useCallback, useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// y: height, z: depth, width, tilt: diagonal slope, speed, seed, two colours
const RIBBONS = [
  { y: -0.4, z: -2.5, width: 2.6, tilt: 0.16, speed: 0.10, seed: 4.1, a: "#06343a", b: "#0b5c4a", strength: 0.55 },
  { y: -1.7, z: -1.2, width: 1.9, tilt: 0.22, speed: 0.14, seed: 1.3, a: "#0a6b70", b: "#12804c", strength: 0.7 },
  { y: -2.4, z: 0.0, width: 1.5, tilt: 0.13, speed: 0.17, seed: 2.7, a: "#0e8a5c", b: "#0a5f7a", strength: 0.75 },
  { y: -2.9, z: 0.8, width: 1.3, tilt: -0.07, speed: 0.12, seed: 5.6, a: "#08505e", b: "#1a9a62", strength: 0.6 },
  { y: 1.9, z: -3.0, width: 1.6, tilt: -0.12, speed: 0.08, seed: 0.4, a: "#052a33", b: "#0a4a3a", strength: 0.45 },
];

const vertexShader = /* glsl */ `
uniform float uTime, uHover, uSeed, uY, uZ, uWidth, uTilt, uSpeed;
uniform vec2 uPointer;
uniform vec3 uWave;
varying vec2 vUv;
varying vec3 vNormalW, vView;

vec3 surface(vec2 uv) {
  float u = uv.x * 2.0 - 1.0, v = uv.y * 2.0 - 1.0;
  float t = uTime * uSpeed, s = uSeed;
  float x = u * 12.0;
  float spine = uY + x * uTilt + sin(x * 0.38 + s + t * 2.0) * 0.8 + sin(x * 0.71 - s * 2.0 - t * 1.3) * 0.3;
  float twist = sin(x * 0.3 + s * 3.0 + t) * 1.5 + x * 0.08;
  float breath = 1.0 + 0.14 * sin(uTime * 0.5 + s + x * 0.25);
  float w = v * uWidth * breath;
  vec3 p = vec3(x, spine + w * cos(twist), uZ + w * sin(twist) * 0.8);
  p.z += 0.18 * sin(v * 3.0 + x * 0.9 + t * 3.0); // soft inner folds

  vec2 d = p.xy - uPointer;
  p.z += 0.45 * exp(-dot(d, d) * 0.7) * uHover;
  float r = length(p.xy - uWave.xy) - uWave.z * 3.5;
  p.z += 0.35 * sin(r * 4.0) * exp(-r * r * 1.6) * exp(-uWave.z);
  return p;
}

void main() {
  vUv = uv;
  vec3 p = surface(uv);
  vec3 tu = surface(uv + vec2(0.002, 0.0)) - p;
  vec3 tv = surface(uv + vec2(0.0, 0.01)) - p;
  vNormalW = normalize(cross(tu, tv));
  vView = normalize(cameraPosition - p);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;

const fragmentShader = /* glsl */ `
uniform vec3 uColorA, uColorB;
uniform float uStrength;
varying vec2 vUv;
varying vec3 vNormalW, vView;

void main() {
  vec3 n = normalize(vNormalW);
  float diffuse = abs(dot(n, normalize(vec3(-0.4, 0.7, 0.6))));
  float sheen = pow(1.0 - abs(dot(n, vView)), 2.0);
  vec3 col = mix(uColorA, uColorB, smoothstep(0.2, 0.8, vUv.x));
  col *= 0.25 + 0.75 * diffuse + 1.1 * sheen;

  // Edges and ends dissolve completely, so there are no outlines.
  float v = vUv.y * 2.0 - 1.0;
  float alpha = pow(1.0 - v * v, 2.0) * smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  gl_FragColor = vec4(col + grain * 0.012, alpha * uStrength);
}`;

function Silk({ reduced }) {
  const { gl, camera } = useThree();
  const shared = useMemo(() => ({
    uTime: { value: 8 }, uHover: { value: 0 },
    uPointer: { value: new THREE.Vector2() },
    uWave: { value: new THREE.Vector3(0, 0, 100) },
  }), []);
  const input = useRef({ x: 0, y: 0, last: -1e9 });

  const materials = useMemo(() => RIBBONS.map((r) => new THREE.ShaderMaterial({
    vertexShader, fragmentShader,
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      ...shared,
      uSeed: { value: r.seed }, uY: { value: r.y }, uZ: { value: r.z },
      uWidth: { value: r.width }, uTilt: { value: r.tilt }, uSpeed: { value: r.speed },
      uStrength: { value: r.strength },
      uColorA: { value: new THREE.Color().setStyle(r.a, THREE.LinearSRGBColorSpace) },
      uColorB: { value: new THREE.Color().setStyle(r.b, THREE.LinearSRGBColorSpace) },
    },
  })), [shared]);

  useEffect(() => () => materials.forEach((m) => m.dispose()), [materials]);

  useEffect(() => {
    if (reduced) return;
    const toWorld = (e) => {
      const h = 20 * Math.tan(THREE.MathUtils.degToRad(17.5));
      const w = (h * window.innerWidth) / window.innerHeight;
      return [(e.clientX / window.innerWidth - 0.5) * w, (0.5 - e.clientY / window.innerHeight) * h];
    };
    const move = (e) => {
      input.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: 1 - (e.clientY / window.innerHeight) * 2,
        last: performance.now(),
      };
      shared.uPointer.value.set(...toWorld(e));
    };
    const down = (e) => {
      if (e.target === gl.domElement) shared.uWave.value.set(...toWorld(e), 0);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
    };
  }, [reduced, gl, shared]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const { damp } = THREE.MathUtils;
    const active = !reduced && performance.now() - input.current.last < 2500;
    if (!reduced) {
      shared.uTime.value += dt;
      shared.uWave.value.z += dt;
    }
    shared.uHover.value = damp(shared.uHover.value, active ? 1 : 0, 2.5, dt);
    camera.position.x = damp(camera.position.x, active ? input.current.x * 0.35 : 0, 2, dt);
    camera.position.y = damp(camera.position.y, active ? input.current.y * 0.2 : 0, 2, dt);
    camera.lookAt(0, 0, 0);
  });

  return materials.map((material, i) => (
    <mesh key={i} material={material} frustumCulled={false}>
      <planeGeometry args={[1, 1, 220, 48]} />
    </mesh>
  ));
}

function useMedia(query) {
  const subscribe = useCallback((onChange) => {
    const m = window.matchMedia(query);
    m.addEventListener("change", onChange);
    return () => m.removeEventListener("change", onChange);
  }, [query]);
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
}

function subscribeVisibility(onChange) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

export default function SilkWallpaper() {
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const hidden = useSyncExternalStore(
    subscribeVisibility,
    () => document.hidden,
    () => false
  );

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0,
      background: "radial-gradient(ellipse at 55% 45%, #04222a 0%, #020b10 50%, #020206 100%)" }}>
      <Canvas flat dpr={[1, 1.5]} frameloop={hidden ? "never" : "always"}
        camera={{ fov: 35, position: [0, 0, 10] }}>
        <Silk reduced={reduced} />
      </Canvas>
    </div>
  );
}
