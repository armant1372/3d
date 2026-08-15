import * as THREE from "three";

export interface ExperienceHandle {
  setProgress(p: number): void;
  setMouse(x: number, y: number): void;
  setEnergy(v: number): void;
  setAccent(hex: string): void;
  pulse(): void;
  dispose(): void;
}

const STARS_VERT = /* glsl */ `
  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSize;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float tw = 0.5 + 0.5 * sin(uTime * 1.7 + aPhase);
    vAlpha = 0.35 + 0.65 * tw;
    vColor = aColor;
    float ps = uSize * aScale * uPixelRatio * (30.0 / max(1.0, -mv.z));
    gl_PointSize = min(ps, 42.0);
    gl_Position = projectionMatrix * mv;
  }
`;

const STARS_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = distance(gl_PointCoord, vec2(0.5));
    float a = 1.0 - smoothstep(0.08, 0.5, d);
    if (a < 0.02) discard;
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`;

const GLOW_VERT = /* glsl */ `
  varying float vIntensity;
  void main() {
    vec3 n = normalize(normalMatrix * normal);
    vIntensity = pow(max(0.0, 0.72 - dot(n, vec3(0.0, 0.0, 1.0))), 2.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const GLOW_FRAG = /* glsl */ `
  uniform vec3 uColor;
  varying float vIntensity;
  void main() {
    gl_FragColor = vec4(uColor * vIntensity * 1.6, vIntensity);
  }
`;

function makeStars(
  count: number,
  spread: [number, number, number],
  zRange: [number, number],
  size: number,
  palette: string[]
): THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial> {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const scale = new Float32Array(count);
  const phase = new Float32Array(count);
  const color = new Float32Array(count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * spread[0];
    pos[i * 3 + 1] = (Math.random() - 0.5) * spread[1];
    pos[i * 3 + 2] = zRange[0] + Math.random() * (zRange[1] - zRange[0]);
    scale[i] = 0.4 + Math.random() * 1.4;
    phase[i] = Math.random() * Math.PI * 2;
    c.set(palette[Math.floor(Math.random() * palette.length)]);
    color[i * 3] = c.r;
    color[i * 3 + 1] = c.g;
    color[i * 3 + 2] = c.b;
  }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("aScale", new THREE.BufferAttribute(scale, 1));
  geo.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
  geo.setAttribute("aColor", new THREE.BufferAttribute(color, 3));
  const mat = new THREE.ShaderMaterial({
    vertexShader: STARS_VERT,
    fragmentShader: STARS_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      uSize: { value: size },
    },
  });
  return new THREE.Points(geo, mat);
}

export function createExperience(canvas: HTMLCanvasElement): ExperienceHandle {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor("#070d16", 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog("#070d16", 14, 62);

  const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    220
  );
  camera.position.set(0, 0, 13);

  /* ---------- lights ---------- */
  scene.add(new THREE.HemisphereLight("#3d608a", "#090e17", 1.0));
  const keyLight = new THREE.PointLight("#f2a33c", 110, 95, 2);
  scene.add(keyLight);
  const rimLight = new THREE.PointLight("#2cc9ae", 70, 90, 2);
  scene.add(rimLight);
  const fillLight = new THREE.DirectionalLight("#4fb8ff", 0.5);
  fillLight.position.set(-4, 6, 8);
  scene.add(fillLight);

  /* ---------- starfields ---------- */
  const stars = makeStars(
    1300,
    [60, 42, 1],
    [-110, 18],
    2.2,
    ["#e9f1fb", "#9db8d6", "#f2a33c", "#2cc9ae"]
  );
  scene.add(stars);
  const dust = makeStars(260, [26, 18, 1], [-100, 14], 5.5, ["#f2a33c", "#2cc9ae", "#4fb8ff"]);
  scene.add(dust);

  /* ---------- station 0 : hero icosahedron ---------- */
  const hero = new THREE.Group();
  hero.position.set(0, 0.2, 0);

  const glowMat = new THREE.ShaderMaterial({
    vertexShader: GLOW_VERT,
    fragmentShader: GLOW_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uColor: { value: new THREE.Color("#f2a33c") } },
  });
  const glow = new THREE.Mesh(new THREE.IcosahedronGeometry(2.25, 1), glowMat);
  glow.scale.setScalar(1.18);
  hero.add(glow);

  const wire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.8, 1),
    new THREE.MeshBasicMaterial({
      color: "#2cc9ae",
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    })
  );
  hero.add(wire);

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.3, 0),
    new THREE.MeshStandardMaterial({
      color: "#17324a",
      metalness: 0.75,
      roughness: 0.28,
      flatShading: true,
      emissive: "#0c2233",
    })
  );
  hero.add(core);

  const orbit = makeStars(240, [1, 1, 1], [0, 0], 3.0, ["#f2a33c", "#2cc9ae", "#e9f1fb"]);
  {
    const p = orbit.geometry.getAttribute("position") as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5)
        .normalize()
        .multiplyScalar(3.3 + Math.random() * 1.5);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    p.needsUpdate = true;
  }
  hero.add(orbit);
  scene.add(hero);

  /* ---------- station 1 : torus knot ---------- */
  const knot = new THREE.Group();
  knot.position.set(4.2, 0.4, -24);
  const knotMesh = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.55, 0.48, 150, 22),
    new THREE.MeshStandardMaterial({
      color: "#2cc9ae",
      metalness: 0.82,
      roughness: 0.22,
      flatShading: true,
    })
  );
  knot.add(knotMesh);
  const satellites = new THREE.Group();
  const satGeo = new THREE.OctahedronGeometry(0.14, 0);
  const satMat = new THREE.MeshStandardMaterial({
    color: "#4fb8ff",
    metalness: 0.7,
    roughness: 0.3,
    emissive: "#0d3a55",
  });
  for (let i = 0; i < 26; i++) {
    const m = new THREE.Mesh(satGeo, satMat);
    const a = (i / 26) * Math.PI * 2;
    m.position.set(Math.cos(a) * 3.3, Math.sin(a * 3) * 0.5, Math.sin(a) * 3.3);
    satellites.add(m);
  }
  knot.add(satellites);
  scene.add(knot);

  /* ---------- station 2 : skill ring of cubes ---------- */
  const cubeRing = new THREE.Group();
  cubeRing.position.set(-4.4, -0.2, -48);
  const CUBES = 96;
  const cubeGeo = new THREE.BoxGeometry(0.3, 0.3, 0.3);
  const cubeMat = new THREE.MeshStandardMaterial({
    color: "#ffffff",
    metalness: 0.55,
    roughness: 0.32,
  });
  const cubes = new THREE.InstancedMesh(cubeGeo, cubeMat, CUBES);
  cubes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const cubeBase: number[] = [];
  const colA = new THREE.Color("#ff6f61");
  const colB = new THREE.Color("#f2a33c");
  const tmpC = new THREE.Color();
  for (let i = 0; i < CUBES; i++) {
    cubeBase.push((i / CUBES) * Math.PI * 2);
    tmpC.copy(colA).lerp(colB, Math.random());
    cubes.setColorAt(i, tmpC);
  }
  if (cubes.instanceColor) cubes.instanceColor.needsUpdate = true;
  cubeRing.add(cubes);
  const ringTorus = new THREE.Mesh(
    new THREE.TorusGeometry(4.1, 0.03, 12, 120),
    new THREE.MeshBasicMaterial({ color: "#ff6f61", transparent: true, opacity: 0.35 })
  );
  ringTorus.rotation.x = Math.PI / 2;
  cubeRing.add(ringTorus);
  scene.add(cubeRing);

  /* ---------- station 3 : wave grid (business) ---------- */
  const waveGroup = new THREE.Group();
  waveGroup.position.set(4.3, -1.2, -72);
  waveGroup.rotation.x = -0.9;
  const N = 22;
  const COUNT = N * N;
  const cellGeo = new THREE.BoxGeometry(0.3, 1, 0.3);
  const cellMat = new THREE.MeshStandardMaterial({
    color: "#ffffff",
    metalness: 0.6,
    roughness: 0.3,
  });
  const cells = new THREE.InstancedMesh(cellGeo, cellMat, COUNT);
  cells.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const low = new THREE.Color("#0d2438");
  const high = new THREE.Color("#4fb8ff");
  let ci = 0;
  for (let ix = 0; ix < N; ix++) {
    for (let iz = 0; iz < N; iz++) {
      const dx = ix - N / 2;
      const dz = iz - N / 2;
      const dist = Math.sqrt(dx * dx + dz * dz) / (N / 2);
      tmpC.copy(high).lerp(low, Math.min(1, dist * 1.1));
      cells.setColorAt(ci++, tmpC);
    }
  }
  if (cells.instanceColor) cells.instanceColor.needsUpdate = true;
  waveGroup.add(cells);
  scene.add(waveGroup);

  /* ---------- station 4 : contact portal ---------- */
  const portal = new THREE.Group();
  portal.position.set(0, 0.1, -96);
  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(2.5, 0.055, 16, 140),
    new THREE.MeshStandardMaterial({
      color: "#f2a33c",
      metalness: 0.95,
      roughness: 0.18,
      emissive: "#5a3a08",
    })
  );
  portal.add(ring1);
  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.0, 0.02, 12, 120),
    new THREE.MeshBasicMaterial({ color: "#2cc9ae", transparent: true, opacity: 0.5 })
  );
  ring2.rotation.x = 0.6;
  portal.add(ring2);
  const spiral = makeStars(420, [1, 1, 1], [0, 0], 2.6, ["#f2a33c", "#e9f1fb", "#2cc9ae"]);
  {
    const p = spiral.geometry.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const a = i * 0.13;
      const r = 0.15 + i * 0.0052;
      p.setXYZ(i, Math.cos(a) * r, (i - p.count / 2) * 0.004, Math.sin(a) * r * 0.55);
    }
    p.needsUpdate = true;
  }
  portal.add(spiral);
  const gem = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.55, 0),
    new THREE.MeshStandardMaterial({
      color: "#ff6f61",
      metalness: 0.8,
      roughness: 0.2,
      flatShading: true,
      emissive: "#4a140e",
    })
  );
  portal.add(gem);
  scene.add(portal);

  /* ---------- state ---------- */
  const state = {
    progressTarget: 0,
    progress: 0,
    mouseX: 0,
    mouseY: 0,
    camX: 0,
    camY: 0,
    lookX: 0,
    energy: 0,
    energyTarget: 0,
    pulseT: 99,
    accent: new THREE.Color("#f2a33c"),
    accentTarget: new THREE.Color("#f2a33c"),
  };

  const clock = new THREE.Clock();
  const dummy = new THREE.Object3D();
  let raf = 0;
  let disposed = false;

  const TOTAL = 88;

  function activityOf(z: number): number {
    const d = Math.abs(camera.position.z - 10 - z);
    return Math.max(0, Math.min(1, 1 - (d - 8) / 26));
  }

  function animate() {
    if (disposed) return;
    raf = requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    state.progress += (state.progressTarget - state.progress) * 0.065;
    state.energy += (state.energyTarget - state.energy) * 0.08;
    state.pulseT += dt;
    state.accent.lerp(state.accentTarget, 0.045);

    const camZ = 13 - state.progress * TOTAL;
    state.camX += (state.mouseX * 1.5 - state.camX) * 0.055;
    state.camY += (state.mouseY * 1.0 + Math.sin(t * 0.35) * 0.25 - state.camY) * 0.055;
    state.lookX += (state.mouseX * 2.4 - state.lookX) * 0.05;
    camera.position.set(state.camX, state.camY, camZ);
    camera.lookAt(state.lookX, state.camY * 0.5, camZ - 16);

    keyLight.position.set(state.camX + 3.5, state.camY + 2.6, camZ - 4);
    keyLight.color.copy(state.accent);
    rimLight.position.set(state.camX - 6, state.camY - 3, camZ - 18);

    const energy = state.energy;
    const pulseBoost = Math.exp(-state.pulseT * 2.6) * 0.16;
    const starU = stars.material.uniforms;
    starU.uTime.value = t;
    starU.uSize.value = 2.2 * (1 + energy * 0.7);
    const dustU = dust.material.uniforms;
    dustU.uTime.value = t * 1.4;
    dustU.uSize.value = 5.5 * (1 + energy * 0.5);
    dust.position.y = Math.sin(t * 0.12) * 0.6;

    /* hero */
    const a0 = activityOf(0);
    hero.rotation.y += dt * (0.16 + energy * 1.1 + a0 * 0.1);
    hero.rotation.x += (state.mouseY * -0.4 - hero.rotation.x) * 0.04;
    wire.rotation.y -= dt * 0.1;
    wire.rotation.z += dt * 0.05;
    orbit.rotation.y += dt * (0.22 + energy * 0.8);
    orbit.rotation.x += dt * 0.06;
    hero.scale.setScalar(0.86 + a0 * 0.14 + pulseBoost);
    glowMat.uniforms.uColor.value.copy(state.accent);

    /* knot */
    const a1 = activityOf(-24);
    knotMesh.rotation.x += dt * (0.3 + energy * 0.9);
    knotMesh.rotation.y += dt * (0.22 + energy * 0.7);
    satellites.rotation.y -= dt * (0.4 + energy);
    satellites.rotation.x += dt * 0.12;
    knot.scale.setScalar(0.8 + a1 * 0.2 + pulseBoost * 0.7);

    /* cube ring */
    const a2 = activityOf(-48);
    const spd = 0.25 + energy * 1.2 + a2 * 0.25;
    for (let i = 0; i < CUBES; i++) {
      const base = cubeBase[i];
      const ang = base + t * spd;
      const r = 4.1;
      dummy.position.set(Math.cos(ang) * r, Math.sin(ang * 2 + base * 3) * 0.9, Math.sin(ang) * r);
      dummy.rotation.set(ang * 2, base + t, ang);
      const s = 0.8 + 0.5 * Math.sin(t * 2 + base * 5);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      cubes.setMatrixAt(i, dummy.matrix);
    }
    cubes.instanceMatrix.needsUpdate = true;
    ringTorus.rotation.z += dt * 0.2;
    cubeRing.scale.setScalar(0.8 + a2 * 0.2 + pulseBoost * 0.7);

    /* wave grid */
    const a3 = activityOf(-72);
    let idx = 0;
    for (let ix = 0; ix < N; ix++) {
      for (let iz = 0; iz < N; iz++) {
        const x = (ix - N / 2) * 0.62;
        const z = (iz - N / 2) * 0.62;
        const h =
          0.22 +
          Math.max(
            0,
            Math.sin(x * 0.55 + t * (1.1 + energy)) * 0.5 +
              Math.cos(z * 0.55 + t * 1.35) * 0.5 +
              0.9
          ) *
            0.62;
        dummy.position.set(x, h * 0.5, z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, h, 1);
        dummy.updateMatrix();
        cells.setMatrixAt(idx++, dummy.matrix);
      }
    }
    cells.instanceMatrix.needsUpdate = true;
    waveGroup.rotation.z += dt * 0.05;
    waveGroup.scale.setScalar(0.8 + a3 * 0.2 + pulseBoost * 0.7);

    /* portal */
    const a4 = activityOf(-96);
    ring1.rotation.z += dt * (0.25 + energy * 0.6);
    ring2.rotation.z -= dt * 0.4;
    ring2.rotation.y += dt * 0.15;
    spiral.rotation.y += dt * (0.3 + energy * 0.9);
    gem.rotation.x += dt * 0.6;
    gem.rotation.y += dt * 0.8;
    portal.scale.setScalar(0.8 + a4 * 0.2 + pulseBoost * 0.8);

    renderer.render(scene, camera);
  }

  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const pr = Math.min(window.devicePixelRatio, 2);
    stars.material.uniforms.uPixelRatio.value = pr;
    dust.material.uniforms.uPixelRatio.value = pr;
  }
  window.addEventListener("resize", onResize);
  animate();

  return {
    setProgress(p: number) {
      state.progressTarget = Math.max(0, Math.min(1, p));
    },
    setMouse(x: number, y: number) {
      state.mouseX = x;
      state.mouseY = y;
    },
    setEnergy(v: number) {
      state.energyTarget = v;
    },
    setAccent(hex: string) {
      state.accentTarget.set(hex);
    },
    pulse() {
      state.pulseT = 0;
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = (mesh as THREE.Mesh).material as
          | THREE.Material
          | THREE.Material[]
          | undefined;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      renderer.dispose();
    },
  };
}
