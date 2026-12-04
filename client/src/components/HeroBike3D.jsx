import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useI18n } from '../i18n.jsx';
import { useTheme } from '../theme.jsx';
import ProductArt from './ProductArt.jsx';

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

function buildWheel(accentColor, accentMaterials) {
  const wheel = new THREE.Group();

  const tire = new THREE.Mesh(
    new THREE.TorusGeometry(0.42, 0.12, 14, 44),
    new THREE.MeshStandardMaterial({ color: 0x121218, roughness: 0.85, metalness: 0.15 }),
  );
  wheel.add(tire);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(0.33, 0.035, 10, 40),
    new THREE.MeshStandardMaterial({ color: 0x8a8a99, roughness: 0.3, metalness: 0.9 }),
  );
  wheel.add(rim);

  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, 0.25, 0.015, 32),
    new THREE.MeshStandardMaterial({ color: 0x6d6d7a, roughness: 0.35, metalness: 1 }),
  );
  disc.rotation.x = Math.PI / 2;
  disc.position.z = 0.07;
  wheel.add(disc);

  const discGlow = new THREE.Mesh(
    new THREE.TorusGeometry(0.25, 0.012, 8, 32),
    new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0.5 }),
  );
  discGlow.position.z = 0.08;
  wheel.add(discGlow);
  accentMaterials.push(discGlow.material);

  const spokeMaterial = new THREE.MeshStandardMaterial({ color: 0x55555f, roughness: 0.4, metalness: 0.8 });
  for (let i = 0; i < 8; i += 1) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.64, 0.02), spokeMaterial);
    spoke.rotation.z = (i / 8) * Math.PI;
    wheel.add(spoke);
  }

  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.07, 0.16, 16),
    new THREE.MeshStandardMaterial({ color: 0x3d3d48, roughness: 0.4, metalness: 0.9 }),
  );
  hub.rotation.x = Math.PI / 2;
  wheel.add(hub);

  return wheel;
}

export default function HeroBike3D() {
  const { accent } = useTheme();
  const { t } = useI18n();
  const mountRef = useRef(null);
  const accentApi = useRef(null);
  const [supported] = useState(hasWebGL);

  useEffect(() => {
    if (!supported || !mountRef.current) return undefined;
    const mount = mountRef.current;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(3.3, 1.9, 4.5);
    camera.lookAt(0, 0.95, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const accentColor = new THREE.Color(accent);
    const accentMaterials = [];
    const accentLights = [];

    const makeAccentMaterial = (extra = {}) => {
      const material = new THREE.MeshStandardMaterial({
        color: accentColor.clone(),
        roughness: 0.32,
        metalness: 0.55,
        emissive: accentColor.clone(),
        emissiveIntensity: 0.22,
        ...extra,
      });
      accentMaterials.push(material);
      return material;
    };

    /* ------------------------------------------------------------ lighting */
    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(3.5, 5.5, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xffffff, 0.7);
    rim.position.set(-4, 2.5, -3);
    scene.add(rim);

    const glowA = new THREE.PointLight(accentColor, 24, 9, 2);
    glowA.position.set(2.1, 1.2, 1.7);
    scene.add(glowA);
    accentLights.push(glowA);
    const glowB = new THREE.PointLight(accentColor, 16, 8, 2);
    glowB.position.set(-2.1, 0.9, -1.2);
    scene.add(glowB);
    accentLights.push(glowB);

    /* --------------------------------------------------------------- stage */
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(2.7, 64),
      new THREE.MeshStandardMaterial({ color: 0x0a0a10, roughness: 0.95, metalness: 0.1 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.01;
    scene.add(floor);

    const ringMaterial = new THREE.MeshBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.85, 1.95, 96), ringMaterial);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.005;
    scene.add(ring);

    const haloMaterial = new THREE.MeshBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.18,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const halo = new THREE.Mesh(new THREE.RingGeometry(1.2, 2.5, 96), haloMaterial);
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = 0.002;
    scene.add(halo);

    /* ---------------------------------------------------------------- bike */
    const bike = new THREE.Group();
    scene.add(bike);

    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1b1b22, roughness: 0.5, metalness: 0.7 });
    const midMetal = new THREE.MeshStandardMaterial({ color: 0x3a3a45, roughness: 0.35, metalness: 0.9 });
    const rubber = new THREE.MeshStandardMaterial({ color: 0x0d0d11, roughness: 0.9, metalness: 0.1 });
    const bodyAccent = makeAccentMaterial();
    const bodyAccentSoft = makeAccentMaterial({ roughness: 0.4, metalness: 0.45, emissiveIntensity: 0.12 });

    const rearWheel = buildWheel(accentColor, accentMaterials);
    rearWheel.position.set(-1.3, 0.55, 0);
    bike.add(rearWheel);

    const frontWheel = buildWheel(accentColor, accentMaterials);
    frontWheel.position.set(1.3, 0.55, 0);
    bike.add(frontWheel);

    const engine = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.52, 0.38), darkMetal);
    engine.position.set(-0.05, 0.82, 0);
    bike.add(engine);

    const frameBeam = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.1, 0.14), midMetal);
    frameBeam.position.set(0.12, 1.04, 0.15);
    frameBeam.rotation.z = -0.08;
    bike.add(frameBeam);
    const frameBeamFar = frameBeam.clone();
    frameBeamFar.position.z = -0.15;
    bike.add(frameBeamFar);

    const swingarm = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.09, 0.1), midMetal);
    swingarm.position.set(-0.78, 0.66, 0.16);
    swingarm.rotation.z = 0.1;
    bike.add(swingarm);
    const swingarmFar = swingarm.clone();
    swingarmFar.position.z = -0.16;
    bike.add(swingarmFar);

    const tank = new THREE.Mesh(new THREE.SphereGeometry(0.5, 28, 20), bodyAccent);
    tank.scale.set(0.95, 0.55, 0.62);
    tank.position.set(0.16, 1.24, 0);
    bike.add(tank);

    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.1, 0.3), rubber);
    seat.position.set(-0.56, 1.17, 0);
    seat.rotation.z = 0.04;
    bike.add(seat);

    const tail = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 16), bodyAccentSoft);
    tail.scale.set(1.1, 0.42, 0.55);
    tail.position.set(-0.95, 1.2, 0);
    tail.rotation.z = 0.16;
    bike.add(tail);

    const fairing = new THREE.Mesh(new THREE.SphereGeometry(0.46, 28, 20), bodyAccent);
    fairing.scale.set(0.8, 1.05, 0.62);
    fairing.position.set(0.92, 1.12, 0);
    fairing.rotation.z = -0.25;
    bike.add(fairing);

    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 16), bodyAccentSoft);
    belly.scale.set(1.15, 0.5, 0.55);
    belly.position.set(0.52, 0.72, 0);
    bike.add(belly);

    const windscreen = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 20, 14),
      new THREE.MeshStandardMaterial({
        color: 0xbfe9ff,
        transparent: true,
        opacity: 0.32,
        roughness: 0.1,
        metalness: 0.2,
      }),
    );
    windscreen.scale.set(0.7, 1.1, 0.7);
    windscreen.position.set(1.06, 1.46, 0);
    windscreen.rotation.z = -0.4;
    bike.add(windscreen);

    const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.05, 12), midMetal);
    fork.position.set(1.14, 0.9, 0.17);
    fork.rotation.z = 0.4;
    bike.add(fork);
    const forkFar = fork.clone();
    forkFar.position.z = -0.17;
    bike.add(forkFar);

    const bars = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.62, 10), midMetal);
    bars.rotation.x = Math.PI / 2;
    bars.position.set(0.98, 1.4, 0);
    bike.add(bars);

    const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.1, 0.62, 18), midMetal);
    exhaust.rotation.z = Math.PI / 2;
    exhaust.position.set(-0.72, 0.72, 0.24);
    bike.add(exhaust);
    const exhaustTip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.075, 0.04, 18),
      makeAccentMaterial({ emissiveIntensity: 0.6 }),
    );
    exhaustTip.rotation.z = Math.PI / 2;
    exhaustTip.position.set(-1.03, 0.72, 0.24);
    bike.add(exhaustTip);

    const headlight = new THREE.Mesh(
      new THREE.SphereGeometry(0.1, 18, 14),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: accentColor.clone(),
        emissiveIntensity: 1.6,
        roughness: 0.2,
      }),
    );
    headlight.position.set(1.28, 1.2, 0);
    bike.add(headlight);
    accentMaterials.push(headlight.material);

    const headlightGlow = new THREE.PointLight(accentColor, 10, 4, 2);
    headlightGlow.position.set(1.5, 1.2, 0);
    bike.add(headlightGlow);
    accentLights.push(headlightGlow);

    /* ------------------------------------------------------------- controls */
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let yaw = -0.5;
    let yawTarget = -0.5;
    let pitch = 0;
    let pitchTarget = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let raf = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let elapsed = 0;

    const canvas = renderer.domElement;

    const onPointerDown = (event) => {
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      canvas.setPointerCapture?.(event.pointerId);
      mount.classList.add('is-dragging');
    };

    const onPointerMove = (event) => {
      if (!dragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      yawTarget += dx * 0.009;
      pitchTarget = THREE.MathUtils.clamp(pitchTarget + dy * 0.005, -0.18, 0.32);
    };

    const onPointerUp = (event) => {
      dragging = false;
      canvas.releasePointerCapture?.(event.pointerId);
      mount.classList.remove('is-dragging');
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    const resize = () => {
      const width = mount.clientWidth || 1;
      const height = mount.clientHeight || 1;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    resize();

    const animate = () => {
      if (disposed) return;
      raf = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      elapsed += delta;

      if (!reduceMotion && !dragging) yawTarget += delta * 0.32;

      yaw += (yawTarget - yaw) * 0.08;
      pitch += (pitchTarget - pitch) * 0.08;

      bike.rotation.y = yaw;
      bike.rotation.x = pitch;
      bike.position.y = reduceMotion ? 0 : Math.sin(elapsed * 1.15) * 0.045;
      bike.rotation.z = reduceMotion ? 0 : Math.sin(elapsed * 0.8) * 0.015;

      rearWheel.rotation.z -= delta * 2.1;
      frontWheel.rotation.z -= delta * 2.1;

      const pulse = 0.7 + Math.sin(elapsed * 1.6) * 0.12;
      ringMaterial.opacity = pulse;
      haloMaterial.opacity = 0.12 + Math.sin(elapsed * 1.1) * 0.04;

      renderer.render(scene, camera);
    };
    animate();

    accentApi.current = (next) => {
      const color = new THREE.Color(next);
      accentMaterials.forEach((material) => {
        material.color.copy(color);
        if (material.emissive) material.emissive.copy(color);
      });
      accentLights.forEach((light) => light.color.copy(color));
      ringMaterial.color.copy(color);
      haloMaterial.color.copy(color);
    };

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      if (canvas.parentNode === mount) mount.removeChild(canvas);
      accentApi.current = null;
    };
    // The accent is applied live by the effect below; the scene is built once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [supported]);

  useEffect(() => {
    accentApi.current?.(accent);
  }, [accent]);

  if (!supported) {
    return (
      <div className="hero-stage hero-stage--fallback">
        <ProductArt image="supersport" hero />
      </div>
    );
  }

  return (
    <div
      className="hero-stage"
      ref={mountRef}
      role="img"
      aria-label="Interactive 3D sport motorcycle. Drag to rotate."
    >
      <span className="hero-drag-hint" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {t('home.drag')}
      </span>
    </div>
  );
}
