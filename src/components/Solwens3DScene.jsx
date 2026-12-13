import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

export default function Solwens3DScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Dimensions
    const width = container.clientWidth || 650;
    const height = container.clientHeight || 650;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.8);

    // Renderer
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = width < 768;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isMobile });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    renderer.domElement.style.maxWidth = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    // --- LIGHTING ---
    const ambientLight = new THREE.AmbientLight(0xd8c8ff, 1.4);
    scene.add(ambientLight);

    // Main key light from upper-left
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(-5, 6, 6);
    scene.add(keyLight);

    // Violet / Electric Purple fill light from front-right
    const purpleFill = new THREE.PointLight(0x9333ea, 4.0, 25);
    purpleFill.position.set(4, 2, 4);
    scene.add(purpleFill);

    // Pink / Magenta rim light from rear
    const pinkRim = new THREE.PointLight(0xf43f5e, 3.0, 20);
    pinkRim.position.set(1, -4, -4);
    scene.add(pinkRim);

    // Cyan top specular highlight
    const topCyan = new THREE.DirectionalLight(0x38bdf8, 2.0);
    topCyan.position.set(3, 5, -2);
    scene.add(topCyan);

    // --- ORGANIC MOLECULAR 3D BLOB ---
    // A central smooth sphere plus 14 smooth bulbous tentacles with rounded caps
    const purpleGroup = new THREE.Group();

    const purpleMat = new THREE.MeshPhysicalMaterial({
      color: 0x5b10e5,
      emissive: 0x1e004a,
      emissiveIntensity: 0.3,
      roughness: 0.14,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 0.9,
    });

    // Central body
    const centerGeom = new THREE.SphereGeometry(0.85, 48, 48);
    const centerMesh = new THREE.Mesh(centerGeom, purpleMat);
    purpleGroup.add(centerMesh);

    // 14 Organic radial tentacles
    const tentacleDirections = [
      { dir: new THREE.Vector3(1, 0.15, 0.2), length: 0.85, rBase: 0.42, rTip: 0.32 },
      { dir: new THREE.Vector3(-0.95, -0.1, -0.2), length: 0.8, rBase: 0.4, rTip: 0.3 },
      { dir: new THREE.Vector3(0.2, 1, 0.15), length: 0.88, rBase: 0.44, rTip: 0.34 },
      { dir: new THREE.Vector3(-0.15, -0.98, 0.25), length: 0.82, rBase: 0.4, rTip: 0.32 },
      { dir: new THREE.Vector3(0.25, 0.2, 0.95), length: 0.92, rBase: 0.45, rTip: 0.35 },
      { dir: new THREE.Vector3(-0.2, -0.25, -0.95), length: 0.85, rBase: 0.42, rTip: 0.32 },
      { dir: new THREE.Vector3(0.7, 0.7, 0.3), length: 0.86, rBase: 0.4, rTip: 0.3 },
      { dir: new THREE.Vector3(-0.68, -0.65, 0.35), length: 0.8, rBase: 0.38, rTip: 0.3 },
      { dir: new THREE.Vector3(0.72, -0.6, -0.45), length: 0.84, rBase: 0.4, rTip: 0.32 },
      { dir: new THREE.Vector3(-0.62, 0.68, -0.42), length: 0.82, rBase: 0.4, rTip: 0.3 },
      { dir: new THREE.Vector3(-0.55, -0.48, -0.68), length: 0.78, rBase: 0.38, rTip: 0.28 },
      { dir: new THREE.Vector3(0.48, 0.42, -0.78), length: 0.8, rBase: 0.39, rTip: 0.3 },
      { dir: new THREE.Vector3(-0.7, 0.32, 0.65), length: 0.86, rBase: 0.42, rTip: 0.32 },
      { dir: new THREE.Vector3(0.42, -0.75, 0.5), length: 0.82, rBase: 0.4, rTip: 0.3 },
    ];

    tentacleDirections.forEach((t) => {
      t.dir.normalize();

      // Tentacle shaft (tapered cylinder)
      const shaftHeight = t.length;
      const cylinderGeom = new THREE.CylinderGeometry(t.rTip, t.rBase, shaftHeight, 32);
      cylinderGeom.translate(0, shaftHeight / 2, 0); // pivot at base

      const tentacleMesh = new THREE.Mesh(cylinderGeom, purpleMat);

      // Bulbous tip sphere
      const tipGeom = new THREE.SphereGeometry(t.rTip, 32, 32);
      tipGeom.translate(0, shaftHeight, 0);
      const tipMesh = new THREE.Mesh(tipGeom, purpleMat);

      const tentacleContainer = new THREE.Group();
      tentacleContainer.add(tentacleMesh);
      tentacleContainer.add(tipMesh);

      // Align container with direction vector
      const up = new THREE.Vector3(0, 1, 0);
      tentacleContainer.quaternion.setFromUnitVectors(up, t.dir);
      // Offset slightly from center so cylinder blends into main body
      tentacleContainer.position.copy(t.dir).multiplyScalar(0.45);

      purpleGroup.add(tentacleContainer);
    });

    // Group for the entire 3D composition (mesh + glass cube)
    const main3DGroup = new THREE.Group();
    main3DGroup.add(purpleGroup);

    // --- TRANSPARENT GLASS CUBE ---
    const cubeSize = 3.3;
    const boxGeom = new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.08,
      roughness: 0.05,
      metalness: 0.05,
      transmission: 0.72,
      ior: 1.45,
      depthWrite: false,
    });
    const glassMesh = new THREE.Mesh(boxGeom, glassMat);
    main3DGroup.add(glassMesh);

    // Bright crisp white edges
    const edgesGeom = new THREE.EdgesGeometry(boxGeom);
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.92,
      linewidth: 1.5,
    });
    const edgesLine = new THREE.LineSegments(edgesGeom, edgeMat);
    main3DGroup.add(edgesLine);

    // Initial perspective tilt matching Solwens reference
    main3DGroup.rotation.x = 0.28;
    main3DGroup.rotation.y = -0.44;
    main3DGroup.rotation.z = 0.08;
    scene.add(main3DGroup);

    // --- POINTER INTERACTION & ANIMATION LOOP ---
    let targetRotX = 0.28;
    let targetRotY = -0.44;

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetRotY = -0.44 + x * 0.45;
      targetRotX = 0.28 + y * 0.35;
    };

    window.addEventListener('pointermove', onPointerMove);

    let isPaused = false;
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      if (!isPaused) {
        const elapsed = clock.getElapsedTime();

        if (!prefersReducedMotion) {
          // Smooth lag interpolation
          main3DGroup.rotation.x += (targetRotX - main3DGroup.rotation.x) * 0.05;
          main3DGroup.rotation.y += (targetRotY - main3DGroup.rotation.y) * 0.05;

          // Gentle internal rotation of the organic blob
          purpleGroup.rotation.y = elapsed * 0.14;
          purpleGroup.rotation.x = Math.sin(elapsed * 0.3) * 0.07;
        }

        renderer.render(scene, camera);
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleVisibilityChange = () => {
      isPaused = document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Resize Handler with ResizeObserver
    let resizeObserver;
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth || 650;
      const newH = container.clientHeight || 650;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    if (window.ResizeObserver) {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);
    } else {
      window.addEventListener('resize', handleResize);
    }

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (resizeObserver) resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      centerGeom.dispose();
      purpleMat.dispose();
      boxGeom.dispose();
      glassMat.dispose();
      edgesGeom.dispose();
      edgeMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    />
  );
}
