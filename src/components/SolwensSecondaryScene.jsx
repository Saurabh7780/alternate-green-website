import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

export default function SolwensSecondaryScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 320;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xfef08a, 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.0);
    keyLight.position.set(-4, 5, 5);
    scene.add(keyLight);

    const limeFill = new THREE.PointLight(0xa3e635, 3.8, 20);
    limeFill.position.set(3, 1, 3);
    scene.add(limeFill);

    const rimLight = new THREE.PointLight(0x4ade80, 2.5, 15);
    rimLight.position.set(0, -3, -3);
    scene.add(rimLight);

    // Lime Organic Blob
    const limeGroup = new THREE.Group();

    const limeMat = new THREE.MeshPhysicalMaterial({
      color: 0xc4ef1a,
      emissive: 0x4d6600,
      emissiveIntensity: 0.22,
      roughness: 0.16,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 0.88,
    });

    const centerGeom = new THREE.SphereGeometry(0.78, 40, 40);
    const centerMesh = new THREE.Mesh(centerGeom, limeMat);
    limeGroup.add(centerMesh);

    // Radial tentacles
    const directions = [
      { dir: new THREE.Vector3(1, 0.1, 0.2), length: 0.75, rBase: 0.38, rTip: 0.28 },
      { dir: new THREE.Vector3(-0.9, -0.15, -0.2), length: 0.72, rBase: 0.36, rTip: 0.26 },
      { dir: new THREE.Vector3(0.2, 0.95, 0.15), length: 0.78, rBase: 0.4, rTip: 0.3 },
      { dir: new THREE.Vector3(-0.15, -0.92, 0.2), length: 0.74, rBase: 0.38, rTip: 0.28 },
      { dir: new THREE.Vector3(0.2, 0.2, 0.95), length: 0.8, rBase: 0.4, rTip: 0.3 },
      { dir: new THREE.Vector3(-0.2, -0.2, -0.95), length: 0.75, rBase: 0.38, rTip: 0.28 },
      { dir: new THREE.Vector3(0.65, 0.65, 0.3), length: 0.76, rBase: 0.36, rTip: 0.26 },
      { dir: new THREE.Vector3(-0.65, -0.65, 0.3), length: 0.72, rBase: 0.35, rTip: 0.26 },
      { dir: new THREE.Vector3(0.68, -0.55, -0.45), length: 0.74, rBase: 0.36, rTip: 0.28 },
      { dir: new THREE.Vector3(-0.58, 0.65, -0.4), length: 0.75, rBase: 0.37, rTip: 0.27 },
      { dir: new THREE.Vector3(-0.5, 0.3, 0.65), length: 0.76, rBase: 0.38, rTip: 0.28 },
      { dir: new THREE.Vector3(0.4, -0.7, 0.45), length: 0.74, rBase: 0.36, rTip: 0.26 },
    ];

    directions.forEach((t) => {
      t.dir.normalize();
      const shaftHeight = t.length;
      const cylinderGeom = new THREE.CylinderGeometry(t.rTip, t.rBase, shaftHeight, 28);
      cylinderGeom.translate(0, shaftHeight / 2, 0);
      const tentacleMesh = new THREE.Mesh(cylinderGeom, limeMat);

      const tipGeom = new THREE.SphereGeometry(t.rTip, 28, 28);
      tipGeom.translate(0, shaftHeight, 0);
      const tipMesh = new THREE.Mesh(tipGeom, limeMat);

      const container = new THREE.Group();
      container.add(tentacleMesh);
      container.add(tipMesh);

      const up = new THREE.Vector3(0, 1, 0);
      container.quaternion.setFromUnitVectors(up, t.dir);
      container.position.copy(t.dir).multiplyScalar(0.4);

      limeGroup.add(container);
    });

    const mainGroup = new THREE.Group();
    mainGroup.add(limeGroup);

    // Glass Cube
    const cubeSize = 3.0;
    const boxGeom = new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.09,
      roughness: 0.06,
      metalness: 0.05,
      transmission: 0.7,
      ior: 1.4,
      depthWrite: false,
    });
    const glassMesh = new THREE.Mesh(boxGeom, glassMat);
    mainGroup.add(glassMesh);

    // Crisp white edges
    const edgesGeom = new THREE.EdgesGeometry(boxGeom);
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.88,
      linewidth: 1.5,
    });
    const edgesLine = new THREE.LineSegments(edgesGeom, edgeMat);
    mainGroup.add(edgesLine);

    // Perspective matching bottom-left reference
    mainGroup.rotation.x = 0.38;
    mainGroup.rotation.y = 0.62;
    mainGroup.rotation.z = -0.12;
    scene.add(mainGroup);

    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      limeGroup.rotation.y = elapsed * 0.12;
      limeGroup.rotation.x = Math.sin(elapsed * 0.25) * 0.06;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth || 320;
      const newH = container.clientHeight || 320;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      centerGeom.dispose();
      limeMat.dispose();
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
        pointerEvents: 'none',
      }}
    />
  );
}
