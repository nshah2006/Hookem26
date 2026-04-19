import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  applyActivation,
  buildHemi,
  randomBlobActivation,
  resetToBg,
  type FsAverageJson,
  type HemiMesh,
} from "./brain";
import { liveMarkets, renderMarkets } from "./markets";

const statusEl = document.getElementById("status")!;
const setStatus = (s: string) => (statusEl.textContent = s);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111114);

const appEl = document.getElementById("app")!;
const canvasSize = () => ({ w: appEl.clientWidth, h: appEl.clientHeight });
const { w: initW, h: initH } = canvasSize();

const camera = new THREE.PerspectiveCamera(35, initW / initH, 0.1, 2000);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(devicePixelRatio);
renderer.setSize(initW, initH);
appEl.appendChild(renderer.domElement);

// RAS convention: +X right, +Y anterior (front), +Z superior (up).
// Put "up" on Z so auto-rotate orbits around the vertical brain axis.
camera.up.set(0, 0, 1);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.enableRotate = false;
controls.enableZoom = false;
controls.enablePan = false;
controls.autoRotate = true;
controls.autoRotateSpeed = 1.2;

scene.add(new THREE.AmbientLight(0xffffff, 0.55));
const key = new THREE.DirectionalLight(0xffffff, 0.9);
key.position.set(1, 1, 2);
scene.add(key);
const fill = new THREE.DirectionalLight(0x99bbff, 0.35);
fill.position.set(-1, -0.5, -1);
scene.add(fill);

addEventListener("resize", () => {
  const { w, h } = canvasSize();
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
});

renderMarkets(document.getElementById("market-list")!, liveMarkets);

async function main() {
  setStatus("fetching fsaverage5.json…");
  const res = await fetch("/fsaverage5.json");
  if (!res.ok) {
    setStatus("failed to load mesh json");
    return;
  }
  const data = (await res.json()) as FsAverageJson;

  const leftMesh = buildHemi(data.left);
  const rightMesh = buildHemi(data.right);
  const group = new THREE.Group();
  group.add(leftMesh);
  group.add(rightMesh);

  const bbox = new THREE.Box3().setFromObject(group);
  const center = bbox.getCenter(new THREE.Vector3());
  const size = bbox.getSize(new THREE.Vector3());
  group.position.sub(center);
  const radius = size.length() * 0.5;
  // Anterior view: camera sits on +Y axis, frontal lobe faces us.
  camera.position.set(0, radius * 2.6, 0);
  camera.lookAt(0, 0, 0);
  controls.target.set(0, 0, 0);
  controls.update();

  scene.add(group);

  const hemis: HemiMesh[] = [leftMesh, rightMesh];

  function randomize() {
    for (const m of hemis) applyActivation(m, randomBlobActivation(m));
  }

  document.getElementById("randomize")!.addEventListener("click", randomize);
  document.getElementById("clear")!.addEventListener("click", () => {
    for (const m of hemis) resetToBg(m);
  });
  document.getElementById("toggleRotate")!.addEventListener("click", () => {
    controls.autoRotate = !controls.autoRotate;
  });

  setStatus(`fsaverage5 loaded — ${data.left.n_verts + data.right.n_verts} verts`);
  randomize();
}

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();

main().catch((e: unknown) => {
  console.error(e);
  setStatus("error: " + (e instanceof Error ? e.message : String(e)));
});
