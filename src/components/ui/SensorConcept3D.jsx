import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowsClockwise, Lightbulb } from '@phosphor-icons/react';
import { LED_COLORS, evaluateAirState, getCopy } from '../../data/airContent';
import { useRouter } from '../../router';

const CAMERA_VIEWS = [
  { id: 'hero-34', pos: [-2.15, 1.28, 2.55], target: [0, 0.38, 0] },
  { id: 'front', pos: [0, 0.88, 3.05], target: [0, 0.38, 0] },
  { id: 'side', pos: [3.15, 0.78, 0.38], target: [0, 0.38, 0] },
  { id: 'back', pos: [1.55, 1.18, -2.75], target: [0, 0.38, 0] },
];

function createPrintLayerTexture(THREE) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 1) {
    const ridge = Math.sin((y / 2.2) * Math.PI * 2) * 16;
    const base = Math.round(128 + ridge);
    ctx.fillStyle = `rgb(${base},${base},${base})`;
    ctx.fillRect(0, y, 512, 1);
  }

  for (let i = 0; i < 4200; i += 1) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const v = 112 + Math.floor(Math.random() * 32);
    ctx.fillStyle = `rgba(${v},${v},${v},0.28)`;
    ctx.fillRect(x, y, 1.5, 1.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 6);
  return tex;
}

function createBrushedDeskTexture(THREE) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#606066';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 2400; i += 1) {
    const y = Math.random() * 512;
    const x = Math.random() * 512;
    const w = 18 + Math.random() * 90;
    const shade = 78 + Math.floor(Math.random() * 36);
    ctx.fillStyle = `rgba(${shade},${shade},${shade + 4},0.22)`;
    ctx.fillRect(x, y, w, 1.2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  return tex;
}

function createRadialGlowTexture(THREE, innerAlpha = 0.92) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  grad.addColorStop(0, `rgba(255,255,255,${innerAlpha})`);
  grad.addColorStop(0.26, `rgba(255,255,255,${innerAlpha * 0.52})`);
  grad.addColorStop(0.6, `rgba(255,255,255,${innerAlpha * 0.14})`);
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  return new THREE.CanvasTexture(canvas);
}

function createContactShadowTexture(THREE) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(128, 64, 16, 128, 64, 118);
  grad.addColorStop(0, 'rgba(0,0,0,0.72)');
  grad.addColorStop(0.55, 'rgba(0,0,0,0.34)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 128);

  return new THREE.CanvasTexture(canvas);
}

function buildStudioSoftboxEnv(THREE, pmrem) {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#0B0C10');

  const topBox = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 6),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(3.6, 3.5, 3.3) })
  );
  topBox.position.set(0, 6.5, 1.5);
  topBox.rotation.x = Math.PI / 2;
  envScene.add(topBox);

  const rimStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 8),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.7, 3.2) })
  );
  rimStrip.position.set(-6.5, 2.5, -1.5);
  rimStrip.lookAt(0, 0.5, 0);
  envScene.add(rimStrip);

  const fillStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(5, 6),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.55, 1.5) })
  );
  fillStrip.position.set(6.5, 2.2, 2.5);
  fillStrip.lookAt(0, 0.5, 0);
  envScene.add(fillStrip);

  const rt = pmrem.fromScene(envScene, 0.045);
  topBox.geometry.dispose();
  topBox.material.dispose();
  rimStrip.geometry.dispose();
  rimStrip.material.dispose();
  fillStrip.geometry.dispose();
  fillStrip.material.dispose();
  return rt;
}

function FallbackConceptView({ state, underglow }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
      <div className="r-pill relative flex h-24 w-72 items-center justify-center border border-white/20 bg-[#F4F4F6] shadow-2xl">
        <div className="flex items-center gap-4">
          {state.leds.map((colorName, idx) => (
            <span
              key={idx}
              className={`r-pill h-3 w-3 ${state.blinking ? 'led-blinking' : ''}`}
              style={{
                backgroundColor: LED_COLORS[colorName].css,
                boxShadow: `0 0 12px ${LED_COLORS[colorName].css}`,
              }}
            />
          ))}
        </div>
        {underglow && (
          <span
            aria-hidden="true"
            className={`r-pill pointer-events-none absolute -bottom-3 h-3 w-52 blur-md ${state.blinking ? 'led-blinking' : ''}`}
            style={{ backgroundColor: state.dominantHex, opacity: 0.6 }}
          />
        )}
      </div>
    </div>
  );
}

export function SensorConcept3D({
  co2Ppm = 650,
  underglow = false,
  onToggleUnderglow,
}) {
  const mountRef = useRef(null);
  const stateRef = useRef(null);
  const underglowRef = useRef(underglow);
  const autoSpinRef = useRef(false);
  const targetCamRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const [activeView, setActiveView] = useState('hero-34');
  const [autoSpin, setAutoSpin] = useState(false);
  const [webglReady, setWebglReady] = useState(true);
  const { lang } = useRouter();
  const t = getCopy(lang).viewer3d;

  const airState = useMemo(() => evaluateAirState(co2Ppm, lang), [co2Ppm, lang]);
  stateRef.current = airState;
  underglowRef.current = underglow;
  autoSpinRef.current = autoSpin && !reduceMotion;

  function jumpToView(view) {
    setActiveView(view.id);
    setAutoSpin(false);
    targetCamRef.current = {
      pos: view.pos,
      target: view.target,
      active: true,
    };
  }

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let disposed = false;
    let rafId = 0;
    let renderer = null;
    let controls = null;
    let ro = null;
    let cleanupScene = null;

    async function initThree() {
      const testCanvas = document.createElement('canvas');
      let hasWebGL = false;
      try {
        hasWebGL = Boolean(
          testCanvas.getContext('webgl2') || testCanvas.getContext('webgl')
        );
      } catch {
        hasWebGL = false;
      }

      if (!hasWebGL) {
        if (!disposed) setWebglReady(false);
        return;
      }

      const [THREE, { OrbitControls }] = await Promise.all([
        import('three'),
        import('three/examples/jsm/controls/OrbitControls.js'),
      ]);

      if (disposed || !mountRef.current) return;

      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color('#0B0C0E');
      scene.fog = new THREE.Fog('#0B0C0E', 6.2, 14.5);

      const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 35);
      camera.position.set(-2.15, 1.28, 2.55);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;

      container.innerHTML = '';
      container.appendChild(renderer.domElement);
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.cursor = 'grab';

      const disposables = [];
      const track = (item) => {
        if (item) disposables.push(item);
        return item;
      };

      const pmrem = new THREE.PMREMGenerator(renderer);
      const envRT = buildStudioSoftboxEnv(THREE, pmrem);
      scene.environment = envRT.texture;
      scene.environmentIntensity = 0.72;

      const keySpot = new THREE.SpotLight(0xfff9f2, 24, 15, Math.PI / 3.4, 0.86, 1.55);
      keySpot.position.set(2.4, 5.2, 2.8);
      keySpot.target.position.set(0, 0.3, 0);
      keySpot.castShadow = true;
      keySpot.shadow.mapSize.set(2048, 2048);
      keySpot.shadow.camera.near = 1.5;
      keySpot.shadow.camera.far = 12;
      keySpot.shadow.bias = -0.0004;
      scene.add(keySpot);
      scene.add(keySpot.target);

      const rimLight = new THREE.DirectionalLight(0xdbe8ff, 1.15);
      rimLight.position.set(-3.8, 2.4, -2.6);
      scene.add(rimLight);

      const grazeLight = new THREE.DirectionalLight(0xfff5ea, 0.52);
      grazeLight.position.set(-2.6, 1.1, 3.2);
      scene.add(grazeLight);

      const printBumpTex = track(createPrintLayerTexture(THREE));
      const deskTex = track(createBrushedDeskTexture(THREE));
      const glowDiscTex = track(createRadialGlowTexture(THREE, 0.85));
      const floorHaloTex = track(createRadialGlowTexture(THREE, 0.68));
      const contactShadowTex = track(createContactShadowTexture(THREE));

      const floorGeo = track(new THREE.PlaneGeometry(26, 26));
      const floorMat = track(
        new THREE.MeshStandardMaterial({
          color: '#131418',
          roughness: 0.48,
          roughnessMap: deskTex || null,
          bumpMap: deskTex || null,
          bumpScale: 0.003,
          metalness: 0.08,
        })
      );
      const floor = new THREE.Mesh(floorGeo, floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      scene.add(floor);

      const deviceGroup = new THREE.Group();
      scene.add(deviceGroup);

      if (contactShadowTex) {
        const aoGeo = track(new THREE.PlaneGeometry(3.95, 1.7));
        const aoMat = track(
          new THREE.MeshBasicMaterial({
            map: contactShadowTex,
            transparent: true,
            depthWrite: false,
            opacity: 0.88,
          })
        );
        const aoPlane = new THREE.Mesh(aoGeo, aoMat);
        aoPlane.rotation.x = -Math.PI / 2;
        aoPlane.position.y = 0.003;
        deviceGroup.add(aoPlane);
      }

      const straightHalfW = 1.24;
      const sideRadius = 0.34;
      const bodyDepth = 0.96;
      const bevelSize = 0.052;
      const footLift = 0.032;
      const centerY = sideRadius + bevelSize + footLift;

      const profile = new THREE.Shape();
      profile.moveTo(-straightHalfW, -sideRadius);
      profile.lineTo(straightHalfW, -sideRadius);
      profile.absarc(straightHalfW, 0, sideRadius, -Math.PI / 2, Math.PI / 2, false);
      profile.lineTo(-straightHalfW, sideRadius);
      profile.absarc(-straightHalfW, 0, sideRadius, Math.PI / 2, (3 * Math.PI) / 2, false);

      const bodyGeo = track(
        new THREE.ExtrudeGeometry(profile, {
          depth: bodyDepth,
          bevelEnabled: true,
          bevelSegments: 12,
          steps: 1,
          bevelSize,
          bevelThickness: bevelSize,
          curveSegments: 48,
        })
      );
      bodyGeo.center();
      bodyGeo.computeBoundingBox();

      const bodyMat = track(
        new THREE.MeshPhysicalMaterial({
          color: '#F4F4F2',
          roughness: 0.42,
          metalness: 0.01,
          clearcoat: 0.14,
          clearcoatRoughness: 0.48,
          bumpMap: printBumpTex || null,
          bumpScale: 0.005,
        })
      );

      const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
      bodyMesh.position.y = centerY;
      bodyMesh.castShadow = true;
      bodyMesh.receiveShadow = true;
      deviceGroup.add(bodyMesh);

      const frontFaceZ = bodyGeo.boundingBox.max.z;
      const rearFaceZ = bodyGeo.boundingBox.min.z;

      const footGeo = track(new THREE.CapsuleGeometry(0.028, 0.56, 6, 12));
      footGeo.rotateX(Math.PI / 2);
      const footMat = track(
        new THREE.MeshStandardMaterial({ color: '#27282C', roughness: 0.9 })
      );
      [-0.92, 0.92].forEach((fx) => {
        const foot = new THREE.Mesh(footGeo, footMat);
        foot.position.set(fx, footLift * 0.65, 0);
        foot.castShadow = true;
        deviceGroup.add(foot);
      });

      // FRONT FACE (+Z): 5 true 3D physical LED bezels + solid cylindrical lens domes spaced wide apart
      // Strictly ordered physical Z offsets without polygonOffset so 90° side views never bleed or clip
      const ledXPositions = [-0.88, -0.44, 0, 0.44, 0.88];
      const ledY = centerY;

      const bezelGeo = track(new THREE.CylinderGeometry(0.05, 0.054, 0.006, 32));
      bezelGeo.rotateX(Math.PI / 2);
      const bezelMat = track(
        new THREE.MeshStandardMaterial({
          color: '#DCDCE0',
          roughness: 0.42,
          metalness: 0.16,
        })
      );

      // Solid low-profile diffused LED puck + gentle rounded cap (closed 3D volume from every angle)
      const lensGeo = track(new THREE.CapsuleGeometry(0.037, 0.002, 12, 28));
      lensGeo.rotateX(Math.PI / 2);
      lensGeo.scale(1, 1, 0.32);

      const haloDiscGeo = track(new THREE.CircleGeometry(0.15, 32));

      const ledMaterials = [];
      const ledHalos = [];
      const deskReflectionMats = [];

      ledXPositions.forEach((lx) => {
        if (glowDiscTex) {
          const haloMat = track(
            new THREE.MeshBasicMaterial({
              map: glowDiscTex,
              color: '#22C55E',
              transparent: true,
              opacity: 0.52,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
            })
          );
          const halo = new THREE.Mesh(haloDiscGeo, haloMat);
          halo.position.set(lx, ledY, frontFaceZ + 0.0018);
          deviceGroup.add(halo);
          ledHalos.push(haloMat);
        }

        const bezel = new THREE.Mesh(bezelGeo, bezelMat);
        bezel.position.set(lx, ledY, frontFaceZ + 0.003);
        deviceGroup.add(bezel);

        const lensMat = track(
          new THREE.MeshPhysicalMaterial({
            color: '#22C55E',
            emissive: new THREE.Color('#22C55E'),
            emissiveIntensity: 3.2,
            roughness: 0.18,
            clearcoat: 0.85,
          })
        );
        const lens = new THREE.Mesh(lensGeo, lensMat);
        lens.position.set(lx, ledY, frontFaceZ + 0.0065);
        deviceGroup.add(lens);
        ledMaterials.push(lensMat);

        if (floorHaloTex) {
          const reflGeo = track(new THREE.PlaneGeometry(0.42, 0.85));
          const reflMat = track(
            new THREE.MeshBasicMaterial({
              map: floorHaloTex,
              color: '#22C55E',
              transparent: true,
              opacity: 0.28,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
            })
          );
          const reflPlane = new THREE.Mesh(reflGeo, reflMat);
          reflPlane.rotation.x = -Math.PI / 2;
          reflPlane.position.set(lx, 0.006, frontFaceZ + 0.38);
          deviceGroup.add(reflPlane);
          deskReflectionMats.push(reflMat);
        }
      });

      const frontLightLeft = new THREE.PointLight('#22C55E', 0.95, 3.6, 1.8);
      frontLightLeft.position.set(-0.48, ledY, frontFaceZ + 0.35);
      deviceGroup.add(frontLightLeft);

      const frontLightCenter = new THREE.PointLight('#22C55E', 0.85, 3.6, 1.8);
      frontLightCenter.position.set(0, ledY, frontFaceZ + 0.35);
      deviceGroup.add(frontLightCenter);

      const frontLightRight = new THREE.PointLight('#22C55E', 0.95, 3.6, 1.8);
      frontLightRight.position.set(0.48, ledY, frontFaceZ + 0.35);
      deviceGroup.add(frontLightRight);

      // BACK FACE (-Z): USB-C port & cable + true 3D air-intake hole
      const usbRimGeo = track(new THREE.CapsuleGeometry(0.044, 0.12, 6, 14));
      usbRimGeo.rotateZ(Math.PI / 2);
      const usbRimMat = track(
        new THREE.MeshStandardMaterial({ color: '#A1A1AA', roughness: 0.35, metalness: 0.7 })
      );
      const usbRim = new THREE.Mesh(usbRimGeo, usbRimMat);
      usbRim.position.set(-0.35, centerY - 0.14, rearFaceZ + 0.016);
      deviceGroup.add(usbRim);

      const plugBootGeo = track(new THREE.BoxGeometry(0.16, 0.09, 0.18));
      const cableMat = track(
        new THREE.MeshStandardMaterial({
          color: '#191A1E',
          roughness: 0.78,
          metalness: 0.08,
        })
      );
      const plugBoot = new THREE.Mesh(plugBootGeo, cableMat);
      plugBoot.position.set(-0.35, centerY - 0.14, rearFaceZ - 0.07);
      plugBoot.castShadow = true;
      deviceGroup.add(plugBoot);

      const cableCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.35, centerY - 0.14, rearFaceZ - 0.14),
        new THREE.Vector3(-0.42, 0.12, rearFaceZ - 0.55),
        new THREE.Vector3(-0.95, 0.032, rearFaceZ - 1.25),
        new THREE.Vector3(-2.1, 0.032, rearFaceZ - 2.2),
      ]);
      const cableGeo = track(new THREE.TubeGeometry(cableCurve, 44, 0.03, 12, false));
      const cableMesh = new THREE.Mesh(cableGeo, cableMat);
      cableMesh.castShadow = true;
      deviceGroup.add(cableMesh);

      const airTorusGeo = track(new THREE.TorusGeometry(0.072, 0.007, 16, 36));
      const airTorusMat = track(
        new THREE.MeshStandardMaterial({
          color: '#D4D4D8',
          roughness: 0.45,
          metalness: 0.15,
        })
      );
      const airTorus = new THREE.Mesh(airTorusGeo, airTorusMat);
      airTorus.position.set(0.36, centerY - 0.04, rearFaceZ - 0.002);
      deviceGroup.add(airTorus);

      const airHoleGeo = track(new THREE.CylinderGeometry(0.068, 0.068, 0.006, 32));
      airHoleGeo.rotateX(Math.PI / 2);
      const airHoleMat = track(
        new THREE.MeshStandardMaterial({
          color: '#101114',
          roughness: 0.92,
        })
      );
      const airHole = new THREE.Mesh(airHoleGeo, airHoleMat);
      airHole.position.set(0.36, centerY - 0.04, rearFaceZ - 0.003);
      deviceGroup.add(airHole);

      // Optional bottom underglow
      const underBarGeo = track(new THREE.BoxGeometry(2.15, 0.02, 0.36));
      const underBarMat = track(
        new THREE.MeshStandardMaterial({
          color: '#22C55E',
          emissive: new THREE.Color('#22C55E'),
          emissiveIntensity: 2.2,
          roughness: 0.25,
        })
      );
      const underBar = new THREE.Mesh(underBarGeo, underBarMat);
      underBar.position.set(0, footLift + 0.008, 0);
      underBar.visible = Boolean(underglowRef.current);
      deviceGroup.add(underBar);

      let underHaloPlane = null;
      let underHaloMat = null;
      if (floorHaloTex) {
        const underHaloGeo = track(new THREE.PlaneGeometry(4.4, 2.3));
        underHaloMat = track(
          new THREE.MeshBasicMaterial({
            map: floorHaloTex,
            color: '#22C55E',
            transparent: true,
            opacity: 0.52,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        );
        underHaloPlane = new THREE.Mesh(underHaloGeo, underHaloMat);
        underHaloPlane.rotation.x = -Math.PI / 2;
        underHaloPlane.position.y = 0.007;
        underHaloPlane.visible = Boolean(underglowRef.current);
        deviceGroup.add(underHaloPlane);
      }

      const underLight = new THREE.PointLight('#22C55E', 0, 3.8, 1.8);
      underLight.position.set(0, 0.14, 0);
      deviceGroup.add(underLight);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enablePan = false;
      controls.minDistance = 2.1;
      controls.maxDistance = 5.2;
      controls.minPolarAngle = 0.16;
      controls.maxPolarAngle = Math.PI / 2 - 0.05;
      controls.target.set(0, centerY, 0);
      controls.autoRotate = autoSpinRef.current;
      controls.autoRotateSpeed = 0.55;
      controls.update();

      const handleStart = () => {
        setAutoSpin(false);
        targetCamRef.current = null;
        renderer.domElement.style.cursor = 'grabbing';
      };
      const handleEnd = () => {
        renderer.domElement.style.cursor = 'grab';
      };
      controls.addEventListener('start', handleStart);
      controls.addEventListener('end', handleEnd);

      const clock = new THREE.Clock();
      const targetPosVec = new THREE.Vector3();
      const targetLookVec = new THREE.Vector3();
      const tmpColor = new THREE.Color();

      function animate() {
        rafId = requestAnimationFrame(animate);
        const elapsed = clock.getElapsedTime();
        const curState = stateRef.current;

        controls.autoRotate = autoSpinRef.current;

        if (targetCamRef.current?.active) {
          targetPosVec.set(...targetCamRef.current.pos);
          targetLookVec.set(...targetCamRef.current.target);
          camera.position.lerp(targetPosVec, 0.09);
          controls.target.lerp(targetLookVec, 0.09);
          if (camera.position.distanceTo(targetPosVec) < 0.025) {
            targetCamRef.current.active = false;
          }
        }

        const blinkFactor =
          curState.blinking && !reduceMotion
            ? 0.1 + 0.9 * (0.5 + 0.5 * Math.sin(elapsed * 7.4))
            : 1;

        for (let i = 0; i < 5; i += 1) {
          const hex = LED_COLORS[curState.leds[i] || 'green'].hex;
          tmpColor.set(hex);
          ledMaterials[i].color.copy(tmpColor);
          ledMaterials[i].emissive.copy(tmpColor);
          ledMaterials[i].emissiveIntensity = 3.2 * blinkFactor;

          if (ledHalos[i]) {
            ledHalos[i].color.copy(tmpColor);
            ledHalos[i].opacity = 0.58 * blinkFactor;
          }
          if (deskReflectionMats[i]) {
            deskReflectionMats[i].color.copy(tmpColor);
            deskReflectionMats[i].opacity = 0.28 * blinkFactor;
          }
        }

        frontLightLeft.color.set(LED_COLORS[curState.leds[0] || 'green'].hex);
        frontLightLeft.intensity = 1.0 * blinkFactor;

        frontLightCenter.color.set(LED_COLORS[curState.leds[2] || 'green'].hex);
        frontLightCenter.intensity = 0.85 * blinkFactor;

        frontLightRight.color.set(LED_COLORS[curState.leds[4] || 'green'].hex);
        frontLightRight.intensity = 1.0 * blinkFactor;

        const showUnder = Boolean(underglowRef.current);
        underBar.visible = showUnder;
        if (underHaloPlane) underHaloPlane.visible = showUnder;

        if (showUnder) {
          tmpColor.set(LED_COLORS[curState.dominantColor].hex);
          underBarMat.color.copy(tmpColor);
          underBarMat.emissive.copy(tmpColor);
          underBarMat.emissiveIntensity = 2.2 * blinkFactor;
          underLight.color.copy(tmpColor);
          underLight.intensity = 2.1 * blinkFactor;
          if (underHaloMat) {
            underHaloMat.color.copy(tmpColor);
            underHaloMat.opacity = 0.52 * blinkFactor;
          }
        } else {
          underLight.intensity = 0;
        }

        controls.update();
        renderer.render(scene, camera);
      }

      animate();

      ro =
        typeof ResizeObserver !== 'undefined'
          ? new ResizeObserver(() => {
              if (!mountRef.current || !renderer) return;
              const w = Math.max(1, mountRef.current.clientWidth);
              const h = Math.max(1, mountRef.current.clientHeight);
              camera.aspect = w / h;
              camera.updateProjectionMatrix();
              renderer.setSize(w, h);
            })
          : null;
      ro?.observe(container);

      cleanupScene = () => {
        controls?.removeEventListener('start', handleStart);
        controls?.removeEventListener('end', handleEnd);
        controls?.dispose();
        pmrem.dispose();
        envRT.dispose();
        disposables.forEach((d) => d.dispose?.());
        renderer?.dispose();
      };
    }

    initThree().catch(() => {
      if (!disposed) setWebglReady(false);
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      cleanupScene?.();
    };
  }, [reduceMotion]);

  return (
    <div className="r-panel surface-frame overflow-hidden border border-[var(--border-subtle)] bg-[#0B0C0E] shadow-[0_24px_60px_-18px_rgba(0,0,0,0.35)]">
      <div
        ref={mountRef}
        className="h-[350px] w-full sm:h-[450px] lg:h-[510px]"
        aria-label={t.canvasAria(airState.ppm)}
      >
        {!webglReady && <FallbackConceptView state={airState} underglow={underglow} />}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0F1013] px-5 py-3.5">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label={t.viewsAria}
        >
          {CAMERA_VIEWS.map((view) => {
            const selected = activeView === view.id;
            return (
              <button
                key={view.id}
                type="button"
                onClick={() => jumpToView(view)}
                aria-pressed={selected}
                className={`r-pill px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  selected
                    ? 'bg-[#F5F5F7] text-[#09090B]'
                    : 'border border-white/14 text-[#A1A1AA] hover:border-white/30 hover:text-[#F5F5F7]'
                }`}
              >
                {t.views[view.id]}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleUnderglow?.()}
            aria-pressed={underglow}
            className={`r-pill inline-flex items-center gap-1.5 border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              underglow
                ? 'border-[#F5F5F7]/60 bg-white/12 text-[#F5F5F7]'
                : 'border-white/14 text-[#A1A1AA] hover:border-white/30 hover:text-[#F5F5F7]'
            }`}
          >
            <Lightbulb
              size={14}
              weight={underglow ? 'fill' : 'regular'}
              aria-hidden="true"
            />
            <span>{t.underglow(underglow)}</span>
          </button>

          {!reduceMotion && (
            <button
              type="button"
              onClick={() => setAutoSpin((prev) => !prev)}
              aria-pressed={autoSpin}
              aria-label={t.turntableAria}
              className={`r-pill inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors ${
                autoSpin
                  ? 'border-[#F5F5F7]/50 bg-white/10 text-[#F5F5F7]'
                  : 'border-white/14 text-[#A1A1AA] hover:border-white/30 hover:text-[#F5F5F7]'
              }`}
            >
              <ArrowsClockwise size={13} weight="regular" aria-hidden="true" />
              <span className="hidden sm:inline">{t.turntable}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
