import { useEffect, useRef } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface StrokeSpec {
  points: Point3D[];
  hue: 'violet' | 'cyan' | 'blend';
  width: number;
}

/**
 * Generates symmetrical 3D line paths for a sleek futuristic neon mask
 * sculpted so it reads crisply front-on AND in side profile when rotated.
 */
function buildMaskStrokes(): StrokeSpec[] {
  const strokes: StrokeSpec[] = [];

  const mirror = (pts: Point3D[], hue: StrokeSpec['hue'], width: number) => {
    strokes.push({ points: pts, hue, width });
    strokes.push({
      points: pts.map((p) => ({ x: -p.x, y: p.y, z: p.z })),
      hue,
      width,
    });
  };

  // Outer sculptural hood/mask rim contour
  mirror(
    [
      { x: 0, y: -112, z: 18 },
      { x: 34, y: -108, z: 10 },
      { x: 64, y: -88, z: -6 },
      { x: 78, y: -50, z: -18 },
      { x: 76, y: -4, z: -16 },
      { x: 64, y: 42, z: -8 },
      { x: 44, y: 80, z: 6 },
      { x: 20, y: 106, z: 22 },
      { x: 0, y: 114, z: 28 },
    ],
    'blend',
    3.2
  );

  // Inner forehead crown arc
  mirror(
    [
      { x: 0, y: -96, z: 32 },
      { x: 28, y: -90, z: 24 },
      { x: 52, y: -70, z: 10 },
      { x: 62, y: -42, z: 2 },
    ],
    'violet',
    1.9
  );

  // Sharp expressive cyber brow ridge
  mirror(
    [
      { x: 10, y: -32, z: 46 },
      { x: 28, y: -48, z: 42 },
      { x: 48, y: -50, z: 30 },
      { x: 62, y: -38, z: 14 },
    ],
    'violet',
    3.8
  );

  // Upper brow accent
  mirror(
    [
      { x: 14, y: -41, z: 44 },
      { x: 31, y: -55, z: 39 },
      { x: 51, y: -56, z: 26 },
    ],
    'violet',
    2.2
  );

  // Glowing slanted visor eye
  mirror(
    [
      { x: 15, y: -22, z: 44 },
      { x: 28, y: -30, z: 42 },
      { x: 48, y: -28, z: 32 },
      { x: 54, y: -18, z: 22 },
      { x: 38, y: -16, z: 34 },
      { x: 19, y: -16, z: 42 },
      { x: 15, y: -22, z: 44 },
    ],
    'cyan',
    2.8
  );

  // Cheekbone sweep
  mirror(
    [
      { x: 56, y: -10, z: 16 },
      { x: 52, y: 12, z: 26 },
      { x: 36, y: 26, z: 36 },
      { x: 20, y: 28, z: 42 },
    ],
    'violet',
    2.2
  );

  // Sculpted nasal bridge (sharp glowing center ridge)
  mirror(
    [
      { x: 2, y: -36, z: 46 },
      { x: 6, y: -12, z: 54 },
      { x: 10, y: 10, z: 62 },
      { x: 14, y: 18, z: 52 },
      { x: 4, y: 22, z: 54 },
      { x: 0, y: 20, z: 58 },
    ],
    'violet',
    2.6
  );

  // Sweeping luminous grin / jaw arc
  mirror(
    [
      { x: 0, y: 50, z: 46 },
      { x: 18, y: 52, z: 44 },
      { x: 38, y: 46, z: 34 },
      { x: 52, y: 32, z: 22 },
      { x: 58, y: 16, z: 12 },
    ],
    'cyan',
    3.6
  );

  // Upper styled cyber lip / mustache flare
  mirror(
    [
      { x: 0, y: 36, z: 52 },
      { x: 14, y: 34, z: 50 },
      { x: 28, y: 41, z: 42 },
      { x: 42, y: 42, z: 30 },
      { x: 54, y: 32, z: 20 },
      { x: 59, y: 22, z: 12 },
    ],
    'blend',
    3.4
  );

  // Lower chin chevron contour
  mirror(
    [
      { x: 0, y: 98, z: 36 },
      { x: 12, y: 82, z: 38 },
      { x: 6, y: 66, z: 42 },
      { x: 0, y: 60, z: 44 },
    ],
    'cyan',
    3.0
  );

  // Jawline contour accent
  mirror(
    [
      { x: 54, y: 44, z: 6 },
      { x: 38, y: 74, z: 16 },
      { x: 16, y: 96, z: 28 },
    ],
    'violet',
    1.8
  );

  return strokes;
}

const MASK_STROKES = buildMaskStrokes();

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function CyberMaskHero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(320, rect.width);
      height = Math.max(240, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawMask = (
      cx: number,
      cy: number,
      scale: number,
      yaw: number,
      pitch: number,
      alpha: number,
      tint: 'mixed' | 'violet' | 'cyan',
      timeSec: number
    ) => {
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const fov = 420;

      const project = (p: Point3D) => {
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y2 = p.y * cosP - z1 * sinP;
        const z2 = p.y * sinP + z1 * cosP;
        const persp = fov / (fov - z2 * 1.1);
        return {
          x: cx + x1 * scale * persp,
          y: cy + y2 * scale * persp,
          z: z2,
        };
      };

      const pulse = 0.88 + 0.12 * Math.sin(timeSec * 2.4);

      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const colorFor = (hue: StrokeSpec['hue']) => {
        if (tint === 'violet') return { outer: '#a855f7', core: '#f0abfc', glow: '#9333ea' };
        if (tint === 'cyan') return { outer: '#00d8ff', core: '#e0faff', glow: '#06b6d4' };
        if (hue === 'violet') return { outer: '#b44cff', core: '#f5d0fe', glow: '#9333ea' };
        if (hue === 'cyan') return { outer: '#00e5ff', core: '#ecfeff', glow: '#0891b2' };
        return { outer: '#8b5cf6', core: '#e0f2fe', glow: '#38bdf8' };
      };

      // Two-pass neon stroke: wide bloom pass + razor-sharp white-hot core
      for (const stroke of MASK_STROKES) {
        const pts = stroke.points.map(project);
        const c = colorFor(stroke.hue);

        // Ambient glow layer
        ctx.beginPath();
        pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.globalAlpha = alpha * 0.42 * pulse;
        ctx.strokeStyle = c.glow;
        ctx.shadowColor = c.outer;
        ctx.shadowBlur = 22 * scale;
        ctx.lineWidth = stroke.width * 2.5 * scale;
        ctx.stroke();

        // Vivid neon edge layer
        ctx.globalAlpha = alpha * 0.92;
        ctx.strokeStyle = c.outer;
        ctx.shadowColor = c.outer;
        ctx.shadowBlur = 10 * scale;
        ctx.lineWidth = stroke.width * 1.15 * scale;
        ctx.stroke();

        // Hot core highlight
        ctx.globalAlpha = alpha * 0.95;
        ctx.strokeStyle = c.core;
        ctx.shadowBlur = 0;
        ctx.lineWidth = Math.max(0.8, stroke.width * 0.42 * scale);
        ctx.stroke();
      }

      ctx.restore();
    };

    const renderFrame = (nowMs: number) => {
      const timeSec = nowMs * 0.001;
      const cycle = prefersReduced ? 0 : timeSec % 8.4;

      // Pitch black stage
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      // Subtle atmospheric dark vignette bloom
      const ambient = ctx.createRadialGradient(
        width * 0.5,
        height * 0.48,
        12,
        width * 0.5,
        height * 0.48,
        Math.max(width, height) * 0.52
      );
      ambient.addColorStop(0, 'rgba(99, 102, 241, 0.14)');
      ambient.addColorStop(0.42, 'rgba(6, 182, 212, 0.05)');
      ambient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = ambient;
      ctx.fillRect(0, 0, width, height);

      const baseScale = Math.min(width / 540, height / 285) * 1.12;
      const cy = height * 0.5;

      // Choreography matching reference video (front glow -> dual facing profiles -> merge back)
      if (cycle < 2.2) {
        // Front hero hold with gentle breathing sway
        const sway = Math.sin(cycle * 1.5) * 0.08;
        const glowGrad = ctx.createRadialGradient(
          width * 0.5,
          cy,
          8,
          width * 0.5,
          cy,
          170 * baseScale
        );
        glowGrad.addColorStop(0, 'rgba(139, 92, 246, 0.18)');
        glowGrad.addColorStop(0.55, 'rgba(0, 216, 255, 0.07)');
        glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = glowGrad;
        ctx.fillRect(0, 0, width, height);

        drawMask(width * 0.5, cy, baseScale, sway, 0.04, 1, 'mixed', timeSec);
      } else if (cycle < 3.5) {
        // Split and swing into dual facing neon profiles
        const p = easeInOutCubic((cycle - 2.2) / 1.3);
        const offset = p * Math.min(width * 0.27, 210);
        const yaw = p * 1.08;

        drawMask(width * 0.5 - offset, cy, baseScale * (1 - p * 0.06), yaw, 0.03, 0.96, 'violet', timeSec);
        drawMask(width * 0.5 + offset, cy, baseScale * (1 - p * 0.06), -yaw, 0.03, 0.96, 'cyan', timeSec);
      } else if (cycle < 6.1) {
        // Dual opposing profiles staring across dark stage
        const drift = Math.sin((cycle - 3.5) * 1.4) * 0.08;
        const offset = Math.min(width * 0.27, 210);
        const yaw = 1.08 + drift;

        const leftGlow = ctx.createRadialGradient(
          width * 0.5 - offset,
          cy,
          6,
          width * 0.5 - offset,
          cy,
          135 * baseScale
        );
        leftGlow.addColorStop(0, 'rgba(168, 85, 247, 0.16)');
        leftGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = leftGlow;
        ctx.fillRect(0, 0, width, height);

        const rightGlow = ctx.createRadialGradient(
          width * 0.5 + offset,
          cy,
          6,
          width * 0.5 + offset,
          cy,
          135 * baseScale
        );
        rightGlow.addColorStop(0, 'rgba(0, 216, 255, 0.16)');
        rightGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = rightGlow;
        ctx.fillRect(0, 0, width, height);

        drawMask(width * 0.5 - offset, cy, baseScale * 0.94, yaw, 0.02, 0.98, 'violet', timeSec);
        drawMask(width * 0.5 + offset, cy, baseScale * 0.94, -yaw, 0.02, 0.98, 'cyan', timeSec);
      } else if (cycle < 7.4) {
        // Re-converge back to centered hero mask
        const p = easeInOutCubic((cycle - 6.1) / 1.3);
        const offset = (1 - p) * Math.min(width * 0.27, 210);
        const yaw = (1 - p) * 1.08;

        if (p < 0.85) {
          drawMask(width * 0.5 - offset, cy, baseScale * (0.94 + p * 0.06), yaw, 0.02, 1 - p * 0.5, 'violet', timeSec);
          drawMask(width * 0.5 + offset, cy, baseScale * (0.94 + p * 0.06), -yaw, 0.02, 1 - p * 0.5, 'cyan', timeSec);
        }
        drawMask(width * 0.5, cy, baseScale, 0, 0.04, p, 'mixed', timeSec);
      } else {
        // Crisp centered hold before loop restarts
        drawMask(width * 0.5, cy, baseScale, 0, 0.04, 1, 'mixed', timeSec);
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="relative w-full overflow-hidden rounded bg-black">
      <canvas
        ref={canvasRef}
        className="block h-[270px] w-full sm:h-[340px] md:h-[380px]"
        role="img"
        aria-label="Animated 3D neon violet and cyan wireframe cyber mask hologram representing Sam Davis Henry R"
      />
    </div>
  );
}
