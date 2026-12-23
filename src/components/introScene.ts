import * as THREE from 'three';

const portraitRadius = 0.77;
const segments = 32;

// A flat, front-facing screen. Only the aperture changes shape. All points
// sample the same undistorted 16:9 frame, including during the transition.
function screenGeometry() {
  const geometry = new THREE.CircleGeometry(1, 4 * (segments + 1));
  const { position, uv } = geometry.attributes;
  function resize(open: number) {
    const w = THREE.MathUtils.lerp(portraitRadius, 0.98, open);
    const h = THREE.MathUtils.lerp(portraitRadius, 0.98 * 9 / 16, open);
    const radius = THREE.MathUtils.lerp(portraitRadius, 0.065, open);
    for (let i = 0; i < position.count - 1; i++) {
      const side = Math.floor(i / (segments + 1)) % 4;
      const angle = (side + (i % (segments + 1)) / segments) * Math.PI / 2;
      const x = Math.cos(angle) * radius + (side === 0 || side === 3 ? 1 : -1) * (w - radius);
      const y = Math.sin(angle) * radius + (side < 2 ? 1 : -1) * (h - radius);
      position.setXY(i + 1, x, y);
      uv.setXY(i + 1, 0.5 + x / (2 * h * 16 / 9), 0.5 + y / (2 * h));
    }
    position.needsUpdate = uv.needsUpdate = true;
  }
  resize(0);
  return { geometry, resize };
}

export function mountIntro(canvas: HTMLCanvasElement, context: WebGL2RenderingContext, video: HTMLVideoElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true });
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 12);
  camera.position.z = 5;
  const texture = new THREE.VideoTexture(video);
  texture.colorSpace = THREE.SRGBColorSpace;
  const still = new THREE.TextureLoader().load(video.poster, invalidate);
  still.colorSpace = THREE.SRGBColorSpace;
  still.generateMipmaps = false;
  still.minFilter = THREE.LinearFilter;
  const screen = screenGeometry();
  const portrait = new THREE.Mesh(screen.geometry, new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }));
  portrait.position.set(0, 0.04, 1.1);
  scene.add(portrait);

  const rig = new THREE.Group();
  rig.position.y = 0.04;
  scene.add(rig);
  scene.add(new THREE.HemisphereLight(0xd3e9ff, 0x442a87, 1.15));
  function light(color: number, x: number, y: number) {
    const key = new THREE.DirectionalLight(color, 2.4);
    key.position.set(x, y, 1.2);
    scene.add(key);
  }
  light(0x47f5ff, -2, 1);
  light(0xb681ff, 2, -0.5);

  const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.788, 0.025, 12, 160),
    new THREE.MeshStandardMaterial({ color: 0x465276, roughness: 0.26, metalness: 0.38 }));
  rig.add(bezel);

  function arc(parent: THREE.Group, radius: number, tube: number, color: number, length = 2 * Math.PI) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 6, 160, length),
      new THREE.MeshBasicMaterial({ color }));
    parent.add(ring);
    return ring;
  }
  arc(rig, 0.773, 0.003, 0xcbf9ff).position.z = 0.03;
  arc(rig, 0.806, 0.004, 0x63f4ff, 1.76).rotation.z = 1.58;
  arc(rig, 0.806, 0.004, 0xc09aff, 1.53).rotation.z = -1.52;

  // Tilt the orbital paths in 3D, keeping the camera and video locked.
  const orbit = new THREE.Group();
  rig.add(orbit);
  const paths = [
    { radius: 0.966, tilt: 0.48, twist: 0.56, phase: 2.15, color: 0x70fbff, speed: 0.115 },
    { radius: 0.925, tilt: -0.42, twist: -0.73, phase: 0.15, color: 0xbb9bff, speed: -0.085 },
  ].map(({ radius, tilt, twist, phase, color, speed }) => {
    const path = new THREE.Group();
    path.rotation.set(tilt, 0, twist, 'ZXY');
    orbit.add(path);
    const track = arc(path, radius, 0.0018, color);
    track.material.transparent = true;
    track.material.opacity = 0.55;
    const satellite = new THREE.Group();
    path.add(satellite);
    const planet = new THREE.Mesh(new THREE.SphereGeometry(0.026, 24, 16),
      new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.4, roughness: 0.2 }));
    planet.position.x = radius;
    satellite.add(planet);
    arc(satellite, radius, 0.0036, color, 0.41).rotation.z = speed > 0 ? -0.41 : 0;
    return { satellite, phase, speed };
  });

  const target = new THREE.Vector2();
  function point(event: PointerEvent) {
    if (event.pointerType !== 'mouse' || expanded || !running) return;
    const rect = canvas.getBoundingClientRect();
    target.set((event.clientY - rect.top) / rect.height - 0.5,
      (event.clientX - rect.left) / rect.width - 0.5).clampScalar(-0.6, 0.6);
  }
  function reset() { target.set(0, 0); }

  let running = false, animated = false, expanded = false;
  let time = 0, last = 0, frame = 0, progress = 0;
  function draw(now: number) {
    frame = 0;
    if (!running) return;
    const fps = video.paused && progress === Number(expanded) ? 20 : 30;
    if (now - last < 1000 / fps - 1) {
      frame = requestAnimationFrame(draw);
      return;
    }
    const dt = Math.min((now - last) / 1000, 0.08);
    last = now;
    const end = expanded ? 1 : 0;
    if (progress !== end) {
      progress = animated ? THREE.MathUtils.clamp(progress + (expanded ? 1 : -1) * dt / 0.42, 0, 1) : end;
      const open = THREE.MathUtils.smootherstep(progress, 0, 1);
      screen.resize(open);
      portrait.position.y = 0.04 + open * 0.09;
      rig.scale.setScalar(1 - open * 0.6);
      rig.visible = open < 1;
    }
    if (animated && rig.visible) {
      time += dt;
      orbit.rotation.x = THREE.MathUtils.damp(orbit.rotation.x, target.x * 0.18, 5, dt);
      orbit.rotation.y = THREE.MathUtils.damp(orbit.rotation.y, target.y * 0.18, 5, dt);
      for (const { satellite, phase, speed } of paths) satellite.rotation.z = phase + speed * time;
    }
    // The exact same final-frame texture is shown on the next visit in this tab.
    const showStill = video.ended && still.image;
    const source = !showStill && video.readyState >= video.HAVE_CURRENT_DATA && !video.error ? texture : still;
    if (source === texture || still.image) {
      if (portrait.material.map !== source) {
        portrait.material.map = source;
        portrait.material.needsUpdate = true;
      }
      renderer.render(scene, camera);
      canvas.hidden = false;
    }
    if (progress !== end || (animated && rig.visible) || !video.paused) frame = requestAnimationFrame(draw);
  }
  function invalidate() {
    if (running && !frame) frame = requestAnimationFrame(draw);
  }
  function resize() {
    // Supersample the high-resolution video, even on standard density screens.
    const side = Math.min(1152, Math.round(canvas.parentElement!.clientWidth * 2));
    renderer.setSize(side, side, false);
    invalidate();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas.parentElement!);
  resize();
  window.addEventListener('pointermove', point);
  document.documentElement.addEventListener('pointerleave', reset);
  const events = ['loadeddata', 'playing', 'pause', 'seeked', 'ended'];
  events.forEach(name => video.addEventListener(name, invalidate));
  return {
    update(visible: boolean, motion: boolean, open: boolean) {
      running = visible;
      animated = motion;
      expanded = open;
      invalidate();
    },
    dispose() {
      running = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('pointermove', point);
      document.documentElement.removeEventListener('pointerleave', reset);
      events.forEach(name => video.removeEventListener(name, invalidate));
      scene.traverse(object => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          object.material.dispose();
        }
      });
      texture.dispose();
      still.dispose();
      // A runtime reduced-motion change can reuse this canvas and its unpack state.
      if (!context.isContextLost()) renderer.resetState();
      renderer.dispose();
    },
  };
}
