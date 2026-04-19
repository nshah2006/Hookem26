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

export function hotRGB(t: number): [number, number, number] {
  const clamped = Math.max(0, Math.min(1, t));
  if (clamped < 0.375) return [clamped / 0.375, 0, 0];
  if (clamped < 0.75) return [1, (clamped - 0.375) / 0.375, 0];
  return [1, 1, (clamped - 0.75) / 0.25];
}
