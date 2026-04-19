export function sulcToBg(sulc: Float32Array | number[]): Float32Array {
  let lo = Infinity;
  let hi = -Infinity;
  for (const v of sulc) {
    if (v < lo) lo = v;
    if (v > hi) hi = v;
  }
  const range = hi - lo + 1e-8;
  const rgb = new Float32Array(sulc.length * 3);
  for (let i = 0; i < sulc.length; i++) {
    const n = (sulc[i] - lo) / range;
    const g = 1 - n;
    rgb[i * 3] = g;
    rgb[i * 3 + 1] = g;
    rgb[i * 3 + 2] = g;
  }
  return rgb;
}

// matplotlib "hot" cmap: black→red→yellow→white, breakpoints at 0.365079 and 0.746032.
export function hotRGB(t: number): [number, number, number] {
  const c = Math.max(0, Math.min(1, t));
  const r = c < 0.365079 ? 0.0416 + (1 - 0.0416) * (c / 0.365079) : 1;
  const g = c < 0.365079 ? 0 : c < 0.746032 ? (c - 0.365079) / (0.746032 - 0.365079) : 1;
  const b = c < 0.746032 ? 0 : (c - 0.746032) / (1 - 0.746032);
  return [r, g, b];
}
