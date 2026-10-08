"use client";

import { useEffect, useRef, useState } from "react";

function FallbackOrb() {
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(52,252,255,0.95),rgba(139,92,246,0.45)_35%,rgba(4,40,203,0.2)_58%,transparent_70%)] blur-sm" />
      <div className="absolute inset-[22%] rounded-full border border-cyan-300/40 shadow-[0_0_90px_rgba(52,252,255,0.35)]" />
      <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/20 blur-2xl" />
    </div>
  );
}

export function NeuralGlobe() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    let frame = 0;
    let disposed = false;
    let cleanup = () => {};

    async function init() {
      const mount = mountRef.current;
      if (!mount) return;

      const probe = document.createElement("canvas");
      const webgl = probe.getContext("webgl") || probe.getContext("experimental-webgl");
      if (!webgl) {
        setFallback(true);
        return;
      }

      try {
        const THREE = await import("three");
        if (disposed || !mountRef.current) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
        camera.position.z = 4.1;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setClearColor(0x000000, 0);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.25 : 1.8));
        mount.appendChild(renderer.domElement);

        const group = new THREE.Group();
        scene.add(group);

        const particleCount = 820;
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        const colorA = new THREE.Color("#34fcff");
        const colorB = new THREE.Color("#8b5cf6");
        const colorC = new THREE.Color("#0428cb");

        for (let i = 0; i < particleCount; i += 1) {
          const phi = Math.acos(2 * Math.random() - 1);
          const theta = Math.random() * Math.PI * 2;
          const radius = 1.08 + Math.random() * 0.28;
          const x = radius * Math.sin(phi) * Math.cos(theta);
          const y = radius * Math.sin(phi) * Math.sin(theta);
          const z = radius * Math.cos(phi);
          positions[i * 3] = x;
          positions[i * 3 + 1] = y;
          positions[i * 3 + 2] = z;
          const mixed = colorA.clone().lerp(Math.random() > 0.5 ? colorB : colorC, Math.random() * 0.75);
          colors[i * 3] = mixed.r;
          colors[i * 3 + 1] = mixed.g;
          colors[i * 3 + 2] = mixed.b;
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
        const points = new THREE.Points(
          geometry,
          new THREE.PointsMaterial({ size: 0.026, vertexColors: true, transparent: true, opacity: 0.92, depthWrite: false })
        );
        group.add(points);

        const ringMaterial = new THREE.MeshBasicMaterial({ color: 0x34fcff, transparent: true, opacity: 0.18, wireframe: true });
        const ring = new THREE.Mesh(new THREE.IcosahedronGeometry(1.32, 2), ringMaterial);
        group.add(ring);

        const core = new THREE.Mesh(
          new THREE.SphereGeometry(0.58, 32, 32),
          new THREE.MeshBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.08 })
        );
        group.add(core);

        function resize() {
          if (!mount) return;
          // getBoundingClientRect gives the real painted size on all devices
          const rect = mount.getBoundingClientRect();
          const width = Math.max(rect.width || mount.offsetWidth || 280, 1);
          const height = Math.max(rect.height || mount.offsetHeight || 280, 1);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height, false);
        }

        function animate() {
          frame = window.requestAnimationFrame(animate);
          const time = performance.now() * 0.001;
          group.rotation.y = time * 0.22;
          group.rotation.x = Math.sin(time * 0.38) * 0.16;
          ring.rotation.z = -time * 0.14;
          points.rotation.z = Math.sin(time * 0.3) * 0.08;
          renderer.render(scene, camera);
        }

        // Defer one animation frame so the browser finishes layout (critical on mobile)
        requestAnimationFrame(() => {
          if (disposed) return;
          resize();
          animate();
        });

        // ResizeObserver handles orientation change, panel opens, font load, etc.
        const ro = new ResizeObserver(() => resize());
        ro.observe(mount);

        cleanup = () => {
          ro.disconnect();
          window.cancelAnimationFrame(frame);
          geometry.dispose();
          ring.geometry.dispose();
          ringMaterial.dispose();
          core.geometry.dispose();
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch {
        setFallback(true);
      }
    }

    void init();
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  if (fallback) return <FallbackOrb />;
  return <div ref={mountRef} className="h-full w-full" aria-label="Rotating market intelligence data sphere" />;
}
