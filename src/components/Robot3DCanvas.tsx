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
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 0.1, 8.8);

    // 2. WebGL Renderer (Alpha transparent so it floats seamlessly on the page)
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(renderer.domElement);

    // 3. Robot Character Master Group
    const robotGroup = new THREE.Group();
    robotGroup.position.set(0, -2.2, 0);
    scene.add(robotGroup);

    // =========================================================================
    // HIGH-QUALITY THREE.JS MATERIALS (WHITE & CYAN HUMANOID ROBOT)
    // =========================================================================
    // Glossy White Main Body Armor
    const whiteArmorMat = new THREE.MeshStandardMaterial({
      color: 0xf0f4f8,
      metalness: 0.35,
      roughness: 0.2,
    });

    // Vibrant Electric Cyan Armor Accents
    const cyanArmorMat = new THREE.MeshStandardMaterial({
      color: 0x00dbe9,
      metalness: 0.4,
      roughness: 0.2,
      emissive: 0x003d42,
    });

    // Dark Chrome Mechanical Internal Joints
    const darkJointMat = new THREE.MeshStandardMaterial({
      color: 0x111923,
      metalness: 0.9,
      roughness: 0.15,
    });

    // Polished Silver Metal Trim
    const chromeMetalMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: 0.95,
      roughness: 0.1,
    });

    // Emissive Cyan Neon Glow (Visor & Chest Reactor Core)
    const cyanGlowMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00f0ff,
      emissiveIntensity: 3.0,
      roughness: 0.1,
    });

    // =========================================================================
    // 3A. HEAD & HELMET (WHITE & CYAN)
    // =========================================================================
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 4.2, 0);
    robotGroup.add(headGroup);

    // White Helmet Shell
    const helmetGeo = new THREE.SphereGeometry(0.55, 32, 32);
    helmetGeo.scale(1, 1.1, 0.95);
    const helmetMesh = new THREE.Mesh(helmetGeo, whiteArmorMat);
    headGroup.add(helmetMesh);

    // Cyan Forehead Crest Plate
    const crestGeo = new THREE.BoxGeometry(0.38, 0.2, 0.6);
    const crestMesh = new THREE.Mesh(crestGeo, cyanArmorMat);
    crestMesh.position.set(0, 0.42, 0.05);
    headGroup.add(crestMesh);

    // Dark Visor Housing Frame
    const visorHousingGeo = new THREE.BoxGeometry(0.68, 0.28, 0.35);
    const visorHousing = new THREE.Mesh(visorHousingGeo, darkJointMat);
    visorHousing.position.set(0, 0.08, 0.36);
    headGroup.add(visorHousing);

    // Glowing Cyan Visor Eyes
    const visorEyesGeo = new THREE.BoxGeometry(0.58, 0.14, 0.15);
    const visorEyes = new THREE.Mesh(visorEyesGeo, cyanGlowMat);
    visorEyes.position.set(0, 0.09, 0.46);
    headGroup.add(visorEyes);

    // Cyan Ear Pods & Antennae
    const earGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.1, 24);
    earGeo.rotateZ(Math.PI / 2);
    const leftEar = new THREE.Mesh(earGeo, cyanArmorMat);
    leftEar.position.set(-0.58, 0.08, 0);
    headGroup.add(leftEar);

    const rightEar = new THREE.Mesh(earGeo, cyanArmorMat);
    rightEar.position.set(0.58, 0.08, 0);
    headGroup.add(rightEar);

    const antStemGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.5, 16);
    const antTipGeo = new THREE.SphereGeometry(0.05, 16, 16);

    const leftAntStem = new THREE.Mesh(antStemGeo, chromeMetalMat);
    leftAntStem.position.set(-0.55, 0.5, 0);
    leftAntStem.rotation.z = -0.2;
    headGroup.add(leftAntStem);

    const leftAntTip = new THREE.Mesh(antTipGeo, cyanGlowMat);
    leftAntTip.position.set(-0.6, 0.75, 0);
    headGroup.add(leftAntTip);

    const rightAntStem = new THREE.Mesh(antStemGeo, chromeMetalMat);
    rightAntStem.position.set(0.55, 0.5, 0);
    rightAntStem.rotation.z = 0.2;
    headGroup.add(rightAntStem);

    const rightAntTip = new THREE.Mesh(antTipGeo, cyanGlowMat);
    rightAntTip.position.set(0.6, 0.75, 0);
    headGroup.add(rightAntTip);

    // Jaw / Chin Armor
    const chinGeo = new THREE.BoxGeometry(0.42, 0.25, 0.38);
    const chinMesh = new THREE.Mesh(chinGeo, whiteArmorMat);
    chinMesh.position.set(0, -0.32, 0.28);
    headGroup.add(chinMesh);

    // =========================================================================
    // 3B. NECK & THORAX
    // =========================================================================
    const neckGeo = new THREE.CylinderGeometry(0.18, 0.22, 0.4, 24);
    const neckMesh = new THREE.Mesh(neckGeo, darkJointMat);
    neckMesh.position.set(0, 3.65, 0);
    robotGroup.add(neckMesh);

    // =========================================================================
    // 3C. TORSO, CHEST ARMOR & ARC REACTOR
    // =========================================================================
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 2.6, 0);
    robotGroup.add(torsoGroup);

    // Upper Chest White Armor
    const chestWhiteGeo = new THREE.BoxGeometry(1.25, 0.85, 0.75);
    const chestWhiteMesh = new THREE.Mesh(chestWhiteGeo, whiteArmorMat);
    torsoGroup.add(chestWhiteMesh);

    // Cyan Chest Center Inset
    const chestCyanGeo = new THREE.BoxGeometry(0.8, 0.7, 0.78);
    const chestCyanMesh = new THREE.Mesh(chestCyanGeo, cyanArmorMat);
    chestCyanMesh.position.set(0, 0.05, 0.02);
    torsoGroup.add(chestCyanMesh);

    // Glowing Arc Reactor Core in Center of Chest
    const reactorHousingGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.08, 32);
    reactorHousingGeo.rotateX(Math.PI / 2);
    const reactorHousing = new THREE.Mesh(reactorHousingGeo, chromeMetalMat);
    reactorHousing.position.set(0, 0.12, 0.41);
    torsoGroup.add(reactorHousing);

    const reactorCoreGeo = new THREE.SphereGeometry(0.14, 32, 32);
    const reactorCore = new THREE.Mesh(reactorCoreGeo, cyanGlowMat);
    reactorCore.position.set(0, 0.12, 0.43);
    torsoGroup.add(reactorCore);

    // Segmented Abdomen Spine (Waist)
    for (let i = 0; i < 3; i++) {
      const absGeo = new THREE.BoxGeometry(0.72 - i * 0.04, 0.16, 0.52);
      const absMesh = new THREE.Mesh(absGeo, i % 2 === 0 ? darkJointMat : cyanArmorMat);
      absMesh.position.set(0, -0.58 - i * 0.2, 0);
      torsoGroup.add(absMesh);
    }

    // Pelvis & Hip Base Armor
    const pelvisGeo = new THREE.BoxGeometry(0.92, 0.4, 0.6);
    const pelvisMesh = new THREE.Mesh(pelvisGeo, whiteArmorMat);
    pelvisMesh.position.set(0, -1.3, 0);
    torsoGroup.add(pelvisMesh);

    const pelvisCyanRing = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.12, 0.62), cyanArmorMat);
    pelvisCyanRing.position.set(0, -1.2, 0);
    torsoGroup.add(pelvisCyanRing);

    // =========================================================================
    // 3D. SHOULDERS, ARMS & HANDS
    // =========================================================================
    // Left Shoulder Pauldron
    const leftShoulderGroup = new THREE.Group();
    leftShoulderGroup.position.set(-0.85, 3.05, 0);
    robotGroup.add(leftShoulderGroup);

    const leftShoulderJoint = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 24), darkJointMat);
    leftShoulderGroup.add(leftShoulderJoint);

    const leftPauldron = new THREE.Mesh(new THREE.SphereGeometry(0.34, 32, 16), whiteArmorMat);
    leftPauldron.position.set(-0.1, 0.1, 0);
    leftShoulderGroup.add(leftPauldron);

    const leftPauldronCap = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 24), cyanGlowMat);
    leftPauldronCap.rotation.z = Math.PI / 2;
    leftPauldronCap.position.set(-0.35, 0.1, 0);
    leftShoulderGroup.add(leftPauldronCap);

    // Left Arm
    const leftArm = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.85, 16), cyanArmorMat);
    leftArm.position.set(-0.98, 2.4, 0);
    leftArm.rotation.z = 0.12;
    robotGroup.add(leftArm);

    const leftElbow = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), darkJointMat);
    leftElbow.position.set(-1.05, 1.9, 0);
    robotGroup.add(leftElbow);

    const leftForearm = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.1, 0.8, 16), whiteArmorMat);
    leftForearm.position.set(-1.08, 1.4, 0.05);
    leftForearm.rotation.z = 0.06;
    robotGroup.add(leftForearm);

    const leftHand = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.2, 0.16), darkJointMat);
    leftHand.position.set(-1.1, 0.88, 0.08);
    robotGroup.add(leftHand);

    // Right Shoulder Pauldron
    const rightShoulderGroup = new THREE.Group();
    rightShoulderGroup.position.set(0.85, 3.05, 0);
    robotGroup.add(rightShoulderGroup);

    const rightShoulderJoint = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 24), darkJointMat);
    rightShoulderGroup.add(rightShoulderJoint);

    const rightPauldron = new THREE.Mesh(new THREE.SphereGeometry(0.34, 32, 16), whiteArmorMat);
    rightPauldron.position.set(0.1, 0.1, 0);
    rightShoulderGroup.add(rightPauldron);

    const rightPauldronCap = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 24), cyanGlowMat);
    rightPauldronCap.rotation.z = -Math.PI / 2;
    rightPauldronCap.position.set(0.35, 0.1, 0);
    rightShoulderGroup.add(rightPauldronCap);

    // Right Arm
    const rightArm = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.85, 16), cyanArmorMat);
    rightArm.position.set(0.98, 2.4, 0);
    rightArm.rotation.z = -0.12;
    robotGroup.add(rightArm);

    const rightElbow = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), darkJointMat);
    rightElbow.position.set(1.05, 1.9, 0);
    robotGroup.add(rightElbow);

    const rightForearm = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.1, 0.8, 16), whiteArmorMat);
    rightForearm.position.set(1.08, 1.4, 0.05);
    rightForearm.rotation.z = -0.06;
    robotGroup.add(rightForearm);

    const rightHand = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.2, 0.16), darkJointMat);
    rightHand.position.set(1.1, 0.88, 0.08);
    robotGroup.add(rightHand);

    // =========================================================================
    // 3E. LEGS, SHINS & BOOTS
    // =========================================================================
    // Left Leg
    const leftHipJoint = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 24), darkJointMat);
    leftHipJoint.position.set(-0.35, 1.15, 0);
    robotGroup.add(leftHipJoint);

    const leftThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.16, 1.1, 16), cyanArmorMat);
    leftThigh.position.set(-0.38, 0.52, 0);
    robotGroup.add(leftThigh);

    const leftThighGuard = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.8, 0.24), whiteArmorMat);
    leftThighGuard.position.set(-0.38, 0.55, 0.05);
    robotGroup.add(leftThighGuard);

    const leftKnee = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), cyanGlowMat);
    leftKnee.position.set(-0.38, -0.08, 0.06);
    robotGroup.add(leftKnee);

    const leftShin = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 1.15, 16), whiteArmorMat);
    leftShin.position.set(-0.38, -0.74, 0);
    robotGroup.add(leftShin);

    const leftBoot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.2, 0.52), cyanArmorMat);
    leftBoot.position.set(-0.38, -1.4, 0.15);
    robotGroup.add(leftBoot);

    const leftBootSole = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.08, 0.55), whiteArmorMat);
    leftBootSole.position.set(-0.38, -1.52, 0.15);
    robotGroup.add(leftBootSole);

    // Right Leg
    const rightHipJoint = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 24), darkJointMat);
    rightHipJoint.position.set(0.35, 1.15, 0);
    robotGroup.add(rightHipJoint);

    const rightThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.16, 1.1, 16), cyanArmorMat);
    rightThigh.position.set(0.38, 0.52, 0);
    robotGroup.add(rightThigh);

    const rightThighGuard = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.8, 0.24), whiteArmorMat);
    rightThighGuard.position.set(0.38, 0.55, 0.05);
    robotGroup.add(rightThighGuard);

    const rightKnee = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), cyanGlowMat);
    rightKnee.position.set(0.38, -0.08, 0.06);
    robotGroup.add(rightKnee);

    const rightShin = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 1.15, 16), whiteArmorMat);
    rightShin.position.set(0.38, -0.74, 0);
    robotGroup.add(rightShin);

    const rightBoot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.2, 0.52), cyanArmorMat);
    rightBoot.position.set(0.38, -1.4, 0.15);
    robotGroup.add(rightBoot);

    const rightBootSole = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.08, 0.55), whiteArmorMat);
    rightBootSole.position.set(0.38, -1.52, 0.15);
    robotGroup.add(rightBootSole);

    // =========================================================================
    // 4. STUDIO LIGHTING SETUP
    // =========================================================================
    const ambientLight = new THREE.AmbientLight(0x0f172a, 2.2);
    scene.add(ambientLight);

    const mainCyanLight = new THREE.PointLight(0x00f0ff, 5.0, 16);
    mainCyanLight.position.set(2.5, 3.5, 5);
    scene.add(mainCyanLight);

    const whiteKeyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    whiteKeyLight.position.set(-3, 4, 4);
    scene.add(whiteKeyLight);

    const purpleRimLight = new THREE.DirectionalLight(0x8b5cf6, 3.0);
    purpleRimLight.position.set(0, 4, -4);
    scene.add(purpleRimLight);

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

      // Smooth Head & Upper Body Interactive Tracking to User Cursor
      robotGroup.rotation.y += (targetMouseX * 0.45 - robotGroup.rotation.y) * 0.05;
      robotGroup.rotation.x += (targetMouseY * 0.2 - robotGroup.rotation.x) * 0.05;
      headGroup.rotation.y += (targetMouseX * 0.35 - headGroup.rotation.y) * 0.08;
      headGroup.rotation.x += (targetMouseY * 0.25 - headGroup.rotation.x) * 0.08;

      // Natural Humanoid Breathe Hovering
      robotGroup.position.y = -2.2 + Math.sin(elapsedTime * 1.5) * 0.12;

      // Pulse Arc Reactor Core
      cyanGlowMat.emissiveIntensity = 3.0 + Math.sin(elapsedTime * 4) * 0.8;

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
    <div className="w-full h-full relative" ref={containerRef} />
  );
};
