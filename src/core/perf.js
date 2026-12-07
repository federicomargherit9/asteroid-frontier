/* =========================================================
   PERF — p95 frame time e tempi delle fasi
   ========================================================= */
export function percentile(values, p = 0.95) {
  if (!values.length) return 0;
  const sorted = values.slice().sort((a, b) => a - b);
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.ceil(p * sorted.length) - 1));
  return sorted[idx];
}

export class FrameProfiler {
  constructor(windowSize = 180) {
    this.windowSize = Math.max(30, windowSize);
    this.frames = [];
    this.phases = { radar: [], dom: [], scene3d: [] };
  }

  frame(ms) {
    if (!Number.isFinite(ms) || ms < 0) return;
    this.frames.push(ms);
    if (this.frames.length > this.windowSize) this.frames.shift();
  }

  phase(name, ms) {
    if (!Number.isFinite(ms) || ms < 0) return;
    if (!this.phases[name]) this.phases[name] = [];
    this.phases[name].push(ms);
    if (this.phases[name].length > this.windowSize) this.phases[name].shift();
  }

  p95(name = 'frame') {
    return percentile(name === 'frame' ? this.frames : (this.phases[name] || []), 0.95);
  }

  count() { return this.frames.length; }

  snapshot() {
    return {
      count: this.frames.length,
      p50Frame: percentile(this.frames, 0.5),
      p95Frame: this.p95('frame'),
      p95Radar: this.p95('radar'),
      p95Dom: this.p95('dom'),
      p953d: this.p95('scene3d'),
    };
  }

  reset() {
    this.frames.length = 0;
    Object.values(this.phases).forEach((a) => { a.length = 0; });
  }
}