import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

export interface SceneAPI {
  setProgress(p: number): void;
  setEnergy(v: number): void;
  dispose(): void;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (x: number, a: number, b: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/* Camera keyframes — one per act of the story */
const KEYS = [
  { x: 0, y: 26, z: 300 }, // ACT I  — the horizon
  { x: 0, y: 34, z: -40 }, // ACT II — the mind
  { x: 0, y: 44, z: -380 }, // ACT III — the arsenal
  { x: 0, y: 52, z: -700 }, // ACT IV — the works
  { x: 0, y: 60, z: -1000 }, // ACT V — the base
  { x: 0, y: 68, z: -1320 }, // ACT VI — infinity
];

const STAR_VERT = /* glsl */ `
  attribute vec3 aColor;
  attribute float aSize;
  uniform float uTime;
  uniform float uDepth;
  uniform float uEnergy;
  varying vec3 vColor;
  varying float vTw;
  void main() {
    vColor = aColor;
    vec3 p = position;
    float a = uTime * 0.05 * (1.0 - uDepth * 0.3);
    float ca = cos(a), sa = sin(a);
    p.xy = mat2(ca, -sa, sa, ca) * p.xy;
    vTw = 0.72 + 0.28 * sin(uTime * (1.0 + uDepth) + position.x * 0.05 + position.y * 0.03);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float ps = aSize * (1.0 + uEnergy * 0.9) * vTw * (300.0 / max(1.0, -mv.z));
    gl_PointSize = clamp(ps, 0.5, 18.0);
    gl_Position = projectionMatrix * mv;
  }
`;
const STAR_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vTw;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = (1.0 - smoothstep(0.0, 0.5, d)) * vTw;
    gl_FragColor = vec4(vColor, a);
  }
`;

const NEBULA_VERT = /* glsl */ `
  varying vec2 vUv;
  varying float vElev;
  uniform float uTime;
  void main() {
    vUv = uv;
    vec3 p = position;
    float e = sin(p.x * 0.01 + uTime) * cos(p.y * 0.012 + uTime * 0.8) * 26.0;
    p.z += e;
    vElev = e;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;
const NEBULA_FRAG = /* glsl */ `
  uniform vec3 uC1;
  uniform vec3 uC2;
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;
  varying float vElev;
  void main() {
    float m = sin(vUv.x * 9.0 + uTime) * cos(vUv.y * 9.0 + uTime * 0.7);
    vec3 col = mix(uC1, uC2, m * 0.5 + 0.5);
    float alpha = uOpacity * (1.0 - length(vUv - 0.5) * 1.7);
    alpha *= 1.0 + vElev * 0.008;
    gl_FragColor = vec4(col, max(alpha, 0.0));
  }
`;

const ATMO_VERT = /* glsl */ `
  varying vec3 vN;
  void main() {
    vN = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const ATMO_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uEnergy;
  varying vec3 vN;
  void main() {
    float i = pow(0.72 - dot(vN, vec3(0.0, 0.0, 1.0)), 2.0);
    vec3 col = mix(vec3(0.11, 0.72, 0.62), vec3(0.95, 0.62, 0.22), 0.5 + 0.5 * sin(uTime * 0.4)) * i;
    float pulse = sin(uTime * 2.0) * 0.1 + 0.9;
    gl_FragColor = vec4(col * pulse * (1.0 + uEnergy * 0.5), i * 0.28);
  }
`;

function makeStarLayer(count: number, depth: number, energy: { value: number }) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const siz = new Float32Array(count);
  const c = new THREE.Color();
  for (let j = 0; j < count; j++) {
    const r = 220 + Math.random() * 840;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(Math.random() * 2 - 1);
    pos[j * 3] = r * Math.sin(ph) * Math.cos(th);
    pos[j * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
    pos[j * 3 + 2] = r * Math.cos(ph);
    const pick = Math.random();
    if (pick < 0.7) c.setHSL(0, 0, 0.72 + Math.random() * 0.28);
    else if (pick < 0.88) c.setHSL(0.09, 0.7, 0.72);
    else c.setHSL(0.48, 0.6, 0.78);
    col[j * 3] = c.r;
    col[j * 3 + 1] = c.g;
    col[j * 3 + 2] = c.b;
    siz[j] = Math.random() * 2 + 0.5;
  }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
  geo.setAttribute("aSize", new THREE.BufferAttribute(siz, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uDepth: { value: depth }, uEnergy: energy },
    vertexShader: STAR_VERT,
    fragmentShader: STAR_FRAG,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  return new THREE.Points(geo, mat);
}

/* deterministic pseudo random so mountain ridges look crafted */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function createScene(canvas: HTMLCanvasElement): SceneAPI | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  } catch (err) {
    console.warn("WebGL unavailable:", err);
    return null;
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x05070d);
  scene.fog = new THREE.FogExp2(0x05070d, 0.00022);

  const camera = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.1, 3000);
  camera.position.set(KEYS[0].x, KEYS[0].y, KEYS[0].z);

  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.9;

  let composer: EffectComposer | null = null;
  let bloom: UnrealBloomPass | null = null;
  try {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.85, 0.55, 0.18);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
  } catch (err) {
    console.warn("post-processing unavailable:", err);
    composer = null;
  }

  /* stars */
  const energyU = { value: 0 };
  const starLayers = [
    makeStarLayer(4200, 0, energyU),
    makeStarLayer(3400, 1, energyU),
    makeStarLayer(2600, 2, energyU),
  ];
  const starGroup = new THREE.Group();
  starLayers.forEach((s) => starGroup.add(s));
  scene.add(starGroup);

  /* nebula */
  const nebula = new THREE.Mesh(
    new THREE.PlaneGeometry(8000, 4000, 96, 96),
    new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uC1: { value: new THREE.Color(0x0e7f9e) },
        uC2: { value: new THREE.Color(0xff6f61) },
        uOpacity: { value: 0.1 },
      },
      vertexShader: NEBULA_VERT,
      fragmentShader: NEBULA_FRAG,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  nebula.position.set(0, 40, -1600);
  scene.add(nebula);

  /* mountain silhouettes — they fly past as the story deepens */
  const LAYERS = [
    { z: -60, h: 60, color: 0x101f36, op: 1 },
    { z: -140, h: 84, color: 0x0e2440, op: 0.88 },
    { z: -240, h: 108, color: 0x0b2c4e, op: 0.72 },
    { z: -360, h: 132, color: 0x083450, op: 0.56 },
  ];
  const mountains: THREE.Mesh[] = [];
  LAYERS.forEach((L, idx) => {
    const rnd = seeded(1337 + idx * 101);
    const pts: THREE.Vector2[] = [];
    const segs = 64;
    for (let i = 0; i <= segs; i++) {
      const x = (i / segs - 0.5) * 3400;
      const y =
        Math.sin(i * 0.35 + idx) * L.h * 0.5 +
        Math.sin(i * 0.11 + idx * 2.3) * L.h * 0.32 +
        rnd() * L.h * 0.24 -
        24;
      pts.push(new THREE.Vector2(x, y));
    }
    pts.push(new THREE.Vector2(1700, -700));
    pts.push(new THREE.Vector2(-1700, -700));
    const m = new THREE.Mesh(
      new THREE.ShapeGeometry(new THREE.Shape(pts)),
      new THREE.MeshBasicMaterial({ color: L.color, transparent: true, opacity: L.op, side: THREE.DoubleSide })
    );
    m.position.set(0, -26 - idx * 9, L.z);
    m.userData = { baseZ: L.z, idx, baseOp: L.op };
    scene.add(m);
    mountains.push(m);
  });

  /* atmosphere shell at the journey's end */
  const atmo = new THREE.Mesh(
    new THREE.SphereGeometry(700, 40, 40),
    new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uEnergy: energyU },
      vertexShader: ATMO_VERT,
      fragmentShader: ATMO_FRAG,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    })
  );
  atmo.position.set(0, 20, -1150);
  scene.add(atmo);

  /* state */
  const clock = new THREE.Clock();
  let raf = 0;
  let disposed = false;
  let progress = 0;
  let energyTarget = 0;
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  const smoothCam = { ...KEYS[0] };
  const targetCam = { ...KEYS[0] };
  const look = new THREE.Vector3(0, 12, -600);

  const frame = (t: number) => {
    smoothCam.x += (targetCam.x - smoothCam.x) * 0.05;
    smoothCam.y += (targetCam.y - smoothCam.y) * 0.05;
    smoothCam.z += (targetCam.z - smoothCam.z) * 0.05;
    pointer.sx += (pointer.x - pointer.sx) * 0.04;
    pointer.sy += (pointer.y - pointer.sy) * 0.04;
    camera.position.set(
      smoothCam.x + pointer.sx * 14 + Math.sin(t * 0.1) * 2,
      smoothCam.y + pointer.sy * 9 + Math.cos(t * 0.15) * 1,
      smoothCam.z
    );
    look.set(pointer.sx * 26, 12 + pointer.sy * 14, camera.position.z - 900);
    camera.lookAt(look);
    starGroup.rotation.y = pointer.sx * 0.03;
    starGroup.rotation.x = pointer.sy * 0.02;

    energyU.value += (energyTarget - energyU.value) * 0.06;
    if (bloom) bloom.strength = 0.85 + energyU.value * 0.45;

    starLayers.forEach((s, i) => {
      (s.material as THREE.ShaderMaterial).uniforms.uTime.value = t;
      s.rotation.z = t * 0.004 * (i + 1);
    });

    const nm = nebula.material as THREE.ShaderMaterial;
    nm.uniforms.uTime.value = t * 0.5;
    nm.uniforms.uOpacity.value = 0.1 + progress * 0.55 + energyU.value * 0.15;
    nebula.position.z = -1600 + progress * 1000;
    nebula.rotation.z = t * 0.01;

    const fly = smooth(progress, 0.55, 0.8);
    mountains.forEach((m) => {
      const u = m.userData as { baseZ: number; idx: number; baseOp: number };
      const par = 1 + u.idx * 0.6;
      m.position.x = Math.sin(t * 0.09) * 3 * par;
      m.position.y = -26 - u.idx * 9 + Math.cos(t * 0.13) * 1.4 * par;
      m.position.z = u.baseZ + fly * (2800 + u.idx * 520);
      (m.material as THREE.MeshBasicMaterial).opacity = u.baseOp * (1 - fly * 0.95);
    });

    (atmo.material as THREE.ShaderMaterial).uniforms.uTime.value = t;

    if (composer) composer.render();
    else renderer.render(scene, camera);
  };

  const tick = () => {
    if (disposed) return;
    raf = requestAnimationFrame(tick);
    try {
      frame(clock.getElapsedTime());
    } catch (err) {
      console.warn("scene frame error:", err);
    }
  };
  tick();

  const onPointer = (e: PointerEvent) => {
    pointer.x = (e.clientX / innerWidth) * 2 - 1;
    pointer.y = -((e.clientY / innerHeight) * 2 - 1);
  };
  const onResize = () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
    composer?.setSize(innerWidth, innerHeight);
  };
  window.addEventListener("pointermove", onPointer, { passive: true });
  window.addEventListener("resize", onResize);

  return {
    setProgress(p: number) {
      progress = clamp01(p);
      const u = progress * (KEYS.length - 1);
      const i = Math.min(KEYS.length - 2, Math.floor(u));
      const f = u - i;
      targetCam.x = lerp(KEYS[i].x, KEYS[i + 1].x, f);
      targetCam.y = lerp(KEYS[i].y, KEYS[i + 1].y, f);
      targetCam.z = lerp(KEYS[i].z, KEYS[i + 1].z, f);
    },
    setEnergy(v: number) {
      energyTarget = clamp01(v);
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((mm) => mm.dispose());
        else if (mat) mat.dispose();
      });
      bloom?.dispose();
      composer?.dispose();
      renderer.dispose();
    },
  };
}
