import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

/**
 * Photorealistic 3D Earth Globe — Production Grade
 *
 * Realism pillars:
 * - Pitch-black deep-space background with 4 000+ procedural star field
 * - High-anisotropy texture filtering on all maps (max GPU anisotropy)
 * - GLSL PBR earth: day/night blend, Blinn-Phong ocean specular, strong normal relief
 * - Soft feathered cloud layer with luminance sampling + nightside fade
 * - Thick Rayleigh atmosphere limb with Fresnel glow
 * - Warm solar corona sprite at the sun direction
 * - 4 orbiting satellites with solar panels & pulse rings
 * - Inertial pointer drag + smooth auto-rotation
 */
export default function VoiceVisualization3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width  = container.clientWidth  || 650;
    const height = container.clientHeight || 650;
    const isMobile = width < 768;

    // ── 1. RENDERER ────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
      alpha:             false,          // solid black background
      antialias:         !isMobile,
      powerPreference:   'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.toneMapping         = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.10;
    renderer.setClearColor(0x000000, 1);   // deep space black
    renderer.domElement.style.maxWidth = '100%';
    renderer.domElement.style.height   = '100%';
    renderer.domElement.style.display  = 'block';
    container.appendChild(renderer.domElement);

    // ── 2. SCENE & CAMERA ──────────────────────────────────────────────────
    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 300);
    camera.position.set(0, 0, 7.0);

    // ── 3. LIGHTING ────────────────────────────────────────────────────────
    // Sun — warm key light from front-left-top (illuminates ~75% of visible face)
    const sunPos = new THREE.Vector3(-2.8, 2.2, 5.2).normalize().multiplyScalar(80);
    const sunLight = new THREE.DirectionalLight(0xfffaed, 2.4);
    sunLight.position.copy(sunPos);
    scene.add(sunLight);

    // Sapphire deep-space fill so the shadow side has colour, not black void
    const ambientLight = new THREE.AmbientLight(0x0c1d2e, 1.0);
    scene.add(ambientLight);

    // ── 4. STAR FIELD ──────────────────────────────────────────────────────
    (function buildStars() {
      const starCount  = 4000;
      const positions  = new Float32Array(starCount * 3);
      const sizes      = new Float32Array(starCount);
      const colors     = new Float32Array(starCount * 3);

      const starRadius = 120;
      for (let i = 0; i < starCount; i++) {
        // Fibonacci sphere distribution — uniform coverage with no clustering
        const phi   = Math.acos(1 - 2 * (i + 0.5) / starCount);
        const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);
        positions[i * 3]     = starRadius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = starRadius * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = starRadius * Math.cos(phi);

        // Randomised size: most tiny, a few large
        sizes[i] = Math.random() < 0.05 ? 1.6 : (Math.random() < 0.2 ? 1.0 : 0.55);

        // Slight colour tint — blue-white, warm-white, pure white
        const tint = Math.random();
        if (tint < 0.15) {
          colors[i * 3] = 0.80; colors[i * 3 + 1] = 0.90; colors[i * 3 + 2] = 1.00; // blue-white
        } else if (tint < 0.30) {
          colors[i * 3] = 1.00; colors[i * 3 + 1] = 0.92; colors[i * 3 + 2] = 0.75; // warm
        } else {
          colors[i * 3] = 1.00; colors[i * 3 + 1] = 1.00; colors[i * 3 + 2] = 1.00; // white
        }
      }

      const starGeom = new THREE.BufferGeometry();
      starGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      starGeom.setAttribute('size',     new THREE.BufferAttribute(sizes,     1));
      starGeom.setAttribute('color',    new THREE.BufferAttribute(colors,    3));

      const starMat = new THREE.ShaderMaterial({
        uniforms: {},
        vertexShader: `
          attribute float size;
          attribute vec3 color;
          varying vec3 vColor;
          void main() {
            vColor = color;
            vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = size * (300.0 / -mvPos.z);
            gl_Position  = projectionMatrix * mvPos;
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          void main() {
            float d = distance(gl_PointCoord, vec2(0.5));
            if (d > 0.5) discard;
            float alpha = 1.0 - smoothstep(0.2, 0.5, d);
            gl_FragColor = vec4(vColor, alpha);
          }
        `,
        transparent: true,
        blending:    THREE.AdditiveBlending,
        depthWrite:  false,
        vertexColors: true,
      });

      scene.add(new THREE.Points(starGeom, starMat));
    })();

    // ── 5. TEXTURES ────────────────────────────────────────────────────────
    const texLoader  = new THREE.TextureLoader();
    const maxAniso   = renderer.capabilities.getMaxAnisotropy();

    function loadTex(url, sRGB = false) {
      const t = texLoader.load(url);
      t.anisotropy = maxAniso;
      if (sRGB) t.colorSpace = THREE.SRGBColorSpace;
      return t;
    }

    const dayMap    = loadTex('/earth-blue-marble.jpg', true);
    const nightMap  = loadTex('/earth-lights.png',      true);
    const specMap   = loadTex('/earth-water.png');
    const cloudMap  = loadTex('/earth-clouds.png');
    const normalMap = loadTex('/earth-normal.jpg');

    const globeRadius = 1.85;

    // ── 6. EARTH SURFACE — CUSTOM SHADER ──────────────────────────────────
    const earthGeom = new THREE.SphereGeometry(globeRadius, 128, 128);

    const earthMat = new THREE.ShaderMaterial({
      uniforms: {
        uDayTexture:   { value: dayMap   },
        uNightTexture: { value: nightMap },
        uSpecularMap:  { value: specMap  },
        uNormalMap:    { value: normalMap },
        uSunPosition:  { value: sunPos   },
        uCameraPos:    { value: camera.position },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vSunDir;
        uniform vec3 uSunPosition;

        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vNormal   = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
          vSunDir   = normalize(uSunPosition - wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform sampler2D uDayTexture;
        uniform sampler2D uNightTexture;
        uniform sampler2D uSpecularMap;
        uniform sampler2D uNormalMap;
        uniform vec3      uCameraPos;

        varying vec3 vNormal;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vSunDir;

        void main() {
          // ── Normal map relief (increased from 0.12 → 0.38 for mountain ridges) ──
          vec3 nmSample = texture2D(uNormalMap, vUv).rgb * 2.0 - 1.0;
          vec3 N = normalize(vNormal + nmSample * 0.38);

          vec3 sunDir  = normalize(vSunDir);
          vec3 viewDir = normalize(uCameraPos - vWorldPos);
          vec3 halfVec = normalize(sunDir + viewDir);

          float sunDot  = dot(N, sunDir);
          float dayMix  = smoothstep(-0.18, 0.26, sunDot);

          // ── Day surface — slightly boosted saturation ──
          vec4  dayTex   = texture2D(uDayTexture, vUv);
          vec3  dayColor = pow(dayTex.rgb, vec3(0.96)) * vec3(1.01, 1.03, 1.01);
          float diffuse  = max(0.0, sunDot * 0.88 + 0.06);

          // ── Ocean specular — Blinn-Phong, toned down so no mirror blowout ──
          float specMask  = texture2D(uSpecularMap, vUv).r;
          float nDotH     = max(0.0, dot(N, halfVec));
          float specPow   = pow(nDotH, 52.0) * specMask * max(0.0, sunDot);
          vec3  specColor = vec3(0.70, 0.88, 1.0) * min(specPow * 1.2, 0.55);

          vec3 dayLit = dayColor * diffuse + specColor;

          // ── Night side — warm city lights + deep sapphire ocean ──
          vec4  nightTex  = texture2D(uNightTexture, vUv);
          vec3  cityGlow  = nightTex.rgb * vec3(2.6, 2.0, 1.1) * (1.0 - specMask * 0.85);
          vec3  oceanNight= mix(vec3(0.035, 0.065, 0.14), vec3(0.015, 0.03, 0.07), specMask);
          vec3  nightLit  = oceanNight + cityGlow * (1.0 - dayMix);

          // ── Day / night composite ──
          vec3 surface = mix(nightLit, dayLit, dayMix);

          // ── Atmospheric Fresnel rim (subtle inline glow before outer atmo layer) ──
          float fresnel    = 1.0 - max(0.0, dot(viewDir, N));
          float limbStr    = pow(fresnel, 3.5);
          vec3  limbColor  = mix(vec3(0.18, 0.60, 1.0), vec3(0.20, 0.88, 0.65), 0.25)
                             * limbStr * (dayMix * 0.75 + 0.30);

          gl_FragColor = vec4(surface + limbColor, 1.0);
        }
      `,
    });

    const earthMesh = new THREE.Mesh(earthGeom, earthMat);

    // ── 7. CLOUD LAYER ─────────────────────────────────────────────────────
    const cloudsGeom = new THREE.SphereGeometry(globeRadius * 1.013, 128, 128);

    const cloudsMat = new THREE.ShaderMaterial({
      uniforms: {
        uCloudTexture: { value: cloudMap },
        uSunPosition:  { value: sunPos   },
        uCameraPos:    { value: camera.position },
        uTime:         { value: 0 },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vSunDir;
        uniform vec3 uSunPosition;

        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vNormal   = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
          vSunDir   = normalize(uSunPosition - wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform sampler2D uCloudTexture;
        uniform vec3      uCameraPos;
        uniform float     uTime;

        varying vec3 vNormal;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vSunDir;

        void main() {
          vec3 N      = normalize(vNormal);
          vec3 sunDir = normalize(vSunDir);
          vec3 viewDir = normalize(uCameraPos - vWorldPos);

          // Gentle weather drift
          vec2  cloudUv = vUv + vec2(uTime * 0.0015, 0.0);
          vec4  cs      = texture2D(uCloudTexture, cloudUv);

          // Luminance — works correctly for palette-indexed PNGs (not just .r channel)
          float density = dot(cs.rgb, vec3(0.33, 0.50, 0.17));

          // Softer feathering: wider smoothstep ramp, max alpha 0.88
          float alpha = smoothstep(0.08, 0.65, density) * 0.88;

          // Illumination
          float sunDot  = dot(N, sunDir);
          float dayFrac = smoothstep(-0.22, 0.38, sunDot);

          // Cloud colour: bright white on day, soft blue-grey in shade
          vec3 litColor   = vec3(1.00, 1.00, 1.00);
          vec3 shadeColor = vec3(0.32, 0.42, 0.58);
          vec3 cloudColor = mix(shadeColor, litColor, dayFrac);

          // Fade into night (night clouds as faint ghost, not opaque blobs)
          float nightFade = smoothstep(-0.30, 0.18, sunDot) * 0.85 + 0.15;

          gl_FragColor = vec4(cloudColor, alpha * nightFade);
        }
      `,
      transparent: true,
      blending:    THREE.NormalBlending,
      depthWrite:  false,
    });

    const cloudsMesh = new THREE.Mesh(cloudsGeom, cloudsMat);

    // ── 8. RAYLEIGH ATMOSPHERIC HALO (thicker, deeper blue) ───────────────
    // Increased radius: 1.042 → 1.065 for a visibly thick limb glow
    const atmosphereGeom = new THREE.SphereGeometry(globeRadius * 1.065, 64, 64);
    const atmosphereMat  = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal     = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          vec3  n       = normalize(vNormal);
          float fresnel = pow(1.0 - max(0.0, n.z), 3.5);
          vec3  color   = mix(vec3(0.14, 0.55, 0.98), vec3(0.22, 0.82, 0.72), 0.28);
          gl_FragColor  = vec4(color, fresnel * 0.82);
        }
      `,
      transparent: true,
      blending:    THREE.AdditiveBlending,
      side:        THREE.BackSide,
      depthWrite:  false,
    });
    const atmosphereMesh = new THREE.Mesh(atmosphereGeom, atmosphereMat);

    // ── 9. SOLAR CORONA SPRITE (sun lens glow in space) ───────────────────
    (function buildCorona() {
      // Draw a radial gradient canvas and use it as a sprite texture
      const size   = 128;
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = size;
      const ctx    = canvas.getContext('2d');
      const grad   = ctx.createRadialGradient(size/2, size/2, 0, size/2, size/2, size/2);
      grad.addColorStop(0.00, 'rgba(255,250,220,0.90)');
      grad.addColorStop(0.18, 'rgba(255,230,130,0.55)');
      grad.addColorStop(0.45, 'rgba(255,200, 80,0.18)');
      grad.addColorStop(1.00, 'rgba(255,180, 60,0.00)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);

      const coronaTex  = new THREE.CanvasTexture(canvas);
      const coronaMat  = new THREE.SpriteMaterial({
        map:      coronaTex,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true,
        opacity:  0.45,
      });
      const coronaSprite = new THREE.Sprite(coronaMat);

      // Place sprite at normalised sun direction, far enough not to overlap globe
      const coronaDir = sunPos.clone().normalize();
      coronaSprite.position.copy(coronaDir.multiplyScalar(5.8));
      coronaSprite.scale.set(1.8, 1.8, 1.0);
      scene.add(coronaSprite);
    })();

    // ── 10. SATELLITE ORBITALS ─────────────────────────────────────────────
    const orbitConfigs = [
      { radiusX: 2.38, radiusY: 2.22, tiltX:  0.65, tiltY:  0.35, tiltZ:  0.42, speed:  0.22, offset: 0.10 },
      { radiusX: 2.50, radiusY: 2.28, tiltX: -0.72, tiltY: -0.28, tiltZ: -0.55, speed: -0.19, offset: 0.45 },
      { radiusX: 2.44, radiusY: 2.32, tiltX:  0.25, tiltY:  0.88, tiltZ: -0.32, speed:  0.24, offset: 0.72 },
      { radiusX: 2.58, radiusY: 2.36, tiltX: -0.45, tiltY:  0.42, tiltZ:  0.78, speed: -0.21, offset: 0.90 },
    ];

    const orbitsGroup = new THREE.Group();
    const satellites  = [];

    orbitConfigs.forEach((cfg) => {
      // Orbital track
      const pts = [];
      for (let i = 0; i <= 128; i++) {
        const t = (i / 128) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(t) * cfg.radiusX, Math.sin(t) * cfg.radiusY, 0));
      }
      const orbitLine = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.40, blending: THREE.AdditiveBlending })
      );
      orbitLine.rotation.set(cfg.tiltX, cfg.tiltY, cfg.tiltZ);
      orbitsGroup.add(orbitLine);

      // Satellite body
      const satGroup = new THREE.Group();

      const busMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.045, 0.045, 0.055),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.25 })
      );
      satGroup.add(busMesh);

      const solarMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.4, roughness: 0.3 });
      const solarGeom = new THREE.BoxGeometry(0.095, 0.032, 0.006);
      [-0.075, 0.075].forEach((x) => {
        const wing = new THREE.Mesh(solarGeom, solarMat);
        wing.position.set(x, 0, 0);
        satGroup.add(wing);
      });

      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(0.016, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      beacon.position.set(0, 0.03, 0);
      satGroup.add(beacon);

      const pulseMesh = new THREE.Mesh(
        new THREE.RingGeometry(0.02, 0.035, 16),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.7, side: THREE.DoubleSide })
      );
      pulseMesh.position.set(0, 0, 0.03);
      satGroup.add(pulseMesh);

      scene.add(satGroup);
      satellites.push({ group: satGroup, pulseMesh, cfg, orbitEuler: new THREE.Euler(cfg.tiltX, cfg.tiltY, cfg.tiltZ) });
    });

    // ── 11. SCENE GRAPH ────────────────────────────────────────────────────
    const earthGroup = new THREE.Group();
    earthGroup.add(earthMesh);
    earthGroup.add(cloudsMesh);
    earthGroup.rotation.z = -0.22;
    earthGroup.rotation.x =  0.12;
    earthGroup.rotation.y = -0.25;   // Atlantic + Europe facing forward

    const masterGroup = new THREE.Group();
    masterGroup.add(earthGroup);
    masterGroup.add(atmosphereMesh);
    masterGroup.add(orbitsGroup);
    scene.add(masterGroup);

    // ── 12. INTERACTION ────────────────────────────────────────────────────
    let isDragging = false;
    let prevMouseX = 0, prevMouseY = 0;
    let rotVelX = 0, rotVelY = 0.0022;

    const onPointerDown = (e) => {
      isDragging = true;
      prevMouseX = e.clientX; prevMouseY = e.clientY;
      rotVelX = 0; rotVelY = 0;
    };
    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevMouseX;
      const dy = e.clientY - prevMouseY;
      prevMouseX = e.clientX; prevMouseY = e.clientY;
      earthGroup.rotation.y += dx * 0.005;
      earthGroup.rotation.x += dy * 0.005;
      rotVelY = dx * 0.005;
      rotVelX = dy * 0.005;
    };
    const onPointerUp = () => { isDragging = false; };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup',   onPointerUp);

    // ── 13. ANIMATION ──────────────────────────────────────────────────────
    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (!isDragging) {
        rotVelY = THREE.MathUtils.lerp(rotVelY, 0.0016, 0.035);
        rotVelX = THREE.MathUtils.lerp(rotVelX, 0, 0.04);
        earthGroup.rotation.y += rotVelY;
        earthGroup.rotation.x += rotVelX;
      }

      cloudsMat.uniforms.uTime.value = elapsed;

      satellites.forEach((sat) => {
        const theta = elapsed * sat.cfg.speed + sat.cfg.offset * Math.PI * 2;
        const localPos = new THREE.Vector3(
          Math.cos(theta) * sat.cfg.radiusX,
          Math.sin(theta) * sat.cfg.radiusY,
          0
        ).applyEuler(sat.orbitEuler);
        sat.group.position.copy(localPos);

        const nextPos = new THREE.Vector3(
          Math.cos(theta + 0.05) * sat.cfg.radiusX,
          Math.sin(theta + 0.05) * sat.cfg.radiusY,
          0
        ).applyEuler(sat.orbitEuler);
        sat.group.lookAt(nextPos);

        const progress = ((elapsed * 2.2 + sat.cfg.offset * 4.0) % 1.5) / 1.5;
        const s = 1.0 + progress * 2.5;
        sat.pulseMesh.scale.set(s, s, 1);
        sat.pulseMesh.material.opacity = Math.max(0, (1.0 - progress) * 0.75);
      });

      masterGroup.position.y = Math.sin(elapsed * 0.8) * 0.035;
      renderer.render(scene, camera);
    };
    animate();

    // ── 14. RESIZE ─────────────────────────────────────────────────────────
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth  || 650;
      const h = container.clientHeight || 650;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // ── 15. CLEANUP ────────────────────────────────────────────────────────
    return () => {
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup',   onPointerUp);
      window.removeEventListener('resize',      handleResize);
      cancelAnimationFrame(animId);

      if (container && renderer.domElement) container.removeChild(renderer.domElement);

      earthGeom.dispose();    earthMat.dispose();
      cloudsGeom.dispose();   cloudsMat.dispose();
      atmosphereGeom.dispose(); atmosphereMat.dispose();
      dayMap.dispose(); nightMap.dispose();
      specMap.dispose(); cloudMap.dispose(); normalMap.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        width:      '100%',
        height:     '100%',
        position:   'relative',
        display:    'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor:     'grab',
        touchAction: 'none',
      }}
    />
  );
}
