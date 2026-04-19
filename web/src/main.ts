import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  applyActivation,
  buildHemi,
  randomBlobActivation,
  type FsAverageJson,
  type HemiMesh,
} from "./brain";
import { liveMarkets, renderMarkets, renderHotMarkets } from "./markets";
import { liveActivity, renderActivity } from "./activity";
import { marketHistories, renderCharts } from "./charts";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111114);

const appEl = document.getElementById("app")!;

const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 2000);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(devicePixelRatio);
appEl.appendChild(renderer.domElement);

const resize = () => {
  const w = appEl.clientWidth || 1;
  const h = appEl.clientHeight || 1;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
};
new ResizeObserver(resize).observe(appEl);
resize();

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

renderMarkets(document.getElementById("market-list")!, liveMarkets);
renderActivity(document.getElementById("activity-list")!, liveActivity);
renderCharts(document.getElementById("chart-list")!, marketHistories);
renderHotMarkets(document.getElementById("hot-markets")!, liveMarkets);

async function main() {
  const res = await fetch("/fsaverage5.json");
  if (!res.ok) {
    console.error("failed to load mesh json");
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
  for (const m of hemis) applyActivation(m, randomBlobActivation(m));

  const toggleBtn = document.getElementById("toggleRotate") as HTMLButtonElement;
  toggleBtn.addEventListener("click", () => {
    controls.autoRotate = !controls.autoRotate;
    toggleBtn.textContent = controls.autoRotate ? "pause rotate" : "resume rotate";
  });
}

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();

main().catch((e: unknown) => {
  console.error(e);
});
