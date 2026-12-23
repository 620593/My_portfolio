import * as THREE from 'three';
import { createRobot } from './RobotModel';

export function mountScene(canvas: HTMLCanvasElement, context: WebGL2RenderingContext, onReady: () => void) {
  const small = matchMedia('(max-width: 760px), (pointer: coarse)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true });
  renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio, small ? 1 : 1.25), small ? 1.25 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = !small;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
  const robot = createRobot();
  scene.add(robot.robotGroup);
  scene.add(new THREE.HemisphereLight(0xddeeff, 0xa4baff, 1.5));
  function studio(color: number, intensity: number, x: number, y: number, z: number) {
    const lamp = new THREE.DirectionalLight(color, intensity);
    lamp.position.set(x, y, z);
    scene.add(lamp);
    return lamp;
  }
  const key = studio(0xfff8ec, 3.05, -4, 6, 4);
  key.castShadow = !small;
  key.shadow.mapSize.set(512, 512);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 16;
  key.shadow.normalBias = 0.025;
  key.shadow.bias = -0.00025;
  studio(0x31ddff, 3.35, -4, 0, -3);
  studio(0x9267ff, 4.2, 4, 2, -3);
  studio(0xb7cbff, 0.76, 4, 1, 3);

  let paused = false;
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    // Fit both the antennae and the waving hand, even in a narrow column.
    const span = Math.max(7.48, 5.96 / camera.aspect);
    camera.position.z = span / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    if (paused) renderer.render(scene, camera);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  const target = new THREE.Vector2();
  const gaze = new THREE.Vector2();
  function pointer(event: PointerEvent) {
    if (!visible || paused || event.pointerType === 'touch') return;
    const rect = canvas.getBoundingClientRect();
    target.set((event.clientX - rect.left) / rect.width * 2 - 1,
      (event.clientY - rect.top) / rect.height * 2 - 1).clampScalar(-1, 1);
  }
  const recenter = () => target.set(0, 0);
  let visible = false, ready = false;
  let frame = 0, last = 0, time = 0;
  const interval = 1000 / (small ? 24 : 30);
  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    if (now - last < interval - 1) return;
    const dt = Math.min((now - last) / 1000, 0.08);
    last = now;
    time += dt;
    gaze.lerp(target, 1 - Math.exp(-5 * dt));
    robot.pose(time, gaze.x, gaze.y);
    renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      onReady();
    }
  }
  function updateLoop() {
    cancelAnimationFrame(frame);
    if (!paused && visible && !document.hidden) {
      last = performance.now() - interval;
      frame = requestAnimationFrame(draw);
    }
  }
  const viewport = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) recenter();
    updateLoop();
  });
  viewport.observe(canvas);
  window.addEventListener('pointermove', pointer, { passive: true });
  document.documentElement.addEventListener('pointerleave', recenter);
  document.addEventListener('visibilitychange', updateLoop);

  function dispose() {
    cancelAnimationFrame(frame);
    observer.disconnect();
    viewport.disconnect();
    document.removeEventListener('visibilitychange', updateLoop);
    window.removeEventListener('pointermove', pointer);
    document.documentElement.removeEventListener('pointerleave', recenter);
    robot.dispose();
    key.shadow.dispose();
    renderer.dispose();
  }
  return {
    dispose,
    pause(value: boolean) {
      paused = value;
      updateLoop();
    },
  };
}
