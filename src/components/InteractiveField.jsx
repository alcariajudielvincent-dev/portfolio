import { useEffect, useRef } from 'react';

/**
 * Clean, studio-grade interactive background canvas for Obsidian & Silver.
 * - Softly drifting brushed-silver nodes & whisper-thin silk connections
 * - Smooth spring-lerped satin cursor spotlight + subtle pointer attraction
 * - Gentle ripple wave on click
 * - Auto-pauses via IntersectionObserver when offscreen & respects reduced motion
 */
export default function InteractiveField({ subtle = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];
    let ripples = [];
    let rafId = null;
    let isVisible = true;
    let isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    const pointer = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
      active: false,
      strength: 0,
    };

    const seedNodes = () => {
      const area = width * height;
      const densityDivisor = subtle ? 36000 : 21000;
      const count = Math.max(14, Math.min(subtle ? 26 : 48, Math.floor(area / densityDivisor)));

      nodes = Array.from({ length: count }, (_, idx) => {
        const angle = (idx * 2.39996) % (Math.PI * 2);
        const speed = 0.14 + (idx % 5) * 0.035;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.3 + (idx % 3) * 0.55,
          phase: Math.random() * Math.PI * 2,
        };
      });
    };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      seedNodes();
      if (reducedMotion) drawFrame(0);
    };

    const getPalette = () => {
      if (isDark) {
        return {
          dot: [228, 230, 235],
          line: [214, 218, 226],
          accent: [107, 181, 146],
          glow: 'rgba(228, 230, 235, 0.065)',
          dotAlpha: subtle ? 0.18 : 0.28,
          lineAlpha: subtle ? 0.07 : 0.11,
          pointerLineAlpha: 0.24,
        };
      }
      return {
        dot: [31, 32, 36],
        line: [45, 47, 54],
        accent: [61, 122, 94],
        glow: 'rgba(255, 255, 255, 0.58)',
        dotAlpha: subtle ? 0.15 : 0.24,
        lineAlpha: subtle ? 0.055 : 0.085,
        pointerLineAlpha: 0.2,
      };
    };

    const drawFrame = (time) => {
      ctx.clearRect(0, 0, width, height);
      const pal = getPalette();

      // Smoothly interpolate pointer position & fade strength
      if (pointer.active) {
        if (pointer.x < -1000) {
          pointer.x = pointer.targetX;
          pointer.y = pointer.targetY;
        } else {
          pointer.x += (pointer.targetX - pointer.x) * 0.12;
          pointer.y += (pointer.targetY - pointer.y) * 0.12;
        }
        pointer.strength += (1 - pointer.strength) * 0.1;
      } else {
        pointer.strength += (0 - pointer.strength) * 0.07;
      }

      // Soft satin cursor glow
      if (pointer.strength > 0.01 && pointer.x > -500) {
        const radius = subtle ? 190 : 250;
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          radius
        );
        grad.addColorStop(0, pal.glow);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.save();
        ctx.globalAlpha = pointer.strength;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Update nodes & gentle click ripples
      if (!reducedMotion) {
        for (let i = 0; i < ripples.length; i++) {
          const rp = ripples[i];
          rp.r += 4.2;
          rp.alpha *= 0.94;
        }
        ripples = ripples.filter((rp) => rp.alpha > 0.015 && rp.r < 260);

        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;

          // Subtle cursor magnetic nudge
          if (pointer.strength > 0.05) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 36 && dist < 175) {
              const pull = ((175 - dist) / 175) * 0.035 * pointer.strength;
              n.x += (dx / dist) * pull * 7;
              n.y += (dy / dist) * pull * 7;
            }
          }

          // Click ripple outward nudge
          for (let r = 0; r < ripples.length; r++) {
            const rp = ripples[r];
            const dx = n.x - rp.x;
            const dy = n.y - rp.y;
            const dist = Math.hypot(dx, dy);
            if (Math.abs(dist - rp.r) < 26 && dist > 1) {
              n.x += (dx / dist) * 1.15 * rp.alpha;
              n.y += (dy / dist) * 1.15 * rp.alpha;
            }
          }

          // Soft wrap around edges
          if (n.x < -16) n.x = width + 16;
          if (n.x > width + 16) n.x = -16;
          if (n.y < -16) n.y = height + 16;
          if (n.y > height + 16) n.y = -16;
        }
      }

      // Draw calm silk connections between close nodes
      const maxLinkDist = subtle ? 115 : 138;
      ctx.lineWidth = 1;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxLinkDist) {
            const fade = 1 - dist / maxLinkDist;
            ctx.strokeStyle = `rgba(${pal.line[0]}, ${pal.line[1]}, ${pal.line[2]}, ${
              fade * fade * pal.lineAlpha
            })`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw crisp interactive links from cursor to nearby nodes
      if (pointer.strength > 0.02 && pointer.x > -500) {
        const pointerRadius = subtle ? 130 : 165;
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          const dist = Math.hypot(pointer.x - n.x, pointer.y - n.y);
          if (dist < pointerRadius) {
            const fade = (1 - dist / pointerRadius) * pointer.strength;
            ctx.strokeStyle = `rgba(${pal.line[0]}, ${pal.line[1]}, ${pal.line[2]}, ${
              fade * pal.pointerLineAlpha
            })`;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
          }
        }
      }

      // Draw subtle expanding click ripples
      for (let i = 0; i < ripples.length; i++) {
        const rp = ripples[i];
        ctx.strokeStyle = `rgba(${pal.accent[0]}, ${pal.accent[1]}, ${pal.accent[2]}, ${
          rp.alpha * 0.4
        })`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const pulse = reducedMotion ? 1 : 0.85 + Math.sin(time * 0.0014 + n.phase) * 0.15;
        let boost = 0;

        if (pointer.strength > 0.02 && pointer.x > -500) {
          const dist = Math.hypot(pointer.x - n.x, pointer.y - n.y);
          if (dist < 170) {
            boost = (1 - dist / 170) * pointer.strength;
          }
        }

        const radius = n.r + boost * 1.1;
        const alpha = Math.min(0.75, pal.dotAlpha * pulse + boost * 0.35);

        ctx.fillStyle = `rgba(${pal.dot[0]}, ${pal.dot[1]}, ${pal.dot[2]}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (time) => {
      if (!isVisible || reducedMotion) return;
      drawFrame(time);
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
        r: 8,
        alpha: 0.65,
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

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (reducedMotion) drawFrame(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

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
      parent.removeEventListener('pointermove', handlePointerMove);
      parent.removeEventListener('pointerleave', handlePointerLeave);
      parent.removeEventListener('click', handleClick);
    };
  }, [subtle]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}
