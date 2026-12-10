import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { formatNumber } from '../../data/schoolContent';

// Building footprint in scene units (matches room coordinates in schoolContent).
const SLAB_W = 7.6;
const SLAB_D = 5.0;
const SLAB_T = 0.14;
const FLOOR_GAP = 1.92;
const WALL_H = 0.72;
const WALL_T = 0.065;

export const SCENE_THEMES = {
  light: {
    background: '#F4F5F7',
    plinth: '#EAECEF',
    plinthEdge: '#D5D8E0',
    slab: '#FFFFFF',
    slabEdge: '#B8BEC9',
    wall: '#FFFFFF',
    corridor: '#ECEEF2',
    column: '#DFE3EA',
    furniture: '#E4E7EE',
    furnitureTop: '#F7F8FA',
    glass: '#D6E2EE',
    tree: '#DCE3DE',
    edge: '#9AA1AE',
    edgeSelected: '#0C0D10',
    sensor: '#FFFFFF',
    neutralPad: '#E5E7EB',
    shadowOpacity: 0.13,
    hemiSky: '#FFFFFF',
    hemiGround: '#D9DDE5',
    hemiIntensity: 2.05,
    keyIntensity: 1.55,
    fillIntensity: 0.45,
    status: { good: '#7ED3B2', warn: '#F2C572', crit: '#EF8B82' },
    statusEmissive: { good: '#10B981', warn: '#F59E0B', crit: '#EF4444' },
  },
  dark: {
    background: '#0F1115',
    plinth: '#181C24',
    plinthEdge: '#323846',
    slab: '#282E3A',
    slabEdge: '#4D566A',
    wall: '#343B49',
    corridor: '#1D212B',
    column: '#3D4556',
    furniture: '#465063',
    furnitureTop: '#5E6A82',
    glass: '#8DA4BE',
    tree: '#2D3A35',
    edge: '#646F84',
    edgeSelected: '#FFFFFF',
    sensor: '#F3F4F6',
    neutralPad: '#2A303B',
    shadowOpacity: 0.45,
    hemiSky: '#E6EEFA',
    hemiGround: '#181C24',
    hemiIntensity: 1.5,
    keyIntensity: 1.85,
    fillIntensity: 0.6,
    status: { good: '#34946F', warn: '#CA8A2A', crit: '#C94D46' },
    statusEmissive: { good: '#34D399', warn: '#FBBF24', crit: '#F87171' },
  },
};

const CAMERA_PRESETS = {
  iso: { radius: 14.9, polar: 0.94, azimuth: 0.62 },
  top: { radius: 15.6, polar: 0.34, azimuth: 0.08 },
  front: { radius: 14.8, polar: 1.16, azimuth: 0.02 },
};

const INTRO = { polar: 0.72, azimuth: 0.22, duration: 1400 };

function fitRadius(baseRadius, aspect) {
  return baseRadius * Math.max(1, 1.55 / Math.max(aspect, 0.58));
}

function easeOutCubic(t) {
  return 1 - (1 - t) ** 3;
}

function detectWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

function FallbackPlan({ rooms, activeFloor, selectedRoomId, onSelectRoom, lang, floorName }) {
  const floors = activeFloor === 'all' ? [2, 1] : [Number(activeFloor)];

  return (
    <div
      className={`grid h-full w-full items-center gap-5 overflow-y-auto px-5 pt-16 pb-6 sm:px-8 ${
        floors.length === 2 ? 'grid-cols-1 md:grid-cols-2' : 'mx-auto max-w-2xl grid-cols-1'
      }`}
    >
      {floors.map((floor) => (
        <figure key={floor} className="m-0 flex flex-col justify-center">
          <figcaption className="mb-2 flex items-center justify-between text-xs font-semibold text-ink-2">
            <span>{floorName[floor]}</span>
            <span className="tabular font-normal text-ink-3">
              {rooms.filter((r) => r.floor === floor).length} {lang === 'cs' ? 'místností' : 'rooms'}
            </span>
          </figcaption>
          <div
            className="relative w-full overflow-hidden rounded-[12px] border border-hairline-strong bg-surface p-2"
            style={{ aspectRatio: `${SLAB_W} / ${SLAB_D}` }}
          >
            {rooms
              .filter((room) => room.floor === floor)
              .map((room) => {
                const selected = room.id === selectedRoomId;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => onSelectRoom(room.id)}
                    aria-pressed={selected}
                    aria-label={`${room.name[lang]}, ${formatNumber(room.co2, lang)} ppm`}
                    className={`absolute flex flex-col items-start justify-between rounded-[6px] border p-2 text-left transition-colors ${
                      selected
                        ? 'border-ink ring-1 ring-ink'
                        : 'border-hairline-strong hover:border-control'
                    }`}
                    style={{
                      left: `${((room.x - room.w / 2 + SLAB_W / 2) / SLAB_W) * 100}%`,
                      top: `${((room.z - room.d / 2 + SLAB_D / 2) / SLAB_D) * 100}%`,
                      width: `${(room.w / SLAB_W) * 100}%`,
                      height: `${(room.d / SLAB_D) * 100}%`,
                      backgroundColor: `var(--status-${room.status.id}-soft)`,
                    }}
                  >
                    <span className="truncate text-xs font-semibold text-ink">{room.code}</span>
                    <span
                      className="tabular text-xs font-semibold"
                      style={{ color: `var(--status-${room.status.id})` }}
                    >
                      {formatNumber(room.co2, lang)}
                    </span>
                  </button>
                );
              })}
          </div>
        </figure>
      ))}
    </div>
  );
}

function populateRoomFurniture(THREE, room, group, deskMat, topMat) {
  const furnGroup = new THREE.Group();
  const yBase = 0.02;

  if (room.id === 'aula') {
    for (let row = 0; row < 3; row += 1) {
      const bench = new THREE.Mesh(
        new THREE.BoxGeometry(room.w - 1.5, 0.12 + row * 0.05, 0.24),
        deskMat
      );
      bench.position.set(0, yBase + (0.12 + row * 0.05) / 2, -0.35 + row * 0.42);
      bench.castShadow = true;
      bench.receiveShadow = true;
      furnGroup.add(bench);
    }
    const stage = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.14, 0.34), topMat);
    stage.position.set(0, yBase + 0.07, -0.62);
    furnGroup.add(stage);
  } else if (room.id === 'canteen') {
    [-0.65, 0.65].forEach((tx) => {
      [-0.36, 0.36].forEach((tz) => {
        const table = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.14, 0.34), topMat);
        table.position.set(tx, yBase + 0.07, tz);
        table.castShadow = true;
        table.receiveShadow = true;
        furnGroup.add(table);
      });
    });
  } else if (room.id === 'staff') {
    const conf = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.15, 0.62), topMat);
    conf.position.set(-0.2, yBase + 0.075, 0.05);
    conf.castShadow = true;
    conf.receiveShadow = true;
    furnGroup.add(conf);

    const credenza = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 1.1), deskMat);
    credenza.position.set(1.25, yBase + 0.14, 0);
    credenza.castShadow = true;
    furnGroup.add(credenza);
  } else {
    const deskGeo = new THREE.BoxGeometry(0.42, 0.13, 0.24);
    for (let c = 0; c < 3; c += 1) {
      for (let r = 0; r < 2; r += 1) {
        const dx = -0.56 + c * 0.56;
        const dz = -0.1 + r * 0.46;
        const desk = new THREE.Mesh(deskGeo, topMat);
        desk.position.set(dx, yBase + 0.065, dz);
        desk.castShadow = true;
        desk.receiveShadow = true;
        furnGroup.add(desk);
      }
    }
    const teacher = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.14, 0.24), deskMat);
    teacher.position.set(-0.42, yBase + 0.07, -0.56);
    teacher.castShadow = true;
    furnGroup.add(teacher);

    const board = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.28, 0.025), topMat);
    board.position.set(0.15, WALL_H * 0.56, -room.d / 2 + WALL_T + 0.015);
    furnGroup.add(board);
  }

  group.add(furnGroup);
}

export function SchoolTwin3D({
  rooms,
  activeFloor = 'all',
  cameraPreset = 'iso',
  selectedRoomId = null,
  onSelectRoom,
  scheme = 'light',
  lang = 'en',
  floorName,
  canvasLabel,
}) {
  const mountRef = useRef(null);
  const roomsRef = useRef(rooms);
  const floorRef = useRef(activeFloor);
  const selectedRef = useRef(selectedRoomId);
  const onSelectRef = useRef(onSelectRoom);
  const reduceMotion = useReducedMotion();
  const reduceRef = useRef(reduceMotion);
  const applyThemeRef = useRef(null);
  const invalidateRef = useRef(null);
  const presetJumpRef = useRef(null);
  const schemeRef = useRef(scheme);
  const prevPresetRef = useRef(cameraPreset);

  const [pins, setPins] = useState([]);
  const [webgl, setWebgl] = useState(() =>
    typeof document === 'undefined' ? false : detectWebGL()
  );

  roomsRef.current = rooms;
  floorRef.current = activeFloor;
  selectedRef.current = selectedRoomId;
  onSelectRef.current = onSelectRoom;
  reduceRef.current = reduceMotion;
  schemeRef.current = scheme;

  useEffect(() => {
    applyThemeRef.current?.(scheme);
    invalidateRef.current?.();
  }, [scheme]);

  useEffect(() => {
    invalidateRef.current?.();
  }, [rooms, activeFloor, selectedRoomId]);

  useEffect(() => {
    if (prevPresetRef.current !== cameraPreset) {
      prevPresetRef.current = cameraPreset;
      presetJumpRef.current?.(cameraPreset);
    }
  }, [cameraPreset]);

  useEffect(() => {
    if (!webgl) return undefined;
    const container = mountRef.current;
    if (!container) return undefined;

    let disposed = false;
    let rafId = 0;
    let teardown = null;

    async function init() {
      const [THREE, { OrbitControls }] = await Promise.all([
        import('three'),
        import('three/examples/jsm/controls/OrbitControls.js'),
      ]);
      if (disposed || !mountRef.current) return;

      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(25, width / height, 0.1, 90);
      const target = new THREE.Vector3(0, 1.0, 0);

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.04;
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.cursor = 'grab';
      renderer.domElement.setAttribute('aria-hidden', 'true');
      container.appendChild(renderer.domElement);

      const hemi = new THREE.HemisphereLight('#FFFFFF', '#D9DDE5', 2);
      scene.add(hemi);

      const key = new THREE.DirectionalLight('#FFFDF9', 1.55);
      key.position.set(-7, 14, 9);
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.camera.left = -8;
      key.shadow.camera.right = 8;
      key.shadow.camera.top = 8;
      key.shadow.camera.bottom = -8;
      key.shadow.camera.near = 1;
      key.shadow.camera.far = 34;
      key.shadow.bias = -0.0004;
      key.shadow.normalBias = 0.025;
      scene.add(key);

      const fill = new THREE.DirectionalLight('#DCE8FA', 0.45);
      fill.position.set(9, 6, -7);
      scene.add(fill);

      const groundMat = new THREE.ShadowMaterial({ opacity: 0.12 });
      const ground = new THREE.Mesh(new THREE.PlaneGeometry(44, 44), groundMat);
      ground.rotation.x = -Math.PI / 2;
      ground.position.y = -0.18;
      ground.receiveShadow = true;
      scene.add(ground);

      const mats = {
        plinth: new THREE.MeshStandardMaterial({ roughness: 0.94, metalness: 0 }),
        plinthEdge: new THREE.LineBasicMaterial({ transparent: true, opacity: 0.65 }),
        slab: new THREE.MeshStandardMaterial({ roughness: 0.88, metalness: 0 }),
        wall: new THREE.MeshStandardMaterial({ roughness: 0.86, metalness: 0 }),
        corridor: new THREE.MeshStandardMaterial({ roughness: 0.98, metalness: 0 }),
        column: new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0.04 }),
        furniture: new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0 }),
        furnitureTop: new THREE.MeshStandardMaterial({ roughness: 0.82, metalness: 0 }),
        glass: new THREE.MeshPhysicalMaterial({
          roughness: 0.15,
          metalness: 0.05,
          transparent: true,
          opacity: 0.2,
          depthWrite: false,
        }),
        tree: new THREE.MeshStandardMaterial({ roughness: 0.92, metalness: 0 }),
        sensor: new THREE.MeshStandardMaterial({ roughness: 0.45, metalness: 0 }),
        slabEdge: new THREE.LineBasicMaterial({ transparent: true, opacity: 0.62 }),
        hit: new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }),
      };

      const building = new THREE.Group();
      scene.add(building);

      const plinthGeo = new THREE.BoxGeometry(SLAB_W + 1.5, 0.16, SLAB_D + 1.5);
      const plinth = new THREE.Mesh(plinthGeo, mats.plinth);
      plinth.position.y = -0.1;
      plinth.receiveShadow = true;
      plinth.castShadow = true;
      building.add(plinth);

      const plinthEdge = new THREE.LineSegments(new THREE.EdgesGeometry(plinthGeo), mats.plinthEdge);
      plinthEdge.position.y = -0.1;
      building.add(plinthEdge);

      const entryPad = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.06, 0.72), mats.slab);
      entryPad.position.set(0, -0.01, SLAB_D / 2 + 0.34);
      entryPad.receiveShadow = true;
      entryPad.castShadow = true;
      building.add(entryPad);

      const treeCrownGeo = new THREE.CylinderGeometry(0.02, 0.26, 0.68, 12);
      const treeTrunkGeo = new THREE.CylinderGeometry(0.035, 0.045, 0.22, 8);
      [
        [-SLAB_W / 2 - 0.45, SLAB_D / 2 + 0.12],
        [-SLAB_W / 2 - 0.32, SLAB_D / 2 - 0.62],
        [SLAB_W / 2 + 0.44, SLAB_D / 2 + 0.08],
      ].forEach(([tx, tz]) => {
        const trunk = new THREE.Mesh(treeTrunkGeo, mats.column);
        trunk.position.set(tx, 0.08, tz);
        trunk.castShadow = true;
        building.add(trunk);

        const crown = new THREE.Mesh(treeCrownGeo, mats.tree);
        crown.position.set(tx, 0.48, tz);
        crown.castShadow = true;
        crown.receiveShadow = true;
        building.add(crown);
      });

      const floorGroups = { 1: new THREE.Group(), 2: new THREE.Group() };
      floorGroups[2].position.y = FLOOR_GAP;
      building.add(floorGroups[1], floorGroups[2]);

      const slabGeo = new THREE.BoxGeometry(SLAB_W, SLAB_T, SLAB_D);
      const slabEdgeGeo = new THREE.EdgesGeometry(slabGeo);
      const corridorGeo = new THREE.BoxGeometry(SLAB_W - 0.4, 0.015, 0.62);
      const columnGeo = new THREE.BoxGeometry(0.11, FLOOR_GAP - SLAB_T, 0.11);
      const mullionGeo = new THREE.BoxGeometry(0.04, WALL_H, 0.04);

      [1, 2].forEach((floor) => {
        const slab = new THREE.Mesh(slabGeo, mats.slab);
        slab.position.y = SLAB_T / 2;
        slab.castShadow = true;
        slab.receiveShadow = true;
        floorGroups[floor].add(slab);

        const edge = new THREE.LineSegments(slabEdgeGeo, mats.slabEdge);
        edge.position.y = SLAB_T / 2;
        floorGroups[floor].add(edge);

        const corridor = new THREE.Mesh(corridorGeo, mats.corridor);
        corridor.position.set(0, SLAB_T + 0.008, 0.02);
        corridor.receiveShadow = true;
        floorGroups[floor].add(corridor);

        const glassPaneGeo = new THREE.BoxGeometry(SLAB_W - 0.24, WALL_H * 0.92, 0.02);
        [-SLAB_D / 2 + 0.04, SLAB_D / 2 - 0.04].forEach((gz) => {
          const pane = new THREE.Mesh(glassPaneGeo, mats.glass);
          pane.position.set(0, SLAB_T + WALL_H * 0.46, gz);
          floorGroups[floor].add(pane);

          for (let mx = -3.2; mx <= 3.21; mx += 1.6) {
            const m = new THREE.Mesh(mullionGeo, mats.column);
            m.position.set(mx, SLAB_T + WALL_H / 2, gz);
            floorGroups[floor].add(m);
          }
        });
      });

      const stairGroup = new THREE.Group();
      for (let s = 0; s < 9; s += 1) {
        const step = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.07, 0.18), mats.slab);
        step.position.set(-3.18, SLAB_T + 0.12 + s * 0.185, -0.18 + s * 0.055);
        step.castShadow = true;
        step.receiveShadow = true;
        stairGroup.add(step);
      }
      floorGroups[1].add(stairGroup);

      const columns = new THREE.Group();
      floorGroups[1].add(columns);
      [
        [-SLAB_W / 2 + 0.14, -SLAB_D / 2 + 0.14],
        [0, -SLAB_D / 2 + 0.14],
        [SLAB_W / 2 - 0.14, -SLAB_D / 2 + 0.14],
        [-SLAB_W / 2 + 0.14, SLAB_D / 2 - 0.14],
        [0, SLAB_D / 2 - 0.14],
        [SLAB_W / 2 - 0.14, SLAB_D / 2 - 0.14],
      ].forEach(([x, z]) => {
        const column = new THREE.Mesh(columnGeo, mats.column);
        column.position.set(x, SLAB_T + (FLOOR_GAP - SLAB_T) / 2, z);
        column.castShadow = true;
        columns.add(column);
      });

      const roofRimGeo = new THREE.BoxGeometry(SLAB_W + 0.08, 0.08, SLAB_D + 0.08);
      const roofRim = new THREE.LineSegments(new THREE.EdgesGeometry(roofRimGeo), mats.slabEdge);
      roofRim.position.y = WALL_H + SLAB_T + 0.14;
      floorGroups[2].add(roofRim);

      const roomVisuals = new Map();
      const hitMeshes = [];
      const sensorGeo = new THREE.BoxGeometry(0.14, 0.14, 0.05);
      const ledGeo = new THREE.BoxGeometry(0.055, 0.025, 0.02);

      roomsRef.current.forEach((room) => {
        const group = new THREE.Group();
        group.position.set(room.x, SLAB_T, room.z);
        floorGroups[room.floor].add(group);

        const padMat = new THREE.MeshStandardMaterial({
          roughness: 0.88,
          metalness: 0,
          emissive: new THREE.Color('#000000'),
          emissiveIntensity: 0.09,
        });
        const pad = new THREE.Mesh(
          new THREE.BoxGeometry(room.w - 0.08, 0.018, room.d - 0.08),
          padMat
        );
        pad.position.y = 0.009;
        pad.receiveShadow = true;
        group.add(pad);

        const facesCorridorSouth = room.z < 0;
        const doorwayW = 0.44;
        const sideWallHalf = (room.w - doorwayW) / 2;

        const wallSpecs = [
          [WALL_T, room.d, -room.w / 2 + WALL_T / 2, 0],
          [WALL_T, room.d, room.w / 2 - WALL_T / 2, 0],
        ];
        if (facesCorridorSouth) {
          wallSpecs.push([room.w, WALL_T, 0, -room.d / 2 + WALL_T / 2]);
          wallSpecs.push([sideWallHalf, WALL_T, -room.w / 2 + sideWallHalf / 2, room.d / 2 - WALL_T / 2]);
          wallSpecs.push([sideWallHalf, WALL_T, room.w / 2 - sideWallHalf / 2, room.d / 2 - WALL_T / 2]);
        } else {
          wallSpecs.push([room.w, WALL_T, 0, room.d / 2 - WALL_T / 2]);
          wallSpecs.push([sideWallHalf, WALL_T, -room.w / 2 + sideWallHalf / 2, -room.d / 2 + WALL_T / 2]);
          wallSpecs.push([sideWallHalf, WALL_T, room.w / 2 - sideWallHalf / 2, -room.d / 2 + WALL_T / 2]);
        }

        wallSpecs.forEach(([w, d, x, z]) => {
          const wall = new THREE.Mesh(new THREE.BoxGeometry(w, WALL_H, d), mats.wall);
          wall.position.set(x, WALL_H / 2, z);
          wall.castShadow = true;
          wall.receiveShadow = true;
          group.add(wall);
        });

        populateRoomFurniture(THREE, room, group, mats.furniture, mats.furnitureTop);

        const outlineMat = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.48 });
        const outline = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(room.w, WALL_H, room.d)),
          outlineMat
        );
        outline.position.y = WALL_H / 2;
        group.add(outline);

        const sensorZ = facesCorridorSouth
          ? -room.d / 2 + WALL_T + 0.03
          : room.d / 2 - WALL_T - 0.03;
        const sensor = new THREE.Mesh(sensorGeo, mats.sensor);
        sensor.position.set(-room.w / 2 + 0.34, WALL_H * 0.62, sensorZ);
        sensor.castShadow = true;
        group.add(sensor);

        const ledMat = new THREE.MeshBasicMaterial({ color: '#10B981' });
        const led = new THREE.Mesh(ledGeo, ledMat);
        led.position.set(
          -room.w / 2 + 0.34,
          WALL_H * 0.62,
          sensorZ + (facesCorridorSouth ? 0.03 : -0.03)
        );
        group.add(led);

        const hit = new THREE.Mesh(new THREE.BoxGeometry(room.w, WALL_H + 0.15, room.d), mats.hit);
        hit.position.y = (WALL_H + 0.15) / 2;
        hit.userData = { roomId: room.id, floor: room.floor };
        group.add(hit);
        hitMeshes.push(hit);

        roomVisuals.set(room.id, { padMat, outlineMat, ledMat, floor: room.floor, group });
      });

      let palette = SCENE_THEMES[schemeRef.current] || SCENE_THEMES.light;
      const tmpColor = new THREE.Color();
      const tmpEmissive = new THREE.Color();

      function applyTheme(nextScheme) {
        palette = SCENE_THEMES[nextScheme] || SCENE_THEMES.light;
        scene.background = new THREE.Color(palette.background);
        mats.plinth.color.set(palette.plinth);
        mats.plinthEdge.color.set(palette.plinthEdge);
        mats.slab.color.set(palette.slab);
        mats.wall.color.set(palette.wall);
        mats.corridor.color.set(palette.corridor);
        mats.column.color.set(palette.column);
        mats.furniture.color.set(palette.furniture);
        mats.furnitureTop.color.set(palette.furnitureTop);
        mats.glass.color.set(palette.glass);
        mats.tree.color.set(palette.tree);
        mats.sensor.color.set(palette.sensor);
        mats.slabEdge.color.set(palette.slabEdge);
        groundMat.opacity = palette.shadowOpacity;
        hemi.color.set(palette.hemiSky);
        hemi.groundColor.set(palette.hemiGround);
        hemi.intensity = palette.hemiIntensity;
        key.intensity = palette.keyIntensity;
        fill.intensity = palette.fillIntensity;
        roomVisuals.forEach((vis, id) => {
          const room = roomsRef.current.find((r) => r.id === id);
          if (room) {
            vis.padMat.color.set(palette.status[room.status.id]);
            vis.padMat.emissive.set(palette.statusEmissive[room.status.id]);
            vis.ledMat.color.set(palette.statusEmissive[room.status.id]);
          }
        });
      }
      applyTheme(schemeRef.current);
      applyThemeRef.current = applyTheme;

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.enablePan = false;
      controls.enableZoom = false;
      controls.rotateSpeed = 0.62;
      controls.minPolarAngle = 0.28;
      controls.maxPolarAngle = 1.28;
      controls.target.copy(target);
      renderer.domElement.style.touchAction = 'pan-y';

      let targetSpherical = null;
      const initRadius = fitRadius(CAMERA_PRESETS.iso.radius, width / height);
      const restSpherical = new THREE.Spherical(
        initRadius,
        CAMERA_PRESETS.iso.polar,
        CAMERA_PRESETS.iso.azimuth
      );
      const startSpherical = new THREE.Spherical(initRadius * 1.06, INTRO.polar, INTRO.azimuth);
      const curSpherical = new THREE.Spherical();
      let introStart = reduceRef.current ? null : performance.now();
      camera.position.setFromSpherical(reduceRef.current ? restSpherical : startSpherical).add(target);
      controls.update();

      presetJumpRef.current = (presetId) => {
        const preset = CAMERA_PRESETS[presetId] || CAMERA_PRESETS.iso;
        const w = Math.max(1, container.clientWidth);
        const h = Math.max(1, container.clientHeight);
        introStart = null;
        targetSpherical = new THREE.Spherical(
          fitRadius(preset.radius, w / h),
          preset.polar,
          preset.azimuth
        );
        invalidate();
      };

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      let down = { x: 0, y: 0 };

      function roomAt(clientX, clientY) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const floor = floorRef.current;
        const candidates = hitMeshes.filter(
          (mesh) => floor === 'all' || mesh.userData.floor === Number(floor)
        );
        const hits = raycaster.intersectObjects(candidates, false);
        return hits.length ? hits[0].object.userData.roomId : null;
      }

      const onPointerDown = (event) => {
        down = { x: event.clientX, y: event.clientY };
      };
      const onPointerUp = (event) => {
        if (Math.hypot(event.clientX - down.x, event.clientY - down.y) > 5) return;
        const id = roomAt(event.clientX, event.clientY);
        if (id) onSelectRef.current?.(id);
      };
      const onPointerMove = (event) => {
        if (event.buttons) return;
        renderer.domElement.style.cursor = roomAt(event.clientX, event.clientY) ? 'pointer' : 'grab';
      };
      const onControlStart = () => {
        introStart = null;
        targetSpherical = null;
      };

      renderer.domElement.addEventListener('pointerdown', onPointerDown);
      renderer.domElement.addEventListener('pointerup', onPointerUp);
      renderer.domElement.addEventListener('pointermove', onPointerMove);
      controls.addEventListener('start', onControlStart);

      const lookTarget = new THREE.Vector3();
      const pinVec = new THREE.Vector3();
      let visible = true;
      let pending = false;
      let lastPinSync = 0;

      function syncPins(force = false) {
        const now = performance.now();
        if (!force && now - lastPinSync < 64) return;
        lastPinSync = now;
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (!w || !h) return;

        const floor = floorRef.current;
        const selected = selectedRef.current;
        const nextPins = [];

        roomsRef.current.forEach((room) => {
          const vis = roomVisuals.get(room.id);
          if (!vis) return;
          if (floor !== 'all' && room.floor !== Number(floor)) return;
          const showInAll =
            room.floor === 2 || room.id === selected || room.id === 'pc' || room.co2 > 1500;
          if (floor === 'all' && !showInAll) return;

          pinVec.set(0, WALL_H + 0.14, 0);
          vis.group.localToWorld(pinVec);
          pinVec.project(camera);

          if (pinVec.z < -1 || pinVec.z > 1) return;
          const x = (pinVec.x * 0.5 + 0.5) * w;
          const y = (-pinVec.y * 0.5 + 0.5) * h;

          if (x < 40 || x > w - 40 || y < 56 || y > h - 20) return;

          nextPins.push({
            id: room.id,
            x: Math.round(x),
            y: Math.round(y),
          });
        });

        setPins((prev) => {
          if (
            prev.length === nextPins.length &&
            prev.every(
              (p, i) =>
                p.id === nextPins[i].id &&
                p.x === nextPins[i].x &&
                p.y === nextPins[i].y
            )
          ) {
            return prev;
          }
          return nextPins;
        });
      }

      function invalidate() {
        if (pending || !visible) return;
        pending = true;
        rafId = requestAnimationFrame(frame);
      }

      function frame(now) {
        pending = false;
        const floor = floorRef.current;
        const selected = selectedRef.current;
        const instant = reduceRef.current;
        const ease = instant ? 1 : 0.12;
        let active = false;

        const upperY = floor === 1 ? FLOOR_GAP + 3.4 : FLOOR_GAP;
        const dy = upperY - floorGroups[2].position.y;
        if (Math.abs(dy) > 0.002) {
          floorGroups[2].position.y += dy * ease;
          active = true;
        } else {
          floorGroups[2].position.y = upperY;
        }
        floorGroups[2].visible = floorGroups[2].position.y < FLOOR_GAP + 2.8;
        columns.visible = floorGroups[2].position.y < FLOOR_GAP + 0.55;
        stairGroup.visible = floorGroups[2].position.y < FLOOR_GAP + 0.55;

        lookTarget.set(0, floor === 1 ? 0.36 : floor === 2 ? FLOOR_GAP + 0.32 : 1.0, 0);
        if (controls.target.distanceToSquared(lookTarget) > 1e-6) {
          controls.target.lerp(lookTarget, ease);
          active = true;
        }

        if (introStart !== null) {
          const t = Math.min(1, (now - introStart) / INTRO.duration);
          const e = easeOutCubic(t);
          curSpherical.set(
            startSpherical.radius + (restSpherical.radius - startSpherical.radius) * e,
            startSpherical.phi + (restSpherical.phi - startSpherical.phi) * e,
            startSpherical.theta + (restSpherical.theta - startSpherical.theta) * e
          );
          camera.position.setFromSpherical(curSpherical).add(controls.target);
          if (t >= 1) introStart = null;
          active = true;
        } else if (targetSpherical) {
          curSpherical.setFromVector3(camera.position.clone().sub(controls.target));
          curSpherical.radius += (targetSpherical.radius - curSpherical.radius) * ease;
          curSpherical.phi += (targetSpherical.phi - curSpherical.phi) * ease;
          curSpherical.theta += (targetSpherical.theta - curSpherical.theta) * ease;
          camera.position.setFromSpherical(curSpherical).add(controls.target);
          if (
            Math.abs(curSpherical.radius - targetSpherical.radius) < 0.03 &&
            Math.abs(curSpherical.phi - targetSpherical.phi) < 0.006 &&
            Math.abs(curSpherical.theta - targetSpherical.theta) < 0.006
          ) {
            targetSpherical = null;
          } else {
            active = true;
          }
        }

        roomsRef.current.forEach((room) => {
          const vis = roomVisuals.get(room.id);
          if (!vis) return;
          const isSelected = room.id === selected;
          const dimmed = floor !== 'all' && room.floor !== Number(floor);
          tmpColor.set(dimmed ? palette.neutralPad : palette.status[room.status.id]);
          tmpEmissive.set(palette.statusEmissive[room.status.id]);

          const c = vis.padMat.color;
          const diff =
            Math.abs(c.r - tmpColor.r) +
            Math.abs(c.g - tmpColor.g) +
            Math.abs(c.b - tmpColor.b);
          if (diff > 0.003 && !instant) {
            c.lerp(tmpColor, 0.22);
            active = true;
          } else {
            c.copy(tmpColor);
          }

          vis.padMat.emissive.copy(tmpEmissive);
          vis.padMat.emissiveIntensity = dimmed ? 0 : isSelected ? 0.24 : 0.1;
          vis.ledMat.color.copy(tmpEmissive);
          vis.outlineMat.color.set(isSelected ? palette.edgeSelected : palette.edge);
          vis.outlineMat.opacity = dimmed ? 0.14 : isSelected ? 1 : 0.45;
        });

        if (controls.update()) active = true;
        scene.updateMatrixWorld();
        renderer.render(scene, camera);
        syncPins(true);
        if (active) invalidate();
      }

      controls.addEventListener('change', invalidate);
      invalidateRef.current = invalidate;
      invalidate();

      const io =
        typeof IntersectionObserver !== 'undefined'
          ? new IntersectionObserver(([entry]) => {
              visible = entry.isIntersecting;
              if (visible) {
                invalidate();
              } else {
                cancelAnimationFrame(rafId);
                pending = false;
              }
            })
          : null;
      io?.observe(container);

      const ro =
        typeof ResizeObserver !== 'undefined'
          ? new ResizeObserver(() => {
              const w = Math.max(1, container.clientWidth);
              const h = Math.max(1, container.clientHeight);
              camera.aspect = w / h;
              camera.updateProjectionMatrix();
              renderer.setSize(w, h);
              const nextR = fitRadius(CAMERA_PRESETS.iso.radius, w / h);
              restSpherical.radius = nextR;
              startSpherical.radius = nextR * 1.06;
              if (introStart === null && !targetSpherical) {
                camera.position.sub(controls.target).setLength(nextR).add(controls.target);
              }
              invalidate();
            })
          : null;
      ro?.observe(container);

      teardown = () => {
        visible = false;
        invalidateRef.current = null;
        presetJumpRef.current = null;
        controls.removeEventListener('change', invalidate);
        cancelAnimationFrame(rafId);
        io?.disconnect();
        ro?.disconnect();
        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        renderer.domElement.removeEventListener('pointerup', onPointerUp);
        renderer.domElement.removeEventListener('pointermove', onPointerMove);
        controls.removeEventListener('start', onControlStart);
        controls.dispose();
        scene.traverse((obj) => {
          obj.geometry?.dispose?.();
          if (obj.material && obj.material !== groundMat) obj.material.dispose?.();
        });
        groundMat.dispose();
        renderer.dispose();
        renderer.domElement.remove();
        applyThemeRef.current = null;
      };
    }

    init().catch(() => {
      if (!disposed) setWebgl(false);
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      teardown?.();
    };
  }, [webgl]);

  return (
    <div className="twin-stage relative h-full w-full overflow-hidden bg-muted">
      <div
        ref={mountRef}
        role={webgl ? 'img' : 'group'}
        aria-label={canvasLabel}
        className="h-full w-full"
      >
        {!webgl && (
          <FallbackPlan
            rooms={rooms}
            activeFloor={activeFloor}
            selectedRoomId={selectedRoomId}
            onSelectRoom={onSelectRoom}
            lang={lang}
            floorName={floorName}
          />
        )}
      </div>

      {/* Live 3D-projected clickable classroom pins (data always read live from rooms prop) */}
      {webgl && pins.length > 0 && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {pins.map((pin) => {
            const room = rooms.find((r) => r.id === pin.id);
            if (!room) return null;
            const selected = room.id === selectedRoomId;
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => onSelectRoom?.(room.id)}
                aria-label={`${room.name[lang]}, ${formatNumber(room.co2, lang)} ppm`}
                aria-pressed={selected}
                style={{
                  transform: `translate3d(${pin.x}px, ${pin.y}px, 0) translate(-50%, -100%)`,
                }}
                className={`pointer-events-auto absolute top-0 left-0 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold shadow-sm backdrop-blur-md transition-[border-color,background-color] ${
                  selected
                    ? 'z-20 border-ink bg-action text-action-ink'
                    : 'z-10 border-hairline-strong bg-surface/92 text-ink hover:border-control'
                }`}
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{
                    backgroundColor: selected
                      ? 'currentColor'
                      : `var(--status-${room.status.id})`,
                  }}
                />
                <span>{room.code}</span>
                <span
                  className={`tabular font-mono text-[10.5px] ${
                    selected ? 'opacity-90' : 'text-ink-2'
                  }`}
                >
                  {formatNumber(room.co2, lang)}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
