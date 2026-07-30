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
    camera.position.set(0, 0, 7);

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(renderer.domElement);

    // 3. Robot Group Hierarchy
    const robotGroup = new THREE.Group();
    scene.add(robotGroup);

    // 3A. Cyber Head Core
    const headGeo = new THREE.IcosahedronGeometry(1.25, 3);
    const headMat = new THREE.MeshStandardMaterial({
      color: 0x0a1220,
      metalness: 0.85,
      roughness: 0.2,
    });
    const headMesh = new THREE.Mesh(headGeo, headMat);
    robotGroup.add(headMesh);

    // Wireframe overlay for sci-fi cyber look
    const wireframeGeo = new THREE.IcosahedronGeometry(1.27, 2);
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    const wireframeMesh = new THREE.Mesh(wireframeGeo, wireframeMat);
    robotGroup.add(wireframeMesh);

    // 3B. Glowing Cyber Visor
    const visorGeo = new THREE.BoxGeometry(1.5, 0.3, 0.6);
    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00f0ff,
      emissiveIntensity: 2.0,
      roughness: 0.1,
      metalness: 0.9,
    });
    const visorMesh = new THREE.Mesh(visorGeo, visorMat);
    visorMesh.position.set(0, 0.2, 0.75);
    robotGroup.add(visorMesh);

    // Dual Glowing Pupil Lenses
    const pupilGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.1, 16);
    pupilGeo.rotateX(Math.PI / 2);
    const pupilMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    const leftEye = new THREE.Mesh(pupilGeo, pupilMat);
    leftEye.position.set(-0.38, 0.2, 1.06);
    robotGroup.add(leftEye);

    const rightEye = new THREE.Mesh(pupilGeo, pupilMat);
    rightEye.position.set(0.38, 0.2, 1.06);
    robotGroup.add(rightEye);

    // 3C. Audio Modules / Ears
    const earGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.3, 32);
    earGeo.rotateZ(Math.PI / 2);
    const earMat = new THREE.MeshStandardMaterial({
      color: 0x1a2638,
      metalness: 0.9,
      roughness: 0.1,
    });

    const leftEar = new THREE.Mesh(earGeo, earMat);
    leftEar.position.set(-1.3, 0.1, 0);
    robotGroup.add(leftEar);

    const rightEar = new THREE.Mesh(earGeo, earMat);
    rightEar.position.set(1.3, 0.1, 0);
    robotGroup.add(rightEar);

    // Ear Glowing Rings
    const earRingGeo = new THREE.TorusGeometry(0.38, 0.03, 16, 32);
    earRingGeo.rotateY(Math.PI / 2);
    const earRingMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });

    const leftEarRing = new THREE.Mesh(earRingGeo, earRingMat);
    leftEarRing.position.set(-1.35, 0.1, 0);
    robotGroup.add(leftEarRing);

    const rightEarRing = new THREE.Mesh(earRingGeo, earRingMat);
    rightEarRing.position.set(1.35, 0.1, 0);
    robotGroup.add(rightEarRing);

    // 3D Neck Joint
    const neckGeo = new THREE.CylinderGeometry(0.55, 0.75, 0.8, 32);
    const neckMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.8,
      roughness: 0.3,
    });
    const neckMesh = new THREE.Mesh(neckGeo, neckMat);
    neckMesh.position.set(0, -1.2, 0);
    robotGroup.add(neckMesh);

    // 3D Orbiting Rings
    const ring1Geo = new THREE.TorusGeometry(2.1, 0.02, 16, 100);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.6,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    scene.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.5, 0.015, 16, 100);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xffb0cd,
      transparent: true,
      opacity: 0.5,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 4;
    scene.add(ring2);

    // 4. Data Particle Cloud Field
    const particlesCount = 350;
    const particlePositions = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 12;
      particlePositions[i + 1] = (Math.random() - 0.5) * 12;
      particlePositions[i + 2] = (Math.random() - 0.5) * 12;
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

    // 5. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0x0a1228, 1.5);
    scene.add(ambientLight);

    const cyanPointLight = new THREE.PointLight(0x00f0ff, 4.0, 10);
    cyanPointLight.position.set(0, 1, 3);
    scene.add(cyanPointLight);

    const purpleDirLight = new THREE.DirectionalLight(0x6f00be, 3.0);
    purpleDirLight.position.set(-4, 3, -2);
    scene.add(purpleDirLight);

    const pinkPointLight = new THREE.PointLight(0xffb0cd, 2.5, 8);
    pinkPointLight.position.set(3, -2, 2);
    scene.add(pinkPointLight);

    // 6. Interactive Mouse Motion Tracking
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

    // 7. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Smooth Head Tracking to User's Mouse Cursor
      robotGroup.rotation.y += (targetMouseX * 0.6 - robotGroup.rotation.y) * 0.05;
      robotGroup.rotation.x += (targetMouseY * 0.4 - robotGroup.rotation.x) * 0.05;

      // Floating Y motion (Gentle breathe hover)
      robotGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.15;

      // Rotate Orbit Rings
      ring1.rotation.z = elapsedTime * 0.2;
      ring1.rotation.y = elapsedTime * 0.15;
      ring2.rotation.x = elapsedTime * 0.25;

      // Rotate Particle Cloud
      particlePoints.rotation.y = elapsedTime * 0.05;

      // Visor Pulse Intensity
      visorMat.emissiveIntensity = 2.0 + Math.sin(elapsedTime * 4) * 0.5;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // 8. Resize Handler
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
      {/* 3D WebGL Badge Indicator */}
      <div className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-[#00f0ff]/40 font-code text-[11px] text-[#00f0ff] font-bold flex items-center gap-2 pointer-events-none shadow-lg">
        <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-ping" />
        Three.js 3D Robot
      </div>
    </div>
  );
};
