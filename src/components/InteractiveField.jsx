import { useEffect, useRef } from 'react';

/**
 * Curated unique BIT — Computer Technology silkscreen designations + binary bytes.
 * Shuffled deterministically per viewport and assigned WITHOUT repetition so every
 * energized motherboard component displays a unique CompTech identifier.
 */
const COMPTECH_LABELS = [
  // Motherboard, CPU & Computer Architecture
  'CPU',
  'ALU',
  'RAM',
  'ROM',
  'BIOS',
  'UEFI',
  'CMOS',
  'VRM',
  'PCIe',
  'SATA',
  'NVMe',
  'DDR5',
  'CACHE',
  'IRQ',
  'DMA',
  'FPU',
  'MMU',
  'SOC',
  'VRAM',
  'BUS',
  // Digital Logic, Embedded & Board Signals
  'CLK',
  'VCC',
  'GND',
  'GPIO',
  'PWM',
  'ADC',
  'DAC',
  'UART',
  'SPI',
  'I2C',
  'MUX',
  'XOR',
  'NAND',
  'REG',
  'TTL',
  'SMD',
  'QFP',
  'PCB',
  'TX/RX',
  'MOSFET',
  // Networking & Memory
  'TCP/IP',
  'MAC',
  'NIC',
  'LAN',
  'DNS',
  'SRAM',
  'EEPROM',
  'BIOS_CS',
  // Unique Binary Bytes (01001010 = ASCII 'J')
  '01001010',
  '01100101',
  '10110010',
  '00110101',
  '11001001',
  '01010110',
  '10011100',
  '00101110',
  '11100011',
  '01110001',
  '10100101',
  '00011011',
  '01101000',
  '11010100',
];

/**
 * Authentic BIT — Computer Technology Motherboard PCB Canvas.
 * - Burnished PCB Copper (Light Mode) & Gold-Plated Trace Glow (Dark Mode)
 * - Orthogonal + 45° chamfered PCB traces with luminous gliding copper-gold data pulses
 * - Minimalist motherboard components: QFP IC microchips, SMD resistors/capacitors,
 *   3-pin headers, and hollow through-hole solder vias
 * - Every labeled component gets a 100% UNIQUE CompTech term or binary byte (zero duplicates)
 * - Interactive circuit probe energizes nearby traces/parts & reveals silkscreen labels
 * - Expanding concentric digital signal pulse on click
 */
export default function InteractiveField({ subtle = false, focusRight = false }) {
  const canvasRef = useRef(null);
  const signalTheme = 'steel-cobalt-stratified';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const isCoarseMobile = !isFinePointer || window.innerWidth < 768;
    let lastFrameTime = 0;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let traces = [];
    let parts = [];
    let ripples = [];
    let rafId = null;
    let isVisible = true;
    let isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    // Offscreen static PCB buffer — bakes resting traces & parts once so each frame only blits + draws active pulses
    const staticCanvas = document.createElement('canvas');
    const staticCtx = staticCanvas.getContext('2d');

    const pointer = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
      active: false,
      strength: 0,
    };

    const buildMotherboard = () => {
      const step = width < 640 ? 40 : 48;
      const cols = Math.max(6, Math.floor(width / step));
      const rows = Math.max(5, Math.floor(height / step));

      // Deterministic PRNG seeded by viewport bucket
      let seed = Math.floor(width * 17 + height * 11) + (subtle ? 97 : 43);
      const rand = () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
      };

      // Fisher-Yates shuffle of unique CompTech terms & binary bytes
      const labelDeck = [...COMPTECH_LABELS];
      for (let i = labelDeck.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        const tmp = labelDeck[i];
        labelDeck[i] = labelDeck[j];
        labelDeck[j] = tmp;
      }
      let nextLabelIdx = 0;

      const nextTraces = [];
      const partMap = new Map();

      const dirs = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
        [1, 1],
        [1, -1],
        [-1, 1],
        [-1, -1],
      ];

      const pickPartKind = () => {
        const roll = rand();
        if (roll < 0.17) return 'ic'; // QFP microchip with 4-sided pins
        if (roll < 0.34) return 'smd'; // SMD resistor / capacitor
        if (roll < 0.45) return 'header'; // 3-pin jumper header
        return 'via'; // Hollow solder via ring
      };

      const registerPart = (x, y, forceKind = null) => {
        const key = `${Math.round(x)}:${Math.round(y)}`;
        if (!partMap.has(key)) {
          const kind = forceKind || pickPartKind();
          const uniqueLabel =
            nextLabelIdx < labelDeck.length ? labelDeck[nextLabelIdx++] : '';
          partMap.set(key, {
            x,
            y,
            kind,
            horizontal: rand() < 0.5,
            label: uniqueLabel,
            phase: rand() * Math.PI * 2,
          });
        } else if (forceKind === 'ic') {
          partMap.get(key).kind = 'ic';
        }
      };

      // Stratified sector grid guarantees EVERY region (far-left, center, far-right, top, bottom)
      // has balanced motherboard PCB routing with ZERO dead empty voids!
      const sectorCols = subtle ? 4 : width < 640 ? 3 : width >= 1280 ? 6 : 5;
      const sectorRows = subtle ? 3 : width < 640 ? 4 : 4;
      const tracesPerSector = subtle ? 1 : width >= 1280 ? 2 : 1;

      const sectors = [];
      for (let sr = 0; sr < sectorRows; sr++) {
        for (let sc = 0; sc < sectorCols; sc++) {
          for (let k = 0; k < tracesPerSector; k++) {
            sectors.push({ sc, sr });
          }
        }
      }

      for (let t = 0; t < sectors.length; t++) {
        const { sc, sr } = sectors[t];
        const minCol = Math.floor((sc / sectorCols) * cols);
        const maxCol = Math.max(minCol, Math.floor(((sc + 1) / sectorCols) * cols));
        const minRow = Math.floor((sr / sectorRows) * rows);
        const maxRow = Math.max(minRow, Math.floor(((sr + 1) / sectorRows) * rows));

        let gx = minCol + Math.floor(rand() * (maxCol - minCol + 1));
        let gy = minRow + Math.floor(rand() * (maxRow - minRow + 1));
        const pts = [{ x: gx * step, y: gy * step }];

        const segs = 2 + Math.floor(rand() * 3);
        let prevDir = Math.floor(rand() * 4);

        for (let s = 0; s < segs; s++) {
          const useDiag = s > 0 && rand() < 0.36;
          const dirIdx = useDiag
            ? 4 + Math.floor(rand() * 4)
            : (prevDir + (rand() < 0.5 ? 1 : 3)) % 4;
          prevDir = dirIdx;

          const [dx, dy] = dirs[dirIdx];
          const len = useDiag ? 1 : 1 + Math.floor(rand() * 2);
          const nx = Math.max(0, Math.min(cols, gx + dx * len));
          const ny = Math.max(0, Math.min(rows, gy + dy * len));

          if (nx !== gx || ny !== gy) {
            gx = nx;
            gy = ny;
            pts.push({ x: gx * step, y: gy * step });
          }
        }

        if (pts.length < 2) continue;

        let totalLen = 0;
        const segments = [];
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const len = Math.hypot(b.x - a.x, b.y - a.y);
          if (len > 0) {
            segments.push({ a, b, start: totalLen, len });
            totalLen += len;
          }
        }

        if (totalLen < step * 0.8) continue;

        registerPart(pts[0].x, pts[0].y);
        registerPart(pts[pts.length - 1].x, pts[pts.length - 1].y);

        nextTraces.push({
          pts,
          segments,
          totalLen,
          hasPulse: subtle ? t % 2 === 0 : t % 2 === 0 || t % 3 === 1,
          pulsePos: rand() * totalLen,
          pulseSpeed: (subtle ? 0.45 : 0.68) + rand() * 0.6,
          pulseDir: rand() < 0.5 ? 1 : -1,
          isCopper: rand() < 0.62,
        });
      }

      traces = nextTraces;
      parts = Array.from(partMap.values());
    };

    const getPointAt = (trace, dist) => {
      const clamped = Math.max(0, Math.min(trace.totalLen, dist));
      for (let i = 0; i < trace.segments.length; i++) {
        const seg = trace.segments[i];
        if (clamped <= seg.start + seg.len || i === trace.segments.length - 1) {
          const ratio = seg.len > 0 ? (clamped - seg.start) / seg.len : 0;
          return {
            x: seg.a.x + (seg.b.x - seg.a.x) * ratio,
            y: seg.a.y + (seg.b.y - seg.a.y) * ratio,
          };
        }
      }
      return trace.pts[0];
    };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      // Full native Retina DPR up to 2x — static PCB is pre-baked once so 2x is crisp AND fast
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      staticCanvas.width = canvas.width;
      staticCanvas.height = canvas.height;
      if (staticCtx) staticCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      buildMotherboard();
      bakeStaticBoard();
      if (reducedMotion) drawFrame(0);
    };

    // Steel Cobalt CompTech telemetry palette tuned for crisp, balanced visibility across every quadrant
    const getPalette = () => {
      if (isDark) {
        return {
          trace: [186, 196, 212],
          traceAlpha: subtle ? 0.065 : 0.135,
          traceHotAlpha: subtle ? 0.24 : 0.44,
          signal: [104, 164, 223], // Crisp cobalt-ice pulse (#68A4DF)
          padFill: [20, 22, 26],
          glow: 'rgba(104, 164, 223, 0.12)',
          labelColor: [148, 198, 245],
        };
      }
      return {
        trace: [46, 52, 62],
        traceAlpha: subtle ? 0.055 : 0.105,
        traceHotAlpha: subtle ? 0.2 : 0.36,
        signal: [37, 88, 138], // Deep steel cobalt (#25588A)
        padFill: [238, 236, 232],
        glow: 'rgba(37, 88, 138, 0.11)',
        labelColor: [26, 68, 112],
      };
    };

    const drawPartOn = (c, part, rgb, alpha, padFill, energy) => {
      const { x, y, kind, horizontal } = part;
      c.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
      c.fillStyle = `rgb(${padFill[0]}, ${padFill[1]}, ${padFill[2]})`;

      if (kind === 'ic') {
        const half = energy > 0.2 ? 7 : 6.5;
        c.lineWidth = 1.1;

        const offsets = [-3.6, 0, 3.6];
        c.beginPath();
        for (let p = 0; p < offsets.length; p++) {
          const o = offsets[p];
          c.moveTo(x + o, y - half - 2.8);
          c.lineTo(x + o, y - half);
          c.moveTo(x + o, y + half);
          c.lineTo(x + o, y + half + 2.8);
          c.moveTo(x - half - 2.8, y + o);
          c.lineTo(x - half, y + o);
          c.moveTo(x + half, y + o);
          c.lineTo(x + half + 2.8, y + o);
        }
        c.stroke();

        c.fillRect(x - half, y - half, half * 2, half * 2);
        c.strokeRect(x - half, y - half, half * 2, half * 2);

        c.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${Math.min(1, alpha + 0.15)})`;
        c.beginPath();
        c.arc(x - half + 3, y - half + 3, 1.15, 0, Math.PI * 2);
        c.fill();
        return;
      }

      if (kind === 'smd') {
        const w = horizontal ? 10 : 5;
        const h = horizontal ? 5 : 10;
        c.lineWidth = 1.05;
        c.fillRect(x - w / 2, y - h / 2, w, h);
        c.strokeRect(x - w / 2, y - h / 2, w, h);

        c.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha * 0.85})`;
        if (horizontal) {
          c.fillRect(x - w / 2, y - h / 2, 2.2, h);
          c.fillRect(x + w / 2 - 2.2, y - h / 2, 2.2, h);
        } else {
          c.fillRect(x - w / 2, y - h / 2, w, 2.2);
          c.fillRect(x - w / 2, y + h / 2 - 2.2, w, 2.2);
        }
        return;
      }

      if (kind === 'header') {
        const spacing = 4.6;
        c.lineWidth = 0.95;
        if (horizontal) {
          c.fillRect(x - 7.5, y - 3.2, 15, 6.4);
          c.strokeRect(x - 7.5, y - 3.2, 15, 6.4);
        } else {
          c.fillRect(x - 3.2, y - 7.5, 6.4, 15);
          c.strokeRect(x - 3.2, y - 7.5, 6.4, 15);
        }
        for (let p = -1; p <= 1; p++) {
          const px = horizontal ? x + p * spacing : x;
          const py = horizontal ? y : y + p * spacing;
          c.beginPath();
          c.arc(px, py, 1.35, 0, Math.PI * 2);
          c.stroke();
        }
        return;
      }

      const r = energy > 0.2 ? 3.2 : 2.6;
      c.lineWidth = 1.15;
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    };

    // Smooth elliptical text-safe quiet zone so PCB traces & pulses never clutter Hero typography on desktop OR phone
    const getZoneWeight = (px, py) => {
      if (!focusRight || width <= 0 || height <= 0) return 1;
      const nx = px / width;
      const ny = py / height;

      if (width < 768) {
        // Mobile: Hero heading, typing roles, intro, buttons & socials sit in the upper ~56%
        const dx = (nx - 0.48) / 0.54;
        const dy = (ny - 0.29) / 0.31;
        const dist = Math.hypot(dx, dy);
        if (dist >= 1.25) return 1;
        const t = Math.max(0, Math.min(1, (dist - 0.45) / 0.8));
        const smooth = t * t * (3 - 2 * t);
        return 0.12 + smooth * 0.88;
      }

      // Desktop: Hero typography sits in the left column (nx ~ 0.04..0.52)
      const dx = (nx - 0.27) / 0.30;
      const dy = (ny - 0.48) / 0.40;
      const dist = Math.hypot(dx, dy);
      if (dist >= 1.25) return 1;
      const t = Math.max(0, Math.min(1, (dist - 0.42) / 0.83));
      const smooth = t * t * (3 - 2 * t);
      return 0.15 + smooth * 0.85;
    };

    // Bake all resting PCB traces and resting components once onto the offscreen canvas
    const bakeStaticBoard = () => {
      if (!staticCtx || width <= 1 || height <= 1) return;
      staticCtx.clearRect(0, 0, width, height);
      const pal = getPalette();

      staticCtx.lineWidth = 1;
      staticCtx.lineCap = 'round';
      staticCtx.lineJoin = 'round';

      for (let i = 0; i < traces.length; i++) {
        const tr = traces[i];
        const midPt = tr.pts[Math.floor(tr.pts.length / 2)];
        const zone = getZoneWeight(midPt.x, midPt.y);
        staticCtx.strokeStyle = `rgba(${pal.trace[0]}, ${pal.trace[1]}, ${pal.trace[2]}, ${
          pal.traceAlpha * zone
        })`;
        staticCtx.beginPath();
        staticCtx.moveTo(tr.pts[0].x, tr.pts[0].y);
        for (let p = 1; p < tr.pts.length; p++) {
          staticCtx.lineTo(tr.pts[p].x, tr.pts[p].y);
        }
        staticCtx.stroke();
      }

      for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        const partZone = getZoneWeight(part.x, part.y);
        const alpha = (subtle ? 0.15 : 0.24) * partZone;
        drawPartOn(staticCtx, part, pal.trace, alpha, pal.padFill, 0);
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      // Instant single blit of the entire resting motherboard PCB
      ctx.drawImage(staticCanvas, 0, 0, width, height);
      const pal = getPalette();

      // Smooth pointer interpolation
      if (pointer.active) {
        if (pointer.x < -1000) {
          pointer.x = pointer.targetX;
          pointer.y = pointer.targetY;
        } else {
          pointer.x += (pointer.targetX - pointer.x) * 0.14;
          pointer.y += (pointer.targetY - pointer.y) * 0.14;
        }
        pointer.strength += (1 - pointer.strength) * 0.1;
      } else {
        pointer.strength += (0 - pointer.strength) * 0.07;
      }

      const probeRadius = subtle ? 160 : 225;
      const hasProbe = pointer.strength > 0.015 && pointer.x > -500;

      // Soft Steel Cobalt signal probe glow + precision crosshair
      if (hasProbe) {
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          probeRadius
        );
        grad.addColorStop(0, pal.glow);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.save();
        ctx.globalAlpha = pointer.strength;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, probeRadius, 0, Math.PI * 2);
        ctx.fill();

        if (!subtle) {
          ctx.strokeStyle = `rgba(${pal.signal[0]}, ${pal.signal[1]}, ${pal.signal[2]}, ${
            0.26 * pointer.strength
          })`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(pointer.x, pointer.y, 14, 0, Math.PI * 2);
          ctx.moveTo(pointer.x - 20, pointer.y);
          ctx.lineTo(pointer.x - 9, pointer.y);
          ctx.moveTo(pointer.x + 9, pointer.y);
          ctx.lineTo(pointer.x + 20, pointer.y);
          ctx.moveTo(pointer.x, pointer.y - 20);
          ctx.lineTo(pointer.x, pointer.y - 9);
          ctx.moveTo(pointer.x, pointer.y + 9);
          ctx.lineTo(pointer.x, pointer.y + 20);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Advance click signal waves
      if (!reducedMotion && ripples.length > 0) {
        for (let i = 0; i < ripples.length; i++) {
          ripples[i].r += 5.2;
          ripples[i].alpha *= 0.945;
        }
        ripples = ripples.filter((rp) => rp.alpha > 0.015 && rp.r < 340);
      }

      // Draw ONLY energized traces + gliding data pulses (resting traces already blitted!)
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let i = 0; i < traces.length; i++) {
        const tr = traces[i];

        let hot = 0;
        if (hasProbe) {
          for (let p = 0; p < tr.pts.length; p++) {
            const dx = pointer.x - tr.pts[p].x;
            const dy = pointer.y - tr.pts[p].y;
            if (Math.abs(dx) < probeRadius && Math.abs(dy) < probeRadius) {
              const d = Math.hypot(dx, dy);
              if (d < probeRadius) {
                hot = Math.max(hot, (1 - d / probeRadius) * pointer.strength);
              }
            }
          }
        }

        if (hot > 0.14) {
          const midPt = tr.pts[Math.floor(tr.pts.length / 2)];
          const zone = getZoneWeight(midPt.x, midPt.y);
          ctx.lineWidth = 1.35;
          const lineAlpha =
            (pal.traceAlpha + hot * (pal.traceHotAlpha - pal.traceAlpha)) *
            Math.max(zone, 0.85);
          ctx.strokeStyle = `rgba(${pal.signal[0]}, ${pal.signal[1]}, ${pal.signal[2]}, ${Math.min(
            0.65,
            lineAlpha
          )})`;
          ctx.beginPath();
          ctx.moveTo(tr.pts[0].x, tr.pts[0].y);
          for (let p = 1; p < tr.pts.length; p++) {
            ctx.lineTo(tr.pts[p].x, tr.pts[p].y);
          }
          ctx.stroke();
        }

        // Gliding PCB data pulse (3 lightweight segments; speed-normalized on mobile ~30fps throttle)
        if (tr.hasPulse && !reducedMotion) {
          const speedBoost = (1 + hot * 1.45) * (isCoarseMobile ? 1.65 : 1);
          tr.pulsePos += tr.pulseSpeed * tr.pulseDir * speedBoost;
          if (tr.pulsePos > tr.totalLen + 40) tr.pulsePos = -24;
          if (tr.pulsePos < -40) tr.pulsePos = tr.totalLen + 24;

          if (tr.pulsePos >= 0 && tr.pulsePos <= tr.totalLen) {
            const head = getPointAt(tr, tr.pulsePos);
            const headZone = getZoneWeight(head.x, head.y);
            const tailLen = 28;
            const steps = 3;
            const pulseRgb = tr.isCopper || hot > 0.15 ? pal.signal : pal.trace;
            const effectiveZone = Math.max(headZone, hot > 0.25 ? 0.8 : headZone);
            const baseAlpha = (subtle ? 0.28 : 0.52) * effectiveZone;

            for (let s = 0; s < steps; s++) {
              const d1 = tr.pulsePos - tr.pulseDir * (s * (tailLen / steps));
              const d2 = tr.pulsePos - tr.pulseDir * ((s + 1) * (tailLen / steps));
              if (d1 < 0 || d1 > tr.totalLen || d2 < 0 || d2 > tr.totalLen) continue;
              const p1 = getPointAt(tr, d1);
              const p2 = getPointAt(tr, d2);
              const segAlpha = (1 - s / steps) * (baseAlpha + hot * 0.34);
              ctx.strokeStyle = `rgba(${pulseRgb[0]}, ${pulseRgb[1]}, ${pulseRgb[2]}, ${segAlpha})`;
              ctx.lineWidth = 1.8 - s * 0.35;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }

            ctx.fillStyle = `rgba(${pulseRgb[0]}, ${pulseRgb[1]}, ${pulseRgb[2]}, ${Math.min(
              0.92,
              (baseAlpha + 0.3 + hot * 0.25) * Math.max(effectiveZone, 0.2)
            )})`;
            ctx.beginPath();
            ctx.arc(head.x, head.y, hot > 0.2 ? 2.4 : 1.9, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Draw expanding click signal rings
      for (let i = 0; i < ripples.length; i++) {
        const rp = ripples[i];
        ctx.strokeStyle = `rgba(${pal.signal[0]}, ${pal.signal[1]}, ${pal.signal[2]}, ${
          rp.alpha * 0.52
        })`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();

        if (rp.r > 22) {
          ctx.strokeStyle = `rgba(${pal.trace[0]}, ${pal.trace[1]}, ${pal.trace[2]}, ${
            rp.alpha * 0.22
          })`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r - 18, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Draw ONLY energized motherboard parts + UNIQUE silkscreen labels (resting parts already blitted!)
      if (hasProbe || ripples.length > 0) {
        ctx.font = '500 9.5px "JetBrains Mono", ui-monospace, monospace';
        for (let i = 0; i < parts.length; i++) {
          const part = parts[i];
          let energy = 0;

          if (hasProbe) {
            const dx = pointer.x - part.x;
            const dy = pointer.y - part.y;
            if (Math.abs(dx) < probeRadius && Math.abs(dy) < probeRadius) {
              const d = Math.hypot(dx, dy);
              if (d < probeRadius) {
                energy = Math.max(energy, (1 - d / probeRadius) * pointer.strength);
              }
            }
          }

          for (let r = 0; r < ripples.length; r++) {
            const rp = ripples[r];
            const d = Math.hypot(part.x - rp.x, part.y - rp.y);
            if (Math.abs(d - rp.r) < 32) {
              energy = Math.max(energy, rp.alpha * 0.9);
            }
          }

          if (energy > 0.14) {
            const partZone = getZoneWeight(part.x, part.y);
            const alpha = Math.min(
              0.92,
              ((subtle ? 0.18 : 0.26) + energy * 0.64) * Math.max(partZone, 0.85)
            );
            drawPartOn(ctx, part, pal.signal, alpha, pal.padFill, energy);

            if (!subtle && part.label && energy > 0.3) {
              const offsetX = part.kind === 'ic' ? 12 : part.kind === 'header' ? 11 : 8;
              ctx.fillStyle = `rgba(${pal.labelColor[0]}, ${pal.labelColor[1]}, ${pal.labelColor[2]}, ${
                Math.min(0.92, (energy - 0.3) * 1.15)
              })`;
              ctx.fillText(part.label, part.x + offsetX, part.y + 3);
            }
          }
        }
      }
    };

    const tick = (time) => {
      if (!isVisible || reducedMotion) return;
      // Smooth 30fps cadence on mobile (same motion speed, half the GPU/battery cost), full 60fps+ on desktop
      if (!isCoarseMobile || time - lastFrameTime >= 32) {
        lastFrameTime = time;
        drawFrame(time);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reducedMotion || rafId !== null || !isVisible) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handlePointerMove = (event) => {
      if (!isFinePointer) return;
      const rect = parent.getBoundingClientRect();
      pointer.targetX = event.clientX - rect.left;
      pointer.targetY = event.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleClick = (event) => {
      if (reducedMotion) return;
      const rect = parent.getBoundingClientRect();
      ripples.push({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        r: 10,
        alpha: 0.72,
      });
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(parent);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(parent);

    const syncThemeNow = (explicitTheme) => {
      const nextIsDark =
        typeof explicitTheme === 'string'
          ? explicitTheme === 'dark'
          : document.documentElement.getAttribute('data-theme') === 'dark';
      if (nextIsDark === isDark) return;
      isDark = nextIsDark;
      bakeStaticBoard();
      if (isVisible || reducedMotion) {
        drawFrame(performance.now());
      }
    };

    const handleThemeSyncEvent = (event) => {
      syncThemeNow(event?.detail);
    };

    const themeObserver = new MutationObserver(() => {
      syncThemeNow();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    window.addEventListener('portfolio-theme-sync', handleThemeSyncEvent);

    parent.addEventListener('pointermove', handlePointerMove, { passive: true });
    parent.addEventListener('pointerleave', handlePointerLeave);
    parent.addEventListener('click', handleClick, { passive: true });

    resize();
    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener('portfolio-theme-sync', handleThemeSyncEvent);
      parent.removeEventListener('pointermove', handlePointerMove);
      parent.removeEventListener('pointerleave', handlePointerLeave);
      parent.removeEventListener('click', handleClick);
    };
  }, [subtle, focusRight, signalTheme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}
