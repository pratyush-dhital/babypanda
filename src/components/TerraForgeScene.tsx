import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const SHAPE_NAMES = ['Faceted Crystal', 'Torus Knot', 'Terrain Sphere'] as const;

export function TerraForgeScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const shapeIndexRef = useRef(0);
  const [shapeLabel, setShapeLabel] = useState<string>(SHAPE_NAMES[0]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 640;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.85, 5.2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Subtle spatial lighting
    const ambientLight = new THREE.AmbientLight(0xd8ee9a, 0.7);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xd8ee9a, 1.5);
    keyLight.position.set(3, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xa8b69a, 1.2, 12);
    rimLight.position.set(-3, -1, 3);
    scene.add(rimLight);

    // Spatial ground grid
    const grid = new THREE.GridHelper(10, 16, 0xd8ee9a, 0x2e5a3e);
    grid.position.y = -1.55;
    if (Array.isArray(grid.material)) {
      grid.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.28;
      });
    } else {
      grid.material.transparent = true;
      grid.material.opacity = 0.28;
    }
    scene.add(grid);

    // Parametric shared-topology BufferGeometry for seamless real-time vertex morphing
    const segU = 36;
    const segV = 22;
    const vertCount = (segU + 1) * (segV + 1);

    const crystalPos = new Float32Array(vertCount * 3);
    const knotPos = new Float32Array(vertCount * 3);
    const terrainPos = new Float32Array(vertCount * 3);
    const currentPos = new Float32Array(vertCount * 3);

    const p = 2;
    const q = 3;
    const majorR = 0.88;
    const minorR = 0.28;
    const tubeR = 0.24;

    let ptr = 0;
    for (let iv = 0; iv <= segV; iv++) {
      const v = iv / segV;
      const phi = v * Math.PI;
      const vAngle = v * Math.PI * 2;

      for (let iu = 0; iu <= segU; iu++) {
        const u = iu / segU;
        const theta = u * Math.PI * 2;

        // Base unit sphere direction
        const sx = Math.sin(phi) * Math.cos(theta);
        const sy = Math.cos(phi);
        const sz = Math.sin(phi) * Math.sin(theta);

        // 1. Faceted Crystal (octahedral/icosahedral radial quantization)
        const quant = 1.25 / (Math.abs(sx) * 0.85 + Math.abs(sy) * 0.85 + Math.abs(sz) * 0.85 + 0.32);
        crystalPos[ptr] = sx * quant;
        crystalPos[ptr + 1] = sy * quant;
        crystalPos[ptr + 2] = sz * quant;

        // 2. TorusKnot (p=2, q=3) parametric surface
        const qu = q * theta;
        const pu = p * theta;
        const rCenter = majorR + minorR * Math.cos(qu);
        const cx = rCenter * Math.cos(pu);
        const cy = rCenter * Math.sin(pu);
        const cz = minorR * Math.sin(qu);

        const tx = -pu * Math.sin(pu);
        const ty = pu * Math.cos(pu);
        const lenT = Math.hypot(tx, ty) || 1;
        const nx = (Math.cos(pu) * Math.cos(vAngle) - (ty / lenT) * Math.sin(vAngle) * 0.35) * tubeR;
        const ny = (Math.sin(pu) * Math.cos(vAngle) + (tx / lenT) * Math.sin(vAngle) * 0.35) * tubeR;
        const nz = Math.sin(vAngle) * tubeR;

        knotPos[ptr] = cx + nx;
        knotPos[ptr + 1] = cz + nz;
        knotPos[ptr + 2] = cy + ny;

        // 3. Sphere / Terrain Relief
        const ripple = 1.15 + 0.16 * Math.sin(theta * 3) * Math.sin(phi * 4);
        terrainPos[ptr] = sx * ripple;
        terrainPos[ptr + 1] = sy * ripple;
        terrainPos[ptr + 2] = sz * ripple;

        currentPos[ptr] = crystalPos[ptr];
        currentPos[ptr + 1] = crystalPos[ptr + 1];
        currentPos[ptr + 2] = crystalPos[ptr + 2];

        ptr += 3;
      }
    }

    const targets = [crystalPos, knotPos, terrainPos];

    const indices: number[] = [];
    for (let iv = 0; iv < segV; iv++) {
      for (let iu = 0; iu < segU; iu++) {
        const a = iv * (segU + 1) + iu;
        const b = a + 1;
        const c = (iv + 1) * (segU + 1) + iu;
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }

    const morphGeo = new THREE.BufferGeometry();
    morphGeo.setAttribute('position', new THREE.BufferAttribute(currentPos, 3));
    morphGeo.setIndex(indices);
    morphGeo.computeVertexNormals();

    const group = new THREE.Group();
    scene.add(group);

    const solidMat = new THREE.MeshStandardMaterial({
      color: 0x203b2c,
      roughness: 0.38,
      metalness: 0.35,
      flatShading: true,
      transparent: true,
      opacity: 0.82,
    });
    const solidMesh = new THREE.Mesh(morphGeo, solidMat);
    group.add(solidMesh);

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xd8ee9a,
      wireframe: true,
      transparent: true,
      opacity: 0.48,
    });
    const wireMesh = new THREE.Mesh(morphGeo, wireMat);
    wireMesh.scale.setScalar(1.03);
    group.add(wireMesh);

    // Mouse-responsive camera
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    container.addEventListener('pointermove', onPointerMove, { passive: true });

    const onClick = () => {
      shapeIndexRef.current = (shapeIndexRef.current + 1) % targets.length;
      setShapeLabel(SHAPE_NAMES[shapeIndexRef.current]);
    };
    container.addEventListener('click', onClick);

    const cycleTimer = prefersReduced
      ? 0
      : window.setInterval(() => {
          shapeIndexRef.current = (shapeIndexRef.current + 1) % targets.length;
          setShapeLabel(SHAPE_NAMES[shapeIndexRef.current]);
        }, 3600);

    const onResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      if (isVisible) {
        const elapsed = clock.getElapsedTime();
        const targetArr = targets[shapeIndexRef.current];
        const posAttr = morphGeo.getAttribute('position') as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;

        if (!prefersReduced) {
          // Smooth real-time vertex interpolation
          for (let i = 0; i < arr.length; i++) {
            arr[i] += (targetArr[i] - arr[i]) * 0.065;
          }
          posAttr.needsUpdate = true;
          morphGeo.computeVertexNormals();

          group.rotation.y = elapsed * 0.25;
          group.rotation.x = Math.sin(elapsed * 0.4) * 0.16;
          group.position.y = Math.sin(elapsed * 0.85) * 0.08;
        }

        const targetX = pointer.x * 0.5;
        const targetY = 0.85 - pointer.y * 0.3;
        camera.position.x += (targetX - camera.position.x) * 0.05;
        camera.position.y += (targetY - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      if (cycleTimer) clearInterval(cycleTimer);
      observer.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
      morphGeo.dispose();
      solidMat.dispose();
      wireMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <div
        ref={mountRef}
        aria-label="Interactive 3D morphing spatial geometry visualization for TerraForge"
        className="h-full w-full cursor-pointer"
      />
      <span className="pointer-events-none absolute right-5 top-5 rounded-full border border-lime/30 bg-forest-deep/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-lime backdrop-blur-sm">
        {shapeLabel} · Click to morph
      </span>
    </div>
  );
}
export default TerraForgeScene;
