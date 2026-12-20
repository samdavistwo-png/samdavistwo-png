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
  subtle?: boolean;
}

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hue: 'violet' | 'cyan';
  alpha: number;
}

function buildMaskStrokes(): StrokeSpec[] {
  const strokes: StrokeSpec[] = [];

  const mirror = (
    pts: Point3D[],
    hue: StrokeSpec['hue'],
    width: number,
    subtle = false
  ) => {
    strokes.push({ points: pts, hue, width, subtle });
    strokes.push({
      points: pts.map((p) => ({ x: -p.x, y: p.y, z: p.z })),
      hue,
      width,
      subtle,
    });
  };

  // Outer sculptural mask rim contour
  mirror(
    [
      { x: 0, y: -114, z: 20 },
      { x: 34, y: -109, z: 12 },
      { x: 64, y: -88, z: -4 },
      { x: 78, y: -50, z: -18 },
      { x: 76, y: -4, z: -16 },
      { x: 64, y: 42, z: -8 },
      { x: 44, y: 81, z: 6 },
      { x: 20, y: 106, z: 22 },
      { x: 0, y: 115, z: 29 },
    ],
    'blend',
    3.1
  );

  // Subtle depth shell edge (creates 3D thickness when rotated!)
  mirror(
    [
      { x: 0, y: -112, z: 2 },
      { x: 33, y: -107, z: -8 },
      { x: 62, y: -86, z: -22 },
      { x: 75, y: -48, z: -34 },
      { x: 72, y: -4, z: -32 },
      { x: 58, y: 42, z: -24 },
      { x: 38, y: 78, z: -10 },
      { x: 16, y: 101, z: 4 },
      { x: 0, y: 108, z: 10 },
    ],
    'violet',
    1.15,
    true
  );

  // Inner forehead crown arc
  mirror(
    [
      { x: 0, y: -96, z: 33 },
      { x: 28, y: -90, z: 26 },
      { x: 52, y: -70, z: 12 },
      { x: 62, y: -42, z: 2 },
    ],
    'violet',
    1.7
  );

  // Fine temple lattice rib
  mirror(
    [
      { x: 32, y: -88, z: 24 },
      { x: 38, y: -62, z: 32 },
      { x: 58, y: -42, z: 14 },
    ],
    'cyan',
    0.95,
    true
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
    3.6
  );

  // Upper brow sculptural highlight
  mirror(
    [
      { x: 14, y: -41, z: 44 },
      { x: 31, y: -55, z: 39 },
      { x: 51, y: -56, z: 26 },
    ],
    'violet',
    2.0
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
    2.7
  );

  // Subtle luminous inner visor slit
  mirror(
    [
      { x: 22, y: -23, z: 41 },
      { x: 46, y: -22, z: 30 },
    ],
    'cyan',
    1.1,
    true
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
    2.0
  );

  // Sculpted nasal bridge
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
    2.5
  );

  // Sweeping luminous smile / jaw arc
  mirror(
    [
      { x: 0, y: 50, z: 46 },
      { x: 18, y: 52, z: 44 },
      { x: 38, y: 46, z: 34 },
      { x: 52, y: 32, z: 22 },
      { x: 58, y: 16, z: 12 },
    ],
    'cyan',
    3.5
  );

  // Upper styled cyber contour flare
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
    3.2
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
    2.8
  );

  // Jawline rib
  mirror(
    [
      { x: 54, y: 44, z: 6 },
      { x: 38, y: 74, z: 16 },
      { x: 16, y: 96, z: 28 },
    ],
    'violet',
    1.6
  );

  return strokes;
}

const MASK_STROKES = buildMaskStrokes();

function createDustMotes(count: number): DustMote[] {
  const motes: DustMote[] = [];
  for (let i = 0; i < count; i++) {
    const seed = (i + 1) * 97.3;
    motes.push({
      x: (Math.sin(seed) * 0.5 + 0.5),
      y: (Math.cos(seed * 1.7) * 0.5 + 0.5),
      vx: (Math.sin(seed * 2.3) * 0.008),
      vy: -0.01 - (Math.cos(seed * 3.1) * 0.5 + 0.5) * 0.014,
      r: 0.9 + (i % 3) * 0.55,
      hue: i % 2 === 0 ? 'cyan' : 'violet',
      alpha: 0.16 + (i % 4) * 0.08,
    });
  }
  return motes;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function CyberMaskHero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ tx: 0, ty: 0, x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const motes = createDustMotes(34);
    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(320, rect.width);
      height = Math.max(250, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((event.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      pointerRef.current.tx = Math.max(-1, Math.min(1, nx));
      pointerRef.current.ty = Math.max(-1, Math.min(1, ny));
    };

    const onPointerLeave = () => {
      pointerRef.current.tx = 0;
      pointerRef.current.ty = 0;
    };

    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);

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

      const pulse = 0.88 + 0.12 * Math.sin(timeSec * 2.5);

      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const colorFor = (hue: StrokeSpec['hue']) => {
        if (tint === 'violet') return { outer: '#c084fc', core: '#faf5ff', glow: '#9333ea' };
        if (tint === 'cyan') return { outer: '#00e5ff', core: '#f0fdfa', glow: '#06b6d4' };
        if (hue === 'violet') return { outer: '#c084fc', core: '#fae8ff', glow: '#9333ea' };
        if (hue === 'cyan') return { outer: '#00e5ff', core: '#ecfeff', glow: '#0891b2' };
        return { outer: '#818cf8', core: '#f0f9ff', glow: '#38bdf8' };
      };

      // Volumetric floor reflection beneath mask
      const refl = ctx.createRadialGradient(
        cx,
        height * 0.92,
        6,
        cx,
        height * 0.92,
        118 * scale
      );
      if (tint === 'violet') {
        refl.addColorStop(0, `rgba(168, 85, 247, ${0.32 * alpha})`);
      } else if (tint === 'cyan') {
        refl.addColorStop(0, `rgba(0, 216, 255, ${0.32 * alpha})`);
      } else {
        refl.addColorStop(0, `rgba(99, 102, 241, ${0.34 * alpha})`);
      }
      refl.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = refl;
      ctx.beginPath();
      ctx.ellipse(cx, height * 0.92, 118 * scale, 18 * scale, 0, 0, Math.PI * 2);
      ctx.fill();

      // Three-pass holographic neon rendering
      for (const stroke of MASK_STROKES) {
        const pts = stroke.points.map(project);
        const c = colorFor(stroke.hue);
        const strokeAlpha = stroke.subtle ? alpha * 0.34 : alpha;

        ctx.beginPath();
        pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));

        // Pass 1: Wide studio bloom
        if (!stroke.subtle) {
          ctx.globalAlpha = strokeAlpha * 0.36 * pulse;
          ctx.strokeStyle = c.glow;
          ctx.shadowColor = c.outer;
          ctx.shadowBlur = 26 * scale;
          ctx.lineWidth = stroke.width * 2.8 * scale;
          ctx.stroke();
        }

        // Pass 2: Saturated neon filament
        ctx.globalAlpha = strokeAlpha * 0.92;
        ctx.strokeStyle = c.outer;
        ctx.shadowColor = c.outer;
        ctx.shadowBlur = stroke.subtle ? 4 * scale : 11 * scale;
        ctx.lineWidth = stroke.width * 1.15 * scale;
        ctx.stroke();

        // Pass 3: White-hot core
        if (!stroke.subtle) {
          ctx.globalAlpha = strokeAlpha * 0.96;
          ctx.strokeStyle = c.core;
          ctx.shadowBlur = 0;
          ctx.lineWidth = Math.max(0.75, stroke.width * 0.4 * scale);
          ctx.stroke();
        }
      }

      ctx.restore();
    };

    let lastNow = performance.now();

    const renderFrame = (nowMs: number) => {
      const dt = Math.min(0.05, (nowMs - lastNow) * 0.001);
      lastNow = nowMs;
      const timeSec = nowMs * 0.001;
      const cycle = prefersReduced ? 0 : timeSec % 8.8;

      // Smooth pointer parallax damping
      pointerRef.current.x += (pointerRef.current.tx - pointerRef.current.x) * 0.08;
      pointerRef.current.y += (pointerRef.current.ty - pointerRef.current.y) * 0.08;
      const hoverYaw = pointerRef.current.x * 0.16;
      const hoverPitch = pointerRef.current.y * 0.08;

      // Pitch-black stage with deep radial depth
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      const ambient = ctx.createRadialGradient(
        width * 0.5,
        height * 0.46,
        14,
        width * 0.5,
        height * 0.46,
        Math.max(width, height) * 0.54
      );
      ambient.addColorStop(0, 'rgba(99, 102, 241, 0.18)');
      ambient.addColorStop(0.45, 'rgba(6, 182, 212, 0.06)');
      ambient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = ambient;
      ctx.fillRect(0, 0, width, height);

      // Subtle drifting atmospheric particles
      if (!prefersReduced) {
        for (const m of motes) {
          m.x = (m.x + m.vx * dt + 1) % 1;
          m.y = (m.y + m.vy * dt + 1) % 1;
          ctx.fillStyle =
            m.hue === 'cyan'
              ? `rgba(0, 229, 255, ${m.alpha})`
              : `rgba(192, 132, 252, ${m.alpha})`;
          ctx.beginPath();
          ctx.arc(m.x * width, m.y * height, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Delicate holographic horizontal sweep line
      if (!prefersReduced) {
        const sweepY = ((timeSec * 48) % (height + 80)) - 40;
        const sweepGrad = ctx.createLinearGradient(0, sweepY - 22, 0, sweepY + 22);
        sweepGrad.addColorStop(0, 'rgba(0, 216, 255, 0)');
        sweepGrad.addColorStop(0.5, 'rgba(0, 216, 255, 0.06)');
        sweepGrad.addColorStop(1, 'rgba(0, 216, 255, 0)');
        ctx.fillStyle = sweepGrad;
        ctx.fillRect(0, sweepY - 22, width, 44);
      }

      const baseScale = Math.min(width / 520, height / 275) * 1.08;
      const cy = height * 0.47;

      // Choreography matching reference video (front glow -> dual facing profiles -> converge back)
      if (cycle < 2.2) {
        const sway = Math.sin(cycle * 1.5) * 0.07;
        drawMask(
          width * 0.5,
          cy,
          baseScale,
          sway + hoverYaw,
          0.03 + hoverPitch,
          1,
          'mixed',
          timeSec
        );
      } else if (cycle < 3.5) {
        const p = easeInOutCubic((cycle - 2.2) / 1.3);
        const offset = p * Math.min(width * 0.26, 208);
        const yaw = p * 1.08;
        drawMask(
          width * 0.5 - offset,
          cy,
          baseScale * (1 - p * 0.06),
          yaw + hoverYaw,
          0.02 + hoverPitch,
          0.96,
          'violet',
          timeSec
        );
        drawMask(
          width * 0.5 + offset,
          cy,
          baseScale * (1 - p * 0.06),
          -yaw + hoverYaw,
          0.02 + hoverPitch,
          0.96,
          'cyan',
          timeSec
        );
      } else if (cycle < 6.4) {
        const drift = Math.sin((cycle - 3.5) * 1.35) * 0.07;
        const offset = Math.min(width * 0.26, 208);
        const yaw = 1.08 + drift;

        // Soft opposing rim halos behind each profile
        const leftGlow = ctx.createRadialGradient(
          width * 0.5 - offset,
          cy,
          6,
          width * 0.5 - offset,
          cy,
          145 * baseScale
        );
        leftGlow.addColorStop(0, 'rgba(168, 85, 247, 0.22)');
        leftGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = leftGlow;
        ctx.fillRect(0, 0, width, height);

        const rightGlow = ctx.createRadialGradient(
          width * 0.5 + offset,
          cy,
          6,
          width * 0.5 + offset,
          cy,
          145 * baseScale
        );
        rightGlow.addColorStop(0, 'rgba(0, 229, 255, 0.22)');
        rightGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = rightGlow;
        ctx.fillRect(0, 0, width, height);

        drawMask(
          width * 0.5 - offset,
          cy,
          baseScale * 0.94,
          yaw + hoverYaw,
          0.02 + hoverPitch,
          0.98,
          'violet',
          timeSec
        );
        drawMask(
          width * 0.5 + offset,
          cy,
          baseScale * 0.94,
          -yaw + hoverYaw,
          0.02 + hoverPitch,
          0.98,
          'cyan',
          timeSec
        );
      } else if (cycle < 7.7) {
        const p = easeInOutCubic((cycle - 6.4) / 1.3);
        const offset = (1 - p) * Math.min(width * 0.26, 208);
        const yaw = (1 - p) * 1.08;

        if (p < 0.85) {
          drawMask(
            width * 0.5 - offset,
            cy,
            baseScale * (0.94 + p * 0.06),
            yaw + hoverYaw,
            0.02 + hoverPitch,
            1 - p * 0.52,
            'violet',
            timeSec
          );
          drawMask(
            width * 0.5 + offset,
            cy,
            baseScale * (0.94 + p * 0.06),
            -yaw + hoverYaw,
            0.02 + hoverPitch,
            1 - p * 0.52,
            'cyan',
            timeSec
          );
        }
        drawMask(width * 0.5, cy, baseScale, hoverYaw, 0.03 + hoverPitch, p, 'mixed', timeSec);
      } else {
        drawMask(width * 0.5, cy, baseScale, hoverYaw, 0.03 + hoverPitch, 1, 'mixed', timeSec);
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="group relative w-full overflow-hidden rounded-md border border-[#1f2328]/20 bg-black shadow-[0_14px_34px_-18px_rgba(0,0,0,0.65)]">
      <canvas
        ref={canvasRef}
        className="block h-[280px] w-full cursor-crosshair sm:h-[360px] md:h-[400px]"
        role="img"
        aria-label="Animated 3D holographic neon violet and cyan wireframe cyber mask representing Sam Davis Henry R"
      />
      {/* Subtle architectural corner reticle framing */}
      <div className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t border-l border-cyan-400/45" />
      <div className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t border-r border-violet-400/45" />
      <div className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-violet-400/45" />
      <div className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r border-b border-cyan-400/45" />
    </div>
  );
}
