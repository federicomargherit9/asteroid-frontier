/* =========================================================
   MAPPA STRATEGICA DELLA MISSIONE — stile computer di bordo
   ========================================================= */
import { ZONES } from '../core/story.js';

export class MapView {
  constructor() {
    this.canvas = document.getElementById('map-canvas');
    this.ctx = this.canvas?.getContext('2d') || null;
    this.payload = null;
    this.time = 0;
  }

  open(payload) {
    this.payload = payload;
    this.time = 0;
    requestAnimationFrame(() => {
      this.resize();
      this.draw();
    });
  }

  resize() {
    if (!this.canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = this.canvas.clientWidth || 640;
    const h = this.canvas.clientHeight || 340;
    this.canvas.width = w * dpr;
    this.canvas.height = h * dpr;
    this.w = w; this.h = h;
    this.ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  draw(dt = 0) {
    const ctx = this.ctx;
    if (!ctx || !this.payload) return;
    this.time += dt;
    const w = this.w || 640;
    const h = this.h || 340;
    const data = this.payload;
    const padX = Math.max(46, w * 0.08);
    const midY = h * 0.52;
    const usable = w - padX * 2;
    const seg = usable / ZONES.length;

    ctx.clearRect(0, 0, w, h);

    // griglia
    ctx.strokeStyle = 'rgba(95,231,255,0.06)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 32) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += 32) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // stelle
    for (let i = 0; i < 70; i += 1) {
      const x = ((i * 137.5) % w);
      const y = ((i * 89.7) % h);
      ctx.fillStyle = `rgba(190,225,255,${0.12 + ((i * 7) % 10) / 40})`;
      ctx.fillRect(x, y, 1.2, 1.2);
    }

    const nodePos = (i) => ({
      x: padX + i * seg,
      y: midY + Math.sin(i * 1.15 - 0.4) * h * 0.15,
    });

    // percorso
    ctx.strokeStyle = 'rgba(95,231,255,0.18)';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i <= ZONES.length; i += 1) {
      const p = nodePos(i);
      if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();

    // settori
    ZONES.forEach((z, i) => {
      const a = nodePos(i);
      const b = nodePos(i + 1);
      const completed = i < data.checkpoint;
      const current = i === data.zoneIdx;
      ctx.strokeStyle = completed ? 'rgba(85,230,165,0.75)' : current ? 'rgba(74,140,255,0.85)' : 'rgba(255,154,60,0.35)';
      ctx.lineWidth = current ? 4 : 3;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      // etichette settore
      ctx.save();
      ctx.translate((a.x + b.x) / 2, a.y - 30);
      ctx.textAlign = 'center';
      ctx.font = '8px Consolas, monospace';
      ctx.fillStyle = current ? 'rgba(215,236,255,0.95)' : 'rgba(124,154,181,0.65)';
      const label = z.name.length > 18 ? `${z.name.slice(0, 17)}…` : z.name;
      ctx.fillText(label, 0, 0);
      ctx.fillStyle = completed ? 'rgba(85,230,165,0.8)' : current ? 'rgba(74,140,255,0.9)' : 'rgba(255,154,60,0.55)';
      ctx.fillText(`${i + 1}`, 0, 12);
      ctx.restore();

      // zona pericolosa
      if (i >= 2 && i <= 4) {
        ctx.fillStyle = 'rgba(255,77,94,0.09)';
        ctx.beginPath();
        ctx.ellipse((a.x + b.x) / 2, a.y + 6, seg * 0.36, 18, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // checkpoint
    for (let i = 0; i <= ZONES.length; i += 1) {
      const p = nodePos(i);
      const done = i <= data.checkpoint && (i < data.zoneIdx || i <= data.checkpoint - 1) && i <= ZONES.length;
      const isCurrent = i === data.checkpoint;
      ctx.beginPath();
      ctx.arc(p.x, p.y, i === 0 ? 8 : 10, 0, Math.PI * 2);
      ctx.fillStyle = i === 0 ? '#55e6a5' : done ? '#55e6a5' : 'rgba(255,154,60,0.25)';
      ctx.fill();
      ctx.strokeStyle = done ? '#9dffd1' : '#ff9a3c';
      ctx.lineWidth = 2;
      ctx.stroke();
      if (isCurrent) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 15 + Math.sin(this.time * 3) * 2, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(74,140,255,0.9)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      if (i > 0 && i <= ZONES.length) {
        ctx.fillStyle = 'rgba(124,154,181,0.85)';
        ctx.textAlign = 'center';
        ctx.font = '7px Consolas, monospace';
        const name = ZONES[i - 1].checkpoint.name.split('·')[0].trim();
        ctx.fillText(name, p.x, p.y + 26);
      }
    }

    // Marte e destinazione
    const start = nodePos(0);
    ctx.fillStyle = 'rgba(255,140,90,0.85)';
    ctx.beginPath();
    ctx.arc(start.x - 18, start.y - 6, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,154,60,0.9)';
    ctx.font = '8px Consolas, monospace';
    ctx.textAlign = 'left';
    ctx.fillText('MARTE', start.x - 34, start.y + 22);

    const end = nodePos(ZONES.length);
    ctx.strokeStyle = 'rgba(178,124,255,0.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(end.x, end.y, 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(178,124,255,0.95)';
    ctx.textAlign = 'right';
    ctx.fillText('ORIGINE', end.x + 8, end.y + 30);

    // POI del settore corrente
    if (data.world && data.world.pois) {
      const a = nodePos(data.zoneIdx);
      const b = nodePos(data.zoneIdx + 1);
      data.world.pois.forEach((poi) => {
        if (poi.type === 'checkpoint' || poi.destroyed) return;
        const frac = Math.min(0.96, Math.max(0.04, Math.abs(poi.z) / data.world.length));
        const x = a.x + (b.x - a.x) * frac;
        const y = a.y + (b.y - a.y) * frac;
        let color = '#d8e8f5';
        let label = 'POI';
        if (poi.type === 'science') { color = '#55e6a5'; label = 'SCIENZA'; }
        if (poi.type === 'wreck') { color = '#d8e8f5'; label = 'RELITTO'; }
        if (poi.type === 'anomaly') { color = '#b27cff'; label = 'ANOMALIA'; }
        ctx.fillStyle = color;
        ctx.globalAlpha = poi.discovered ? 1 : 0.32;
        ctx.save();
        ctx.translate(x, y - 16);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-3, -3, 6, 6);
        ctx.restore();
        ctx.globalAlpha = 1;
        if (poi.discovered) {
          ctx.fillStyle = color;
          ctx.font = '7px Consolas, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(label, x, y - 4);
        }
      });

      // asteroidi importanti e zone pericolose rilevate
      const aNode = nodePos(data.zoneIdx);
      const bNode = nodePos(data.zoneIdx + 1);
      (data.world.obstacles || []).filter((o) => o.alive && o.big && o.type !== 'drone').slice(0, 12).forEach((ast) => {
        const frac = Math.min(0.98, Math.max(0.02, Math.abs(ast.mesh.position.z) / data.world.length));
        const x = aNode.x + (bNode.x - aNode.x) * frac;
        const y = aNode.y + (bNode.y - aNode.y) * frac;
        ctx.fillStyle = 'rgba(255,154,60,0.85)';
        ctx.beginPath();
        ctx.arc(x, y - 10, 2.2, 0, Math.PI * 2);
        ctx.fill();
      });

      // anomalie attive
      if (data.hazards?.anomalies) {
        data.hazards.anomalies.forEach((an) => {
          const frac = Math.min(0.98, Math.max(0.02, Math.abs(an.pos.z) / data.world.length));
          const x = aNode.x + (bNode.x - aNode.x) * frac;
          const y = aNode.y + (bNode.y - aNode.y) * frac;
          ctx.strokeStyle = 'rgba(178,124,255,0.8)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(x, y - 24, 6, 0, Math.PI * 2);
          ctx.stroke();
        });
      }

      // prossimo obiettivo evidenziato
      const nextFrac = Math.min(1, Math.max(0, data.zoneProgress || 0));
      const nx = aNode.x + (bNode.x - aNode.x) * nextFrac;
      const ny = aNode.y + (bNode.y - aNode.y) * nextFrac;
      ctx.strokeStyle = 'rgba(95,231,255,0.45)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(nx, ny);
      ctx.lineTo(bNode.x, bNode.y);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // posizione nave
    const zi = Math.min(ZONES.length - 1, data.zoneIdx);
    const a = nodePos(zi);
    const b = nodePos(zi + 1);
    const frac = Math.min(1, Math.max(0, data.zoneProgress));
    const sx = a.x + (b.x - a.x) * frac;
    const sy = a.y + (b.y - a.y) * frac;

    ctx.save();
    ctx.translate(sx, sy);
    ctx.shadowColor = '#5fe7ff';
    ctx.shadowBlur = 18;
    ctx.fillStyle = '#bfefff';
    ctx.beginPath();
    ctx.moveTo(0, -9);
    ctx.lineTo(7, 7);
    ctx.lineTo(0, 3);
    ctx.lineTo(-7, 7);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = 'rgba(95,231,255,0.65)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(sx, sy, 16 + Math.sin(this.time * 3) * 2.5, 0, Math.PI * 2);
    ctx.stroke();

    // percentuale grande
    ctx.textAlign = 'left';
    ctx.font = '800 30px Consolas, monospace';
    ctx.fillStyle = 'rgba(95,231,255,0.9)';
    ctx.fillText(`${Math.round(data.missionProgress * 100)}%`, 14, h - 14);
    ctx.font = '8px Consolas, monospace';
    ctx.fillStyle = 'rgba(124,154,181,0.85)';
    ctx.fillText('ATTRAVERSAMENTO FASCIA', 14, h - 30);
    if (Number.isFinite(data.distanceTraveled)) {
      ctx.textAlign = 'right';
      ctx.fillStyle = 'rgba(85,230,165,0.85)';
      ctx.fillText(`PERCORSA ${(data.distanceTraveled / 100).toFixed(0)} KM`, w - 14, h - 30);
      ctx.fillStyle = 'rgba(255,154,60,0.85)';
      ctx.fillText(`RIMANENTE ${(data.distanceRemaining / 100).toFixed(0)} KM`, w - 14, h - 14);
      ctx.textAlign = 'left';
    }
  }

  /** animazione continua della mappa */
  tick(dt) {
    if (!this.payload) return;
    this.draw(dt);
  }
}
