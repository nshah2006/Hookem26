'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { buildHemi, applyActivation, resetToBg, randomBlobActivation, FsAverageJson, HemiMesh } from '@/lib/brain';

export default function BrainStage() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x111114);

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 2000);
    camera.up.set(0, 0, 1);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    el.appendChild(renderer.domElement);

    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enableRotate = false;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.2;

    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const key = new THREE.DirectionalLight(0xffffff, 0.9);
    key.position.set(1, 1, 2);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x99bbff, 0.35);
    fill.position.set(-1, -0.5, -1);
    scene.add(fill);

    let animId: number;
    let meshes: HemiMesh[] = [];
    let pulseTimer = 0;
    let activating = false;

    fetch('/fsaverage5.json')
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data: FsAverageJson) => {
        const leftMesh = buildHemi(data.left);
        const rightMesh = buildHemi(data.right);
        const group = new THREE.Group();
        group.add(leftMesh);
        group.add(rightMesh);

        const bbox = new THREE.Box3().setFromObject(group);
        const center = bbox.getCenter(new THREE.Vector3());
        const size = bbox.getSize(new THREE.Vector3());
        group.position.sub(center);

        const radius = size.length() * 0.5;
        camera.position.set(0, radius * 2.6, 0);
        camera.lookAt(0, 0, 0);
        controls.target.set(0, 0, 0);
        controls.update();

        scene.add(group);
        meshes = [leftMesh, rightMesh];

        // Show initial activation immediately
        meshes.forEach((m) => applyActivation(m, randomBlobActivation(m)));
      })
      .catch((e) => console.error('Brain load failed:', e));

    function animate() {
      animId = requestAnimationFrame(animate);
      controls.update();
      pulseTimer++;
      if (pulseTimer % 300 === 0 && meshes.length && !activating) {
        activating = true;
        meshes.forEach((m) => applyActivation(m, randomBlobActivation(m)));
        setTimeout(() => {
          meshes.forEach((m) => resetToBg(m));
          activating = false;
        }, 2200);
      }
      renderer.render(scene, camera);
    }
    animate();

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      controls.dispose();
      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} style={{ width: '100%', height: '100%' }} />;
}
