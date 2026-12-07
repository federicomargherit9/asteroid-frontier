/* =========================================================
   RNG — generatore deterministico per replay e seed fissi
   ========================================================= */
export function hashSeed(value = 0) {
  let h = (Number(value) || 0) | 0;
  h = Math.imul(h ^ (h >>> 16), 0x7feb352d);
  h = Math.imul(h ^ (h >>> 15), 0x846ca68b);
  return (h ^ (h >>> 16)) >>> 0;
}

export function mulberry32(seed = 0) {
  let a = hashSeed(seed);
  return function rand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function rngFor(seed, stream = 0) {
  return mulberry32(hashSeed(seed) ^ hashSeed(stream + 1));
}