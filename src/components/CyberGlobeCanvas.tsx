import { useEffect, useRef, useState } from 'react';

interface CyberGlobeCanvasProps {
  /** Fires once, after the intro rotation ends (or immediately if it cannot run). */
  onIntroComplete?: () => void;
  /** Skips all motion and renders a still globe. */
  reducedMotion?: boolean;
}

const SPIN_DURATION = 4000; // ms
const LOAD_TIMEOUT = 5000; // ms before the page stops waiting for the globe
const IDLE_SPEED = 0.025; // radians per second after the intro (0 = stop)
const FOCUS_LAT = 18; // latitude and longitude facing the visitor when the spin ends
const FOCUS_LON = 78;

// Cities used as network nodes: [lat, lon]
const CITIES: [number, number][] = [
  [12.97, 77.59], // Bengaluru
  [28.61, 77.21], // Delhi
  [25.2, 55.27], // Dubai
  [1.35, 103.82], // Singapore
  [51.5, -0.12], // London
  [50.11, 8.68], // Frankfurt
  [40.71, -74.0], // New York
  [37.77, -122.42], // San Francisco
  [35.68, 139.69], // Tokyo
  [-33.87, 151.21], // Sydney
  [-23.55, -46.63], // Sao Paulo
  [-1.29, 36.82], // Nairobi
];

const LINKS: [number, number][] = [
  [0, 1], [0, 2], [0, 3], [0, 5], [1, 8], [2, 4], [2, 11], [3, 9],
  [3, 8], [4, 6], [5, 6], [6, 7], [7, 8], [6, 10], [10, 11],
];

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function CyberGlobeCanvas({ onIntroComplete, reducedMotion = false }: CyberGlobeCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const completeRef = useRef(onIntroComplete);
  const [ready, setReady] = useState(false);

  completeRef.current = onIntroComplete;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let completed = false;
    let cleanupScene: (() => void) | undefined;

    const complete = () => {
      if (completed || disposed) return;
      completed = true;
      completeRef.current?.();
    };

    const loadTimer = window.setTimeout(complete, LOAD_TIMEOUT);

    const start = async () => {
      // Loaded on demand so three.js does not block first paint
      const [THREE, topo, atlas] = await Promise.all([
        import('three'),
        import('topojson-client'),
        import('world-atlas/land-50m.json'),
      ]);
      if (disposed) return;
      window.clearTimeout(loadTimer);

      const isMobile = window.matchMedia('(max-width: 768px)').matches;

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
      renderer.domElement.style.display = 'block';
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 20);
      camera.position.z = 4.45;

      const disposables: { dispose: () => void }[] = [];
      const track = <T extends { dispose: () => void }>(item: T): T => {
        disposables.push(item);
        return item;
      };

      // ---------- Earth texture (continents drawn from vector data) ----------
      const texW = isMobile ? 1024 : 2048;
      const texH = texW / 2;
      const mapCanvas = document.createElement('canvas');
      mapCanvas.width = texW;
      mapCanvas.height = texH;
      const ctx = mapCanvas.getContext('2d')!;

      ctx.fillStyle = '#041531';
      ctx.fillRect(0, 0, texW, texH);

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
      ctx.lineWidth = 1;
      for (let lon = 0; lon <= 360; lon += 20) {
        ctx.beginPath();
        ctx.moveTo((lon / 360) * texW, 0);
        ctx.lineTo((lon / 360) * texW, texH);
        ctx.stroke();
      }
      for (let lat = 0; lat <= 180; lat += 20) {
        ctx.beginPath();
        ctx.moveTo(0, (lat / 180) * texH);
        ctx.lineTo(texW, (lat / 180) * texH);
        ctx.stroke();
      }

      const source = ((atlas as any).default ?? atlas) as any;
      const land = topo.feature(source, source.objects.land) as any;
      const features = land.type === 'FeatureCollection' ? land.features : [land];

      ctx.beginPath();
      for (const item of features) {
        const { type, coordinates } = item.geometry;
        const polygons = type === 'Polygon' ? [coordinates] : coordinates;
        for (const polygon of polygons) {
          for (const ring of polygon) {
            let previousX = 0;
            ring.forEach(([lon, lat]: [number, number], i: number) => {
              const x = ((lon + 180) / 360) * texW;
              const y = ((90 - lat) / 180) * texH;
              // Break the path where a ring wraps around the date line
              if (i === 0 || Math.abs(x - previousX) > texW / 2) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
              previousX = x;
            });
          }
        }
      }
      ctx.fillStyle = '#0b5c8c';
      ctx.fill('evenodd');
      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = texW / 1100;
      ctx.stroke();

      const texture = track(new THREE.CanvasTexture(mapCanvas));
      texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

      // ---------- Globe ----------
      const tilt = new THREE.Group();
      tilt.rotation.x = THREE.MathUtils.degToRad(FOCUS_LAT);
      const spin = new THREE.Group();
      tilt.add(spin);
      scene.add(tilt);

      const vertexShader = `
        varying vec2 vUv;
        varying vec3 vNormal;
        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `;

      const earth = new THREE.Mesh(
        track(new THREE.SphereGeometry(1, 96, 64)),
        track(
          new THREE.ShaderMaterial({
            uniforms: { map: { value: texture } },
            vertexShader,
            fragmentShader: `
              uniform sampler2D map;
              varying vec2 vUv;
              varying vec3 vNormal;
              void main() {
                vec3 base = texture2D(map, vUv).rgb;
                float light = 0.55 + 0.65 * max(dot(vNormal, normalize(vec3(-0.5, 0.45, 0.75))), 0.0);
                float rim = pow(1.0 - max(vNormal.z, 0.0), 2.6);
                gl_FragColor = vec4(base * light + vec3(0.13, 0.65, 0.95) * rim, 0.96);
              }
            `,
            transparent: true,
          })
        )
      );
      spin.add(earth);

      // ---------- Atmosphere ----------
      const atmosphere = new THREE.Mesh(
        track(new THREE.SphereGeometry(1.18, 64, 48)),
        track(
          new THREE.ShaderMaterial({
            vertexShader,
            fragmentShader: `
              varying vec3 vNormal;
              void main() {
                float glow = pow(clamp(-vNormal.z / 0.53, 0.0, 1.0), 2.4);
                gl_FragColor = vec4(0.16, 0.66, 1.0, glow * 0.75);
              }
            `,
            side: THREE.BackSide,
            blending: THREE.AdditiveBlending,
            transparent: true,
            depthWrite: false,
          })
        )
      );
      scene.add(atmosphere);

      // ---------- Network nodes, arcs and data packets ----------
      const toVector = ([lat, lon]: [number, number], r: number) => {
        const phi = THREE.MathUtils.degToRad(lon + 180);
        const theta = THREE.MathUtils.degToRad(90 - lat);
        return new THREE.Vector3(
          -r * Math.cos(phi) * Math.sin(theta),
          r * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta)
        );
      };

      const nodeGeometry = track(new THREE.SphereGeometry(0.014, 12, 12));
      const nodeMaterial = track(new THREE.MeshBasicMaterial({ color: 0xbaf3ff }));
      CITIES.forEach((city) => {
        const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
        node.position.copy(toVector(city, 1.006));
        spin.add(node);
      });

      const arcMaterial = track(
        new THREE.MeshBasicMaterial({
          color: 0x22d3ee,
          transparent: true,
          opacity: 0.6,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      const packetGeometry = track(new THREE.SphereGeometry(0.012, 10, 10));
      const packetMaterial = track(new THREE.MeshBasicMaterial({ color: 0xffc24d }));

      const packets = LINKS.map(([a, b], index) => {
        const from = toVector(CITIES[a], 1);
        const to = toVector(CITIES[b], 1);
        const angle = from.angleTo(to);
        const points = Array.from({ length: 41 }, (_, i) => {
          const t = i / 40;
          // Great-circle path, lifted in the middle
          return new THREE.Vector3()
            .addScaledVector(from, Math.sin((1 - t) * angle) / Math.sin(angle))
            .addScaledVector(to, Math.sin(t * angle) / Math.sin(angle))
            .multiplyScalar(1.006 + Math.sin(Math.PI * t) * angle * 0.11);
        });
        const curve = new THREE.CatmullRomCurve3(points);
        spin.add(new THREE.Mesh(track(new THREE.TubeGeometry(curve, 48, 0.0028, 6)), arcMaterial));

        const mesh = new THREE.Mesh(packetGeometry, packetMaterial);
        spin.add(mesh);
        return { mesh, curve, offset: (index * 0.37) % 1 };
      });

      // ---------- Golden particles ----------
      const dot = document.createElement('canvas');
      dot.width = dot.height = 64;
      const dotCtx = dot.getContext('2d')!;
      const gradient = dotCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, 'rgba(255, 236, 170, 1)');
      gradient.addColorStop(0.35, 'rgba(251, 191, 36, 0.7)');
      gradient.addColorStop(1, 'rgba(251, 191, 36, 0)');
      dotCtx.fillStyle = gradient;
      dotCtx.fillRect(0, 0, 64, 64);

      const count = isMobile ? 110 : 240;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const v = new THREE.Vector3()
          .randomDirection()
          .multiplyScalar(1.08 + Math.random() * 0.3);
        positions.set([v.x, v.y * 0.8, v.z], i * 3);
      }
      const particleGeometry = track(new THREE.BufferGeometry());
      particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const particles = new THREE.Points(
        particleGeometry,
        track(
          new THREE.PointsMaterial({
            map: track(new THREE.CanvasTexture(dot)),
            size: 0.04,
            transparent: true,
            opacity: 0.85,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        )
      );
      scene.add(particles);

      // ---------- Animation ----------
      const endAngle = -THREE.MathUtils.degToRad(FOCUS_LON + 90);
      // If the page already gave up waiting, do not spin underneath the text
      const skipSpin = reducedMotion || completed;
      let elapsed = skipSpin ? SPIN_DURATION : 0;
      let idleAngle = 0;
      let clock = 0;
      let last: number | null = null;
      let frame = 0;
      let onScreen = true;

      const draw = () => {
        const progress = Math.min(elapsed / SPIN_DURATION, 1);
        spin.rotation.y = endAngle - Math.PI * 2 * (1 - easeInOutCubic(progress)) + idleAngle;
        particles.rotation.y = clock * 0.00005;
        packets.forEach(({ mesh, curve, offset }) => {
          mesh.position.copy(curve.getPointAt((clock * 0.00022 + offset) % 1));
        });
        renderer.render(scene, camera);
      };

      const tick = (now: number) => {
        const delta = last === null ? 0 : Math.min(now - last, 50);
        last = now;
        clock += delta;
        if (elapsed < SPIN_DURATION) {
          elapsed += delta;
        } else {
          // Ramp the idle drift up gently after the eased stop
          const ramp = Math.min((clock - (skipSpin ? 0 : SPIN_DURATION)) / 2000, 1);
          idleAngle += (IDLE_SPEED * Math.max(ramp, 0) * delta) / 1000;
        }
        draw();
        if (elapsed >= SPIN_DURATION) complete();
        frame = requestAnimationFrame(tick);
      };

      const syncLoop = () => {
        cancelAnimationFrame(frame);
        last = null;
        if (!reducedMotion && onScreen && !document.hidden) {
          frame = requestAnimationFrame(tick);
        }
      };

      const resize = () => {
        const size = mount.clientWidth;
        renderer.setSize(size, size);
        draw();
      };

      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(mount);
      const visibilityObserver = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        syncLoop();
      });
      visibilityObserver.observe(mount);
      document.addEventListener('visibilitychange', syncLoop);

      resize();
      setReady(true);
      if (reducedMotion) complete();

      cleanupScene = () => {
        cancelAnimationFrame(frame);
        resizeObserver.disconnect();
        visibilityObserver.disconnect();
        document.removeEventListener('visibilitychange', syncLoop);
        disposables.forEach((item) => item.dispose());
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    start().catch((error) => {
      console.warn('Globe unavailable:', error);
      window.clearTimeout(loadTimer);
      complete();
    });

    return () => {
      disposed = true;
      window.clearTimeout(loadTimer);
      cleanupScene?.();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`aspect-square w-full transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}
