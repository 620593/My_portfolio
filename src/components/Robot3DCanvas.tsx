import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const Robot3DCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7.5);

    // 2. WebGL Renderer (Alpha transparent so it floats seamlessly on the page)
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(renderer.domElement);

    // 3. Main Robot Character Master Group
    const robotGroup = new THREE.Group();
    scene.add(robotGroup);

    // =========================================================================
    // MATERIALS
    // =========================================================================
    // Dark Metallic Cyber Armor
    const armorMat = new THREE.MeshStandardMaterial({
      color: 0x0e1726,
      metalness: 0.85,
      roughness: 0.2,
    });

    // Bright Chrome Accent Metal
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0x2a3b50,
      metalness: 0.95,
      roughness: 0.1,
    });

    // Emissive Cyan Neon Glow
    const cyanGlowMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00f0ff,
      emissiveIntensity: 2.5,
      roughness: 0.1,
    });

    // Emissive Purple Neon Glow
    const purpleGlowMat = new THREE.MeshStandardMaterial({
      color: 0xddb7ff,
      emissive: 0x6f00be,
      emissiveIntensity: 2.0,
      roughness: 0.1,
    });

    // Wireframe Cyber Overlay Material
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });

    // =========================================================================
    // 3A. ROBOT HEAD ASSEMBLY
    // =========================================================================
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.9, 0);
    robotGroup.add(headGroup);

    // Head Base Helmet
    const headHelmetGeo = new THREE.BoxGeometry(1.4, 1.2, 1.2);
    const headHelmetMesh = new THREE.Mesh(headHelmetGeo, armorMat);
    headGroup.add(headHelmetMesh);

    // Wireframe overlay for cyber helmet
    const headWireGeo = new THREE.BoxGeometry(1.42, 1.22, 1.22);
    const headWireMesh = new THREE.Mesh(headWireGeo, wireframeMat);
    headGroup.add(headWireMesh);

    // Sculpted Forehead Crest
    const foreheadGeo = new THREE.BoxGeometry(0.8, 0.25, 1.25);
    const foreheadMesh = new THREE.Mesh(foreheadGeo, chromeMat);
    foreheadMesh.position.set(0, 0.55, 0.05);
    headGroup.add(foreheadMesh);

    // Glowing Robot Visor (Eyes)
    const visorGeo = new THREE.BoxGeometry(1.2, 0.28, 0.4);
    const visorMesh = new THREE.Mesh(visorGeo, cyanGlowMat);
    visorMesh.position.set(0, 0.15, 0.55);
    headGroup.add(visorMesh);

    // Visor Lenses (Dual glowing pupils)
    const lensGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.1, 16);
    lensGeo.rotateX(Math.PI / 2);
    const lensMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    const leftLens = new THREE.Mesh(lensGeo, lensMat);
    leftLens.position.set(-0.35, 0.15, 0.76);
    headGroup.add(leftLens);

    const rightLens = new THREE.Mesh(lensGeo, lensMat);
    rightLens.position.set(0.35, 0.15, 0.76);
    headGroup.add(rightLens);

    // Cyber Ears / Audio Modules
    const earGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.2, 32);
    earGeo.rotateZ(Math.PI / 2);
    const leftEar = new THREE.Mesh(earGeo, chromeMat);
    leftEar.position.set(-0.78, 0.1, 0);
    headGroup.add(leftEar);

    const rightEar = new THREE.Mesh(earGeo, chromeMat);
    rightEar.position.set(0.78, 0.1, 0);
    headGroup.add(rightEar);

    // Antennae with glowing neon tips
    const antStemGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.6, 16);
    const antTipGeo = new THREE.SphereGeometry(0.07, 16, 16);

    const leftAnt = new THREE.Mesh(antStemGeo, chromeMat);
    leftAnt.position.set(-0.65, 0.85, 0);
    headGroup.add(leftAnt);

    const leftAntTip = new THREE.Mesh(antTipGeo, cyanGlowMat);
    leftAntTip.position.set(-0.65, 1.15, 0);
    headGroup.add(leftAntTip);

    const rightAnt = new THREE.Mesh(antStemGeo, chromeMat);
    rightAnt.position.set(0.65, 0.85, 0);
    headGroup.add(rightAnt);

    const rightAntTip = new THREE.Mesh(antTipGeo, cyanGlowMat);
    rightAntTip.position.set(0.65, 1.15, 0);
    headGroup.add(rightAntTip);

    // Jaw / Chin Plate
    const chinGeo = new THREE.BoxGeometry(0.9, 0.35, 0.9);
    const chinMesh = new THREE.Mesh(chinGeo, chromeMat);
    chinMesh.position.set(0, -0.5, 0.15);
    headGroup.add(chinMesh);

    // =========================================================================
    // 3B. NECK & HYDRAULIC COLLAR
    // =========================================================================
    const neckGeo = new THREE.CylinderGeometry(0.35, 0.45, 0.5, 32);
    const neckMesh = new THREE.Mesh(neckGeo, chromeMat);
    neckMesh.position.set(0, 0.15, 0);
    robotGroup.add(neckMesh);

    const neckRingGeo = new THREE.TorusGeometry(0.46, 0.03, 16, 32);
    neckRingGeo.rotateX(Math.PI / 2);
    const neckRingMesh = new THREE.Mesh(neckRingGeo, cyanGlowMat);
    neckRingMesh.position.set(0, 0.15, 0);
    robotGroup.add(neckRingMesh);

    // =========================================================================
    // 3C. CHEST & TORSO BODY ARMOR
    // =========================================================================
    const chestGroup = new THREE.Group();
    chestGroup.position.set(0, -0.85, 0);
    robotGroup.add(chestGroup);

    // Main Chest Armor Plate
    const chestGeo = new THREE.BoxGeometry(1.8, 1.4, 1.1);
    const chestMesh = new THREE.Mesh(chestGeo, armorMat);
    chestGroup.add(chestMesh);

    // Wireframe overlay for chest
    const chestWireGeo = new THREE.BoxGeometry(1.82, 1.42, 1.12);
    const chestWireMesh = new THREE.Mesh(chestWireGeo, wireframeMat);
    chestGroup.add(chestWireMesh);

    // Central Glowing Arc / Neural Reactor Core
    const reactorHousingGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.1, 32);
    reactorHousingGeo.rotateX(Math.PI / 2);
    const reactorHousing = new THREE.Mesh(reactorHousingGeo, chromeMat);
    reactorHousing.position.set(0, 0.15, 0.53);
    chestGroup.add(reactorHousing);

    const reactorCoreGeo = new THREE.SphereGeometry(0.25, 32, 32);
    const reactorCore = new THREE.Mesh(reactorCoreGeo, cyanGlowMat);
    reactorCore.position.set(0, 0.15, 0.54);
    chestGroup.add(reactorCore);

    // Chest Panel Accents
    const chestPlateLeft = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.8, 0.15), chromeMat);
    chestPlateLeft.position.set(-0.55, 0.1, 0.53);
    chestGroup.add(chestPlateLeft);

    const chestPlateRight = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.8, 0.15), chromeMat);
    chestPlateRight.position.set(0.55, 0.1, 0.53);
    chestGroup.add(chestPlateRight);

    // =========================================================================
    // 3D. SHOULDER PAULDRONS & UPPER ARMS
    // =========================================================================
    // Left Shoulder
    const leftShoulderGeo = new THREE.SphereGeometry(0.42, 32, 16);
    const leftShoulder = new THREE.Mesh(leftShoulderGeo, armorMat);
    leftShoulder.position.set(-1.15, 0.45, 0);
    chestGroup.add(leftShoulder);

    const leftShoulderRing = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.03, 16, 32), cyanGlowMat);
    leftShoulderRing.rotation.y = Math.PI / 2;
    leftShoulder.add(leftShoulderRing);

    const leftArmGeo = new THREE.CylinderGeometry(0.2, 0.18, 0.9, 16);
    const leftArm = new THREE.Mesh(leftArmGeo, chromeMat);
    leftArm.position.set(-1.15, -0.2, 0);
    chestGroup.add(leftArm);

    // Right Shoulder
    const rightShoulderGeo = new THREE.SphereGeometry(0.42, 32, 16);
    const rightShoulder = new THREE.Mesh(rightShoulderGeo, armorMat);
    rightShoulder.position.set(1.15, 0.45, 0);
    chestGroup.add(rightShoulder);

    const rightShoulderRing = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.03, 16, 32), purpleGlowMat);
    rightShoulderRing.rotation.y = Math.PI / 2;
    rightShoulder.add(rightShoulderRing);

    const rightArmGeo = new THREE.CylinderGeometry(0.2, 0.18, 0.9, 16);
    const rightArm = new THREE.Mesh(rightArmGeo, chromeMat);
    rightArm.position.set(1.15, -0.2, 0);
    chestGroup.add(rightArm);

    // =========================================================================
    // 3E. 3D ORBITING HOLOGRAPHIC RINGS & PARTICLES
    // =========================================================================
    const ring1Geo = new THREE.TorusGeometry(2.3, 0.02, 16, 100);
    const ring1 = new THREE.Mesh(ring1Geo, cyanGlowMat);
    ring1.rotation.x = Math.PI / 3;
    scene.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.7, 0.015, 16, 100);
    const ring2 = new THREE.Mesh(ring2Geo, purpleGlowMat);
    ring2.rotation.y = Math.PI / 4;
    scene.add(ring2);

    // Data Particle Field
    const particlesCount = 450;
    const particlePositions = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 14;
      particlePositions[i + 1] = (Math.random() - 0.5) * 14;
      particlePositions[i + 2] = (Math.random() - 0.5) * 14;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.05,
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.7,
    });
    const particlePoints = new THREE.Points(particleGeo, particleMat);
    scene.add(particlePoints);

    // =========================================================================
    // 4. LIGHTING SETUP
    // =========================================================================
    const ambientLight = new THREE.AmbientLight(0x0a1228, 1.8);
    scene.add(ambientLight);

    const cyanPointLight = new THREE.PointLight(0x00f0ff, 4.5, 12);
    cyanPointLight.position.set(0, 1.5, 4);
    scene.add(cyanPointLight);

    const purpleDirLight = new THREE.DirectionalLight(0x6f00be, 3.5);
    purpleDirLight.position.set(-5, 4, -3);
    scene.add(purpleDirLight);

    const pinkPointLight = new THREE.PointLight(0xffb0cd, 3.0, 10);
    pinkPointLight.position.set(4, -2, 3);
    scene.add(pinkPointLight);

    // =========================================================================
    // 5. INTERACTIVE MOUSE TRACKING & ANIMATION LOOP
    // =========================================================================
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      targetMouseX = (x / width - 0.5) * 2;
      targetMouseY = (y / height - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Smooth Robot Head & Body Interactive Tracking
      robotGroup.rotation.y += (targetMouseX * 0.5 - robotGroup.rotation.y) * 0.05;
      robotGroup.rotation.x += (targetMouseY * 0.35 - robotGroup.rotation.x) * 0.05;
      headGroup.rotation.y += (targetMouseX * 0.3 - headGroup.rotation.y) * 0.08;

      // Floating Y motion (Gentle breathe hover)
      robotGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.18;

      // Rotate Holographic Orbit Rings
      ring1.rotation.z = elapsedTime * 0.2;
      ring1.rotation.y = elapsedTime * 0.15;
      ring2.rotation.x = elapsedTime * 0.25;

      // Rotate Particle Cloud
      particlePoints.rotation.y = elapsedTime * 0.05;

      // Reactor Core Pulse Intensity
      cyanGlowMat.emissiveIntensity = 2.5 + Math.sin(elapsedTime * 4) * 0.8;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="w-full h-full relative" ref={containerRef}>
      {/* 3D WebGL Floating Live Indicator */}
      <div className="absolute top-2 right-2 z-20 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-[#00f0ff]/30 font-code text-[11px] text-[#00f0ff] font-bold flex items-center gap-2 pointer-events-none shadow-lg">
        <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-ping" />
        3D Robot Agent (Three.js)
      </div>
    </div>
  );
};
