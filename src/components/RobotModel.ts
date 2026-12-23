import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// All dimensions are in the same local space. Parts below a joint move with it.
export function createRobot() {
  const robotGroup = new THREE.Group();
  function group(parent: THREE.Group, x: number, y: number, z = 0) {
    const part = new THREE.Group();
    part.position.set(x, y, z);
    parent.add(part);
    return part;
  }

  const geometry = new Map<string, THREE.BufferGeometry>();
  function part(parent: THREE.Group, material: THREE.Material, key: string,
                build: () => THREE.BufferGeometry, x: number, y: number, z: number) {
    if (!geometry.has(key)) geometry.set(key, build());
    const mesh = new THREE.Mesh(geometry.get(key), material);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = material !== glow;
    parent.add(mesh);
    return mesh;
  }

  function shell(parent: THREE.Group, mat: THREE.Material, x: number, y: number, z: number,
                 w: number, h: number, d: number, radius: number, taper = 0) {
    return part(parent, mat, 'shell' + [w,h,d,radius,taper], () => {
      const geo = new RoundedBoxGeometry(w, h, d, w > 1 ? 5 : 2, radius);
      if (taper) {
        // Transform the rounded normals by the inverse transpose of the taper.
        const { position: p, normal } = geo.attributes;
        const n = new THREE.Vector3();
        for (let i = 0; i < p.count; i++) {
          const scale = 1 + taper * p.getY(i) / h;
          n.fromBufferAttribute(normal, i);
          n.x /= scale;
          n.y -= taper * p.getX(i) * n.x / h;
          n.normalize();
          normal.setXYZ(i, n.x, n.y, n.z);
          p.setX(i, p.getX(i) * scale);
        }
      }
      return geo;
    }, x, y, z);
  }

  function joint(parent: THREE.Group, mat: THREE.Material, x: number, y: number, z: number,
                 w: number, h = w, d = w) {
    const mesh = part(parent, mat, 'sphere', () => new THREE.SphereGeometry(1, 32, 20), x, y, z);
    mesh.scale.set(w, h, d);
    return mesh;
  }

  function disk(parent: THREE.Group, mat: THREE.Material, x: number, y: number, z: number,
                radius: number, length: number, axis: 'x' | 'y' | 'z' = 'y', base = radius) {
    const mesh = part(parent, mat, 'disk'+[radius,length,base],
      () => new THREE.CylinderGeometry(radius, base, length, 40), x, y, z);
    if (axis === 'x') mesh.rotation.z = Math.PI / 2;
    if (axis === 'z') mesh.rotation.x = Math.PI / 2;
    return mesh;
  }

  const finish = (color: number, metalness: number, roughness: number) =>
    new THREE.MeshStandardMaterial({ color, metalness, roughness });
  const white = finish(0xf1f6ff, 0.22, 0.27);
  const cyan = finish(0x00cce6, 0.45, 0.22);
  const chrome = finish(0x7494bb, 0.8, 0.25);
  const dark = finish(0x14213a, 0.55, 0.34);
  const glass = finish(0x03132b, 0.6, 0.16);
  const glow = new THREE.MeshBasicMaterial({color: 0x55fbff, toneMapped: false});
  const materials = [white, cyan, chrome, dark, glass, glow];

  // A small additive lens flare follows each emitter without a bloom pass.
  const lens = document.createElement('canvas');
  lens.width = lens.height = 64;
  const ctx = lens.getContext('2d')!;
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, '#83ffff');
  gradient.addColorStop(0.28, '#00ceff85');
  gradient.addColorStop(1, '#008dff00');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(lens);
  const halo = new THREE.SpriteMaterial({ map: texture, blending: THREE.AdditiveBlending,
    transparent: true, depthWrite: false, opacity: 0.75 });
  function light(parent: THREE.Group, x: number, y: number, z: number, w: number, h = w) {
    const sprite = new THREE.Sprite(halo);
    sprite.position.set(x, y, z);
    sprite.scale.set(w, h, 1);
    parent.add(sprite);
  }

  const torsoGroup = group(robotGroup, 0, 0.05);
  const headGroup = group(torsoGroup, 0, 1.7);
  disk(torsoGroup, dark, 0, 0.91, 0, 0.36, 0.56);
  disk(torsoGroup, cyan, 0, 0.88, 0, 0.39, 0.09);

  // Helmet, inset smoked visor and illuminated face.
  shell(headGroup, white, 0, 0, 0, 2.45, 1.65, 1.77, 0.72);
  shell(headGroup, chrome, 0, -0.035, 0.35, 2.33, 1.43, 1.13, 0.56);
  shell(headGroup, glass, 0, -0.035, 0.42, 2.27, 1.36, 1.14, 0.53);
  const eyes = group(headGroup, 0, 0.05, 1.006);
  for (const side of [-1, 1]) {
    joint(eyes, glow, side * 0.454, 0, 0, 0.096, 0.222, 0.038);
    light(eyes, side * 0.454, 0, 0.04, 0.52, 0.85);
    disk(headGroup, dark, side * 1.185, 0, -0.03, 0.435, 0.19, 'x');
    disk(headGroup, cyan, side * 1.288, 0, -0.03, 0.389, 0.13, 'x');
    disk(headGroup, white, side * 1.37, 0, -0.03, 0.322, 0.09, 'x');
    disk(headGroup, dark, side * 1.425, 0, -0.03, 0.225, 0.035, 'x');
    disk(headGroup, glow, side * 1.447, 0, -0.03, 0.16, 0.015, 'x');
    const antenna = group(headGroup, side * 1.2, 0.27, -0.12);
    antenna.rotation.z = -side * 0.26;
    disk(antenna, chrome, 0, 0.29, 0, 0.032, 0.62);
    disk(antenna, dark, 0, 0.12, 0, 0.072, 0.26);
    joint(antenna, glow, 0, 0.62, 0, 0.077);
    light(antenna, 0, 0.62, 0.06, 0.52);
  }
  const smile = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-0.16,-0.205,1),
    new THREE.Vector3(0,-0.39,1), new THREE.Vector3(0.16,-0.205,1));
  part(headGroup, glow, 'smile', () => new THREE.TubeGeometry(smile, 18, 0.024, 8), 0, 0, 0);

  // Tapered breastplate, recessed reactor and code mark.
  shell(torsoGroup, dark, 0, 0.05, -0.06, 1.58, 1.35, 1.13, 0.46, 0.3);
  shell(torsoGroup, white, 0, 0.16, 0.13, 1.73, 1.23, 1.15, 0.4, 0.34);
  disk(torsoGroup, chrome, 0, 0.17, 0.68, 0.417, 0.105, 'z');
  disk(torsoGroup, dark, 0, 0.17, 0.746, 0.366, 0.056, 'z');
  disk(torsoGroup, glow, 0, 0.17, 0.775, 0.323, 0.02, 'z');
  disk(torsoGroup, glass, 0, 0.17, 0.796, 0.28, 0.03, 'z');
  for (const side of [-1, 1]) {
    for (const dy of [-1, 1]) {
      shell(torsoGroup, glow, side * 0.129, 0.17 + dy * 0.047, 0.82, 0.134, 0.036, 0.02, 0.01)
        .rotation.z = -side * dy * 0.77;
    }
  }
  shell(torsoGroup, glow, 0, 0.17, 0.82, 0.032, 0.25, 0.02, 0.01).rotation.z = -0.28;
  light(torsoGroup, 0, 0.17, 0.86, 1);
  disk(robotGroup, dark, 0, -0.56, 0, 0.57, 0.46);
  disk(robotGroup, cyan, 0, -0.55, 0, 0.59, 0.1);
  shell(robotGroup, white, 0, -0.9, 0, 1.41, 0.57, 1.04, 0.27);
  shell(robotGroup, dark, 0, -0.86, 0.5, 0.56, 0.17, 0.07, 0.035);
  for (const x of [-0.14, 0, 0.14]) shell(robotGroup, glow, x, -0.86, 0.54, 0.08, 0.045, 0.015, 0.007);

  function arm(side: number) {
    const shoulder = group(torsoGroup, side * 1.02, 0.47);
    joint(shoulder, dark, 0, 0, 0, 0.31);
    joint(shoulder, white, side * 0.09, 0.04, 0, 0.36, 0.37, 0.39);
    disk(shoulder, cyan, 0, -0.31, 0, 0.24, 0.16);
    disk(shoulder, chrome, 0, -0.5, 0, 0.19, 0.31);
    const elbow = group(shoulder, 0, -0.75);
    joint(elbow, dark, 0, 0, 0, 0.245);
    disk(elbow, cyan, 0, 0, 0, 0.137, 0.475, 'z');
    shell(elbow, white, 0, -0.45, 0, 0.57, 0.72, 0.61, 0.24, 0.21);
    disk(elbow, cyan, 0, -0.732, 0, 0.256, 0.105);
    disk(elbow, dark, 0, -0.86, 0, 0.185, 0.19);
    const hand = group(elbow, 0, -0.92);
    shell(hand, white, 0, -0.165, 0, 0.47, 0.41, 0.27, 0.12);
    for (let i = -1; i <= 1; i++) {
      const finger = group(hand, i * 0.146, -0.31);
      finger.rotation.z = i * 0.18;
      joint(finger, dark, 0, -0.055, 0, 0.073);
      shell(finger, white, 0, -0.196, 0, 0.143, i === 0 ? 0.274 : 0.23, 0.155, 0.07);
    }
    shell(hand, white, 0.252, -0.19, 0.09, 0.159, 0.31, 0.17, 0.075).rotation.z = 0.75;
    return { shoulder, elbow, hand };
  }
  const left = arm(-1);
  const right = arm(1);
  left.elbow.rotation.x = -0.44;
  left.hand.rotation.y = -0.75;
  right.shoulder.rotation.z = 0.93;
  right.elbow.rotation.z = 1.89;
  right.elbow.position.z = 0.08;
  right.hand.rotation.y = -0.25;

  function leg(side: number) {
    const hip = group(robotGroup, 0.41 * side, -1.12);
    hip.rotation.z = side * 0.17;
    joint(hip, dark, 0, 0, 0, 0.29);
    disk(hip, cyan, 0, -0.34, 0, 0.286, 0.49);
    shell(hip, white, 0, -0.35, 0.08, 0.55, 0.46, 0.55, 0.15, 0.1);
    const knee = group(hip, 0, -0.76);
    joint(knee, dark, 0, 0, 0, 0.27);
    disk(knee, chrome, 0, 0, 0, 0.168, 0.551, 'x');
    disk(knee, cyan, 0, 0, 0, 0.112, 0.56, 'x');
    shell(knee, white, 0, -0.45, 0, 0.65, 0.79, 0.73, 0.25, 0.14);
    disk(knee, dark, 0, -0.81, 0, 0.28, 0.22);
    const boot = group(knee, 0, -1, 0.09);
    shell(boot, white, 0, 0, 0.05, 0.72, 0.43, 1, 0.204);
    shell(boot, cyan, 0, -0.12, 0.05, 0.73, 0.22, 1.01, 0.11);
    shell(boot, dark, 0, -0.22, 0.05, 0.69, 0.13, 0.96, 0.064);
    boot.rotation.x = 0.18;
    return { hip, knee };
  }
  const front = leg(-1);
  const back = leg(1);
  front.knee.rotation.x = 0.39;
  back.knee.rotation.x = 0.94;

  function pose(time: number, x: number, y: number) {
    const sway = Math.sin(time * 1.45);
    robotGroup.position.set(-0.18, 0.21 + sway * 0.082, 0);
    robotGroup.rotation.set(0.02, -0.33 + x * 0.12, -0.085 + sway * 0.018);
    torsoGroup.rotation.y = 0.025 + x * 0.08;
    headGroup.rotation.set(0.03 + y * 0.21 + 0.024 * sway, 0.1 + x * 0.35, 0.15 + 0.028 * sway);
    eyes.scale.y = 1 - 0.94 * Math.exp(-Math.pow(((time + 1) % 5.7 - 4) / 0.085, 2));
    left.shoulder.rotation.z = -0.43 + sway * 0.06;
    right.hand.rotation.z = 0.36 + Math.sin(time * 2.4) * 0.15;
    front.hip.rotation.x = -0.59 + sway * 0.05;
    back.hip.rotation.x = -0.17 - sway * 0.065;
  }
  return {
    robotGroup, pose,
    dispose() {
      geometry.forEach(g => g.dispose());
      materials.forEach(m => m.dispose());
      texture.dispose();
      halo.dispose();
    },
  };
}
