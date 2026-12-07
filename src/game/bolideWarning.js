/* =========================================================
   BOLIDE WARNING — convergenza stimata, non sola distanza
   ---------------------------------------------------------
   L'avviso nasce quando il punto di massimo avvicinamento previsto
   entra nel raggio d'urto con un margine di manovra. La stima usa la
   velocita' relativa corrente, quindi resta utile anche con lo sciame.
   ========================================================= */

const HORIZON = 5.0;
const WARNING_LEAD = 3.2;
const MISS_MARGIN = 10;

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

export function predictBolideThreat(bolide, ship, opts = {}) {
  if (!bolide || !bolide.alive || !ship) return null;
  const horizon = opts.horizon ?? HORIZON;
  const warningLead = opts.warningLead ?? WARNING_LEAD;
  const missMargin = opts.missMargin ?? MISS_MARGIN;
  const px = bolide.mesh.position;
  const rx = px.x - ship.pos.x;
  const ry = px.y - ship.pos.y;
  const rz = px.z - ship.pos.z;
  const vx = (bolide.vel?.x || 0) - (ship.vx || 0);
  const vy = (bolide.vel?.y || 0) - (ship.vy || 0);
  const vz = (bolide.vel?.z || 0) + (ship.speed || 0);
  const denom = vx * vx + vy * vy + vz * vz;
  if (denom < 0.0001) return null;
  const t = clamp(-(rx * vx + ry * vy + rz * vz) / denom, 0, horizon);
  if (t <= 0.02) return null;
  const cx = rx + vx * t;
  const cy = ry + vy * t;
  const cz = rz + vz * t;
  const miss = Math.hypot(cx, cy, cz);
  const hitRadius = (bolide.radius || 5) * 0.8 + 4.8;
  const threshold = hitRadius + missMargin;
  const probable = miss <= threshold;
  if (!probable) return null;

  // Il lato del varco e' opposto al punto previsto di passaggio: se il
  // bolide passa a sinistra, il varco utile e' a destra.
  let gap = 'DESTRA';
  if (Math.abs(cy) > Math.abs(cx)) gap = cy >= 0 ? 'BASSO' : 'ALTO';
  else gap = cx < 0 ? 'DESTRA' : 'SINISTRA';
  const bearing = Math.abs(rx) > 10 ? (rx > 0 ? 'DESTRA' : 'SINISTRA') : 'FRONTE';
  const relativeAltitude = Math.round(ry);
  const usable = t >= 2 && t <= warningLead;
  return {
    bolide,
    eta: t,
    miss,
    hitRadius,
    probable,
    usable,
    warningLead: Math.max(0, t),
    direction: bearing,
    relativeAltitude,
    gap,
    cpa: { x: cx, y: cy, z: cz },
    distance: Math.hypot(rx, ry, rz),
  };
}

export function selectBolideThreat(bolides, ship, opts = {}) {
  const warnings = [];
  for (const b of bolides) {
    const threat = predictBolideThreat(b, ship, opts);
    if (threat) warnings.push(threat);
  }
  if (!warnings.length) return null;
  warnings.sort((a, b) => a.eta - b.eta || a.miss - b.miss);
  const nearest = warnings[0];
  return {
    ...nearest,
    count: warnings.length,
    swarm: warnings.length > 1,
    threats: warnings,
    // L'avviso parte entro il preavviso di 3,2 s e resta finche' la
    // convergenza e' probabile. Il primo avviso deve lasciare >= 2 s.
    visible: nearest.eta <= (opts.warningLead ?? WARNING_LEAD),
  };
}

export { WARNING_LEAD, HORIZON };