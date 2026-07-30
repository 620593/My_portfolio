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
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    // Adjusted camera distance so full head-to-toe body is completely visible
    camera.position.set(0, 0.2, 9.2);

    // 2. WebGL Renderer (Alpha transparent so it floats seamlessly on the page)
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(renderer.domElement);

    // 3. Master Robot Character Group (Positioned slightly lower to fit full height)
    const robotGroup = new THREE.Group();
    robotGroup.position.set(0, -2.4, 0);
    scene.add(robotGroup);

    // =========================================================================
    // HIGH-TECH METALLIC & NEON MATERIALS (CHITTI ROBOT STYLE)
    // =========================================================================
    // Sleek Silver/Titanium Body Armor
    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0x2b384e,
      metalness: 0.9,
      roughness: 0.15,
    });

    // Dark Chrome / Carbon Joint Material
    const darkChromeMat = new THREE.MeshStandardMaterial({
      color: 0x111923,
      metalness: 0.95,
      roughness: 0.1,
    });

    // Platinum Light Highlight Metal
    const platinumMat = new THREE.MeshStandardMaterial({
      color: 0x4a607a,
      metalness: 0.85,
      roughness: 0.2,
    });

    // Emissive Cyan Glowing Eyes & Heart Reactor
    const cyanGlowMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00f0ff,
      emissiveIntensity: 2.8,
      roughness: 0.1,
    });

    // Subdued Cyan LED Accent
    const cyanAccentMat = new THREE.MeshStandardMaterial({
      color: 0x00dbe9,
      emissive: 0x00dbe9,
      emissiveIntensity: 1.2,
      roughness: 0.2,
    });

    // =========================================================================
    // 3A. HEAD & FACIAL HELMET (CHITTI STYLE)
    // =========================================================================
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 4.4, 0);
    robotGroup.add(headGroup);

    // Head Skull Cap
    const skullGeo = new THREE.SphereGeometry(0.55, 32, 32);
    skullGeo.scale(1, 1.1, 1);
    const skullMesh = new THREE.Mesh(skullGeo, titaniumMat);
    headGroup.add(skullMesh);

    // Helmet Forehead Crest
    const crestGeo = new THREE.BoxGeometry(0.4, 0.18, 0.65);
    const crestMesh = new THREE.Mesh(crestGeo, platinumMat);
    crestMesh.position.set(0, 0.45, 0.05);
    headGroup.add(crestMesh);

    // Face Plate Guard
    const facePlateGeo = new THREE.BoxGeometry(0.65, 0.5, 0.3);
    const facePlate = new THREE.Mesh(facePlateGeo, darkChromeMat);
    facePlate.position.set(0, 0.05, 0.38);
    headGroup.add(facePlate);

    // Illuminated Cyan Eyes (Chitti Visor Lenses)
    const eyeBarGeo = new THREE.BoxGeometry(0.52, 0.14, 0.15);
    const eyeBar = new THREE.Mesh(eyeBarGeo, cyanGlowMat);
    eyeBar.position.set(0, 0.12, 0.48);
    headGroup.add(eyeBar);

    // Dual Eye Pupil Beams
    const pupilGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.08, 16);
    pupilGeo.rotateX(Math.PI / 2);
    const pupilMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    const leftPupil = new THREE.Mesh(pupilGeo, pupilMat);
    leftPupil.position.set(-0.15, 0.12, 0.56);
    headGroup.add(leftPupil);

    const rightPupil = new THREE.Mesh(pupilGeo, pupilMat);
    rightPupil.position.set(0.15, 0.12, 0.56);
    headGroup.add(rightPupil);

    // Ears / Audio Ports
    const earGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.1, 16);
    earGeo.rotateZ(Math.PI / 2);
    const leftEar = new THREE.Mesh(earGeo, platinumMat);
    leftEar.position.set(-0.58, 0.05, 0);
    headGroup.add(leftEar);

    const rightEar = new THREE.Mesh(earGeo, platinumMat);
    rightEar.position.set(0.58, 0.05, 0);
    headGroup.add(rightEar);

    // Chin Armor Plate
    const chinGeo = new THREE.BoxGeometry(0.38, 0.2, 0.35);
    const chinMesh = new THREE.Mesh(chinGeo, platinumMat);
    chinMesh.position.set(0, -0.3, 0.3);
    headGroup.add(chinMesh);

    // =========================================================================
    // 3B. NECK & THROAT JOINT
    // =========================================================================
    const neckGeo = new THREE.CylinderGeometry(0.18, 0.22, 0.4, 24);
    const neckMesh = new THREE.Mesh(neckGeo, darkChromeMat);
    neckMesh.position.set(0, 3.8, 0);
    robotGroup.add(neckMesh);

    const collarGeo = new THREE.TorusGeometry(0.24, 0.03, 16, 32);
    collarGeo.rotateX(Math.PI / 2);
    const collarMesh = new THREE.Mesh(collarGeo, cyanAccentMat);
    collarMesh.position.set(0, 3.7, 0);
    robotGroup.add(collarMesh);

    // =========================================================================
    // 3C. CHEST & TORSO BODY ARMOR
    // =========================================================================
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 2.7, 0);
    robotGroup.add(torsoGroup);

    // Pectoral Chest Armor (Upper Torso)
    const chestGeo = new THREE.BoxGeometry(1.2, 0.9, 0.7);
    const chestMesh = new THREE.Mesh(chestGeo, titaniumMat);
    torsoGroup.add(chestMesh);

    // Chest Armor Shoulder Wings
    const wingLeft = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.7, 0.5), platinumMat);
    wingLeft.position.set(-0.65, 0.1, 0.05);
    torsoGroup.add(wingLeft);

    const wingRight = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.7, 0.5), platinumMat);
    wingRight.position.set(0.65, 0.1, 0.05);
    torsoGroup.add(wingRight);

    // Chitti Heart Reactor (Illuminated Blue Chest Gem)
    const reactorRimGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.08, 32);
    reactorRimGeo.rotateX(Math.PI / 2);
    const reactorRim = new THREE.Mesh(reactorRimGeo, darkChromeMat);
    reactorRim.position.set(0, 0.1, 0.36);
    torsoGroup.add(reactorRim);

    const reactorCoreGeo = new THREE.SphereGeometry(0.16, 32, 32);
    const reactorCore = new THREE.Mesh(reactorCoreGeo, cyanGlowMat);
    reactorCore.position.set(0, 0.1, 0.38);
    torsoGroup.add(reactorCore);

    // Segmented Abdomen Spine (Waist)
    for (let i = 0; i < 3; i++) {
      const absGeo = new THREE.BoxGeometry(0.75 - i * 0.05, 0.18, 0.5);
      const absMesh = new THREE.Mesh(absGeo, i % 2 === 0 ? darkChromeMat : titaniumMat);
      absMesh.position.set(0, -0.6 - i * 0.22, 0);
      torsoGroup.add(absMesh);
    }

    // Pelvis & Hip Base
    const pelvisGeo = new THREE.BoxGeometry(0.9, 0.45, 0.6);
    const pelvisMesh = new THREE.Mesh(pelvisGeo, titaniumMat);
    pelvisMesh.position.set(0, -1.35, 0);
    torsoGroup.add(pelvisMesh);

    // =========================================================================
    // 3D. SHOULDERS, ARMS & HANDS
    // =========================================================================
    // Left Arm Assembly
    const leftShoulderGeo = new THREE.SphereGeometry(0.28, 24, 24);
    const leftShoulder = new THREE.Mesh(leftShoulderGeo, darkChromeMat);
    leftShoulder.position.set(-0.9, 3.1, 0);
    robotGroup.add(leftShoulder);

    const leftArmGeo = new THREE.CylinderGeometry(0.14, 0.12, 0.9, 16);
    const leftArm = new THREE.Mesh(leftArmGeo, titaniumMat);
    leftArm.position.set(-1.02, 2.45, 0);
    leftArm.rotation.z = 0.15;
    robotGroup.add(leftArm);

    const leftElbow = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 16), darkChromeMat);
    leftElbow.position.set(-1.08, 1.95, 0);
    robotGroup.add(leftElbow);

    const leftForearm = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.85, 16), platinumMat);
    leftForearm.position.set(-1.12, 1.45, 0.05);
    leftForearm.rotation.z = 0.08;
    robotGroup.add(leftForearm);

    const leftHand = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.18), darkChromeMat);
    leftHand.position.set(-1.14, 0.9, 0.08);
    robotGroup.add(leftHand);

    // Right Arm Assembly
    const rightShoulderGeo = new THREE.SphereGeometry(0.28, 24, 24);
    const rightShoulder = new THREE.Mesh(rightShoulderGeo, darkChromeMat);
    rightShoulder.position.set(0.9, 3.1, 0);
    robotGroup.add(rightShoulder);

    const rightArmGeo = new THREE.CylinderGeometry(0.14, 0.12, 0.9, 16);
    const rightArm = new THREE.Mesh(rightArmGeo, titaniumMat);
    rightArm.position.set(1.02, 2.45, 0);
    rightArm.rotation.z = -0.15;
    robotGroup.add(rightArm);

    const rightElbow = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 16), darkChromeMat);
    rightElbow.position.set(1.08, 1.95, 0);
    robotGroup.add(rightElbow);

    const rightForearm = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.85, 16), platinumMat);
    rightForearm.position.set(1.12, 1.45, 0.05);
    rightForearm.rotation.z = -0.08;
    robotGroup.add(rightForearm);

    const rightHand = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.18), darkChromeMat);
    rightHand.position.set(1.14, 0.9, 0.08);
    robotGroup.add(rightHand);

    // =========================================================================
    // 3E. LEGS & FEET (THIGHS, KNEES, SHINS & BOOTS)
    // =========================================================================
    // Left Leg Assembly
    const leftHipJoint = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 24), darkChromeMat);
    leftHipJoint.position.set(-0.35, 1.1, 0);
    robotGroup.add(leftHipJoint);

    const leftThighGeo = new THREE.CylinderGeometry(0.2, 0.16, 1.1, 16);
    const leftThigh = new THREE.Mesh(leftThighGeo, titaniumMat);
    leftThigh.position.set(-0.38, 0.48, 0);
    robotGroup.add(leftThigh);

    const leftKnee = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 16), cyanAccentMat);
    leftKnee.position.set(-0.38, -0.12, 0.05);
    robotGroup.add(leftKnee);

    const leftShinGeo = new THREE.CylinderGeometry(0.16, 0.13, 1.15, 16);
    const leftShin = new THREE.Mesh(leftShinGeo, platinumMat);
    leftShin.position.set(-0.38, -0.78, 0);
    robotGroup.add(leftShin);

    const leftBootGeo = new THREE.BoxGeometry(0.28, 0.2, 0.55);
    const leftBoot = new THREE.Mesh(leftBootGeo, darkChromeMat);
    leftBoot.position.set(-0.38, -1.45, 0.15);
    robotGroup.add(leftBoot);

    // Right Leg Assembly
    const rightHipJoint = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 24), darkChromeMat);
    rightHipJoint.position.set(0.35, 1.1, 0);
    robotGroup.add(rightHipJoint);

    const rightThighGeo = new THREE.CylinderGeometry(0.2, 0.16, 1.1, 16);
    const rightThigh = new THREE.Mesh(rightThighGeo, titaniumMat);
    rightThigh.position.set(0.38, 0.48, 0);
    robotGroup.add(rightThigh);

    const rightKnee = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 16), cyanAccentMat);
    rightKnee.position.set(0.38, -0.12, 0.05);
    robotGroup.add(rightKnee);

    const rightShinGeo = new THREE.CylinderGeometry(0.16, 0.13, 1.15, 16);
    const rightShin = new THREE.Mesh(rightShinGeo, platinumMat);
    rightShin.position.set(0.38, -0.78, 0);
    robotGroup.add(rightShin);

    const rightBootGeo = new THREE.BoxGeometry(0.28, 0.2, 0.55);
    const rightBoot = new THREE.Mesh(rightBootGeo, darkChromeMat);
    rightBoot.position.set(0.38, -1.45, 0.15);
    robotGroup.add(rightBoot);

    // =========================================================================
    // 4. HIGH-END CINEMATIC LIGHTING
    // =========================================================================
    const ambientLight = new THREE.AmbientLight(0x0e1c2e, 2.0);
    scene.add(ambientLight);

    const cyanKeyLight = new THREE.PointLight(0x00f0ff, 4.5, 14);
    cyanKeyLight.position.set(2, 3, 5);
    scene.add(cyanKeyLight);

    const blueFillLight = new THREE.DirectionalLight(0x38bdf8, 3.0);
    blueFillLight.position.set(-4, 4, 3);
    scene.add(blueFillLight);

    const purpleRimLight = new THREE.DirectionalLight(0xa855f7, 3.5);
    purpleRimLight.position.set(0, 5, -4);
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

      // Interactive Chitti Robot Head & Upper Body Tracking to Mouse Cursor
      robotGroup.rotation.y += (targetMouseX * 0.45 - robotGroup.rotation.y) * 0.05;
      robotGroup.rotation.x += (targetMouseY * 0.2 - robotGroup.rotation.x) * 0.05;
      headGroup.rotation.y += (targetMouseX * 0.35 - headGroup.rotation.y) * 0.08;
      headGroup.rotation.x += (targetMouseY * 0.25 - headGroup.rotation.x) * 0.08;

      // Natural Humanoid Breathing / Hovering Movement
      robotGroup.position.y = -2.4 + Math.sin(elapsedTime * 1.5) * 0.12;

      // Pulse Heart Reactor Core
      cyanGlowMat.emissiveIntensity = 2.8 + Math.sin(elapsedTime * 4) * 0.8;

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
