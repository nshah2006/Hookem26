import * as THREE from "three";
import { hotRGB, sulcToBg } from "./colormap";

export interface HemiData {
  coords: number[];
  faces: number[];
  sulc: number[];
  n_verts: number;
  n_faces: number;
}

export interface FsAverageJson {
  left: HemiData;
  right: HemiData;
}

export interface HemiMesh extends THREE.Mesh {
  userData: {
    sulcBg: Float32Array;
    nVerts: number;
  };
}

export function buildHemi(hemiData: HemiData): HemiMesh {
  const geom = new THREE.BufferGeometry();
  const coords = new Float32Array(hemiData.coords);
  const faces = new Uint32Array(hemiData.faces);
  geom.setAttribute("position", new THREE.BufferAttribute(coords, 3));
  geom.setIndex(new THREE.BufferAttribute(faces, 1));
  const sulcBg = sulcToBg(hemiData.sulc);
  geom.setAttribute("color", new THREE.BufferAttribute(sulcBg.slice(), 3));
  geom.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 1.0,
    metalness: 0,
    flatShading: false,
  });
  const mesh = new THREE.Mesh(geom, mat) as unknown as HemiMesh;
  mesh.userData = { sulcBg, nVerts: hemiData.n_verts };
  return mesh;
}

export function applyActivation(
  mesh: HemiMesh,
  activation: Float32Array,
  threshold = 0.35,
  ramp = 0.05,
) {
  const colorAttr = mesh.geometry.getAttribute("color") as THREE.BufferAttribute;
  const colorArr = colorAttr.array as Float32Array;
  const sulcBg = mesh.userData.sulcBg;
  let amin = Infinity;
  let amax = -Infinity;
  for (const v of activation) {
    if (v < amin) amin = v;
    if (v > amax) amax = v;
  }
  const range = amax - amin + 1e-8;
  for (let i = 0; i < activation.length; i++) {
    const t = (activation[i] - amin) / range;
    // Sharp threshold like nilearn plot_surf_stat_map: bg below, remap [threshold,1]→[0,1] of hot above.
    const bg = i * 3;
    if (t < threshold) {
      colorArr[bg] = sulcBg[bg];
      colorArr[bg + 1] = sulcBg[bg + 1];
      colorArr[bg + 2] = sulcBg[bg + 2];
      continue;
    }
    const tRemap = (t - threshold) / (1 - threshold);
    const [r, g, b] = hotRGB(tRemap);
    // Small ramp near threshold for antialiasing edge.
    const a = Math.min(1, (t - threshold) / ramp);
    colorArr[bg] = r * a + sulcBg[bg] * (1 - a);
    colorArr[bg + 1] = g * a + sulcBg[bg + 1] * (1 - a);
    colorArr[bg + 2] = b * a + sulcBg[bg + 2] * (1 - a);
  }
  colorAttr.needsUpdate = true;
}

export function resetToBg(mesh: HemiMesh) {
  const colorAttr = mesh.geometry.getAttribute("color") as THREE.BufferAttribute;
  (colorAttr.array as Float32Array).set(mesh.userData.sulcBg);
  colorAttr.needsUpdate = true;
}

export function randomBlobActivation(mesh: HemiMesh, nBlobs = 4): Float32Array {
  const coords = mesh.geometry.getAttribute("position").array as Float32Array;
  const n = mesh.userData.nVerts;
  const act = new Float32Array(n);
  const centers: [number, number, number, number][] = [];
  for (let b = 0; b < nBlobs; b++) {
    const i = Math.floor(Math.random() * n);
    centers.push([
      coords[i * 3],
      coords[i * 3 + 1],
      coords[i * 3 + 2],
      15 + Math.random() * 15,
    ]);
  }
  for (let i = 0; i < n; i++) {
    let s = 0;
    const x = coords[i * 3];
    const y = coords[i * 3 + 1];
    const z = coords[i * 3 + 2];
    for (const [cx, cy, cz, sigma] of centers) {
      const dx = x - cx;
      const dy = y - cy;
      const dz = z - cz;
      s += Math.exp(-(dx * dx + dy * dy + dz * dz) / (2 * sigma * sigma));
    }
    act[i] = s;
  }
  return act;
}
