import { useEffect, useState } from 'react';

const COLS = 52;
const ROWS = 7;

type Cell = { x: number; y: number };

function seedDots(): Set<string> {
  const dots = new Set<string>();
  // Deterministic scattered green dots echoing a GitHub contribution grid
  for (let x = 0; x < COLS; x++) {
    for (let y = 0; y < ROWS; y++) {
      const hash = (x * 37 + y * 17 + x * y * 7) % 23;
      if (hash === 0 || hash === 4 || (x % 9 === 3 && y % 2 === 0)) {
        dots.add(`${x},${y}`);
      }
    }
  }
  return dots;
}

function stepSnake(snake: Cell[], target: Cell | null): Cell[] {
  const head = snake[0];
  let nextX = head.x;
  let nextY = head.y;

  if (target) {
    if (head.x !== target.x) {
      nextX += head.x < target.x ? 1 : -1;
    } else if (head.y !== target.y) {
      nextY += head.y < target.y ? 1 : -1;
    }
  } else {
    nextX = (head.x + 1) % COLS;
  }

  return [{ x: nextX, y: nextY }, ...snake.slice(0, snake.length - 1)];
}

export function ContributionSnake() {
  const [dots, setDots] = useState<Set<string>>(() => seedDots());
  const [snake, setSnake] = useState<Cell[]>([
    { x: 12, y: 3 },
    { x: 11, y: 3 },
    { x: 10, y: 3 },
    { x: 9, y: 3 },
    { x: 8, y: 3 },
  ]);
  const [eaten, setEaten] = useState(0);
  const [totalDots] = useState(() => seedDots().size);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const interval = window.setInterval(() => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        let nearest: Cell | null = null;
        let bestDist = Infinity;

        dots.forEach((key) => {
          const [dx, dy] = key.split(',').map(Number);
          const dist = Math.abs(dx - head.x) + Math.abs(dy - head.y);
          if (dist < bestDist) {
            bestDist = dist;
            nearest = { x: dx, y: dy };
          }
        });

        const next = stepSnake(prevSnake, nearest);
        const nextHeadKey = `${next[0].x},${next[0].y}`;

        if (dots.has(nextHeadKey)) {
          setDots((prevDots) => {
            const copy = new Set(prevDots);
            copy.delete(nextHeadKey);
            if (copy.size === 0) {
              setEaten(0);
              return seedDots();
            }
            return copy;
          });
          setEaten((c) => c + 1);
        }

        return next;
      });
    }, 150);

    return () => window.clearInterval(interval);
  }, [dots]);

  const snakeMap = new Map<string, number>();
  snake.forEach((seg, idx) => snakeMap.set(`${seg.x},${seg.y}`, idx));
  const progressPct = totalDots > 0 ? Math.min(100, Math.round((eaten / totalDots) * 100)) : 0;

  return (
    <div className="space-y-2 py-2">
      <div className="overflow-x-auto pb-1">
        <div
          className="mx-auto grid w-max gap-[3px]"
          style={{ gridTemplateColumns: `repeat(${COLS}, 11px)` }}
          role="img"
          aria-label="Animated purple snake eating green contribution cells across a dark grid"
        >
          {Array.from({ length: ROWS }).map((_, y) =>
            Array.from({ length: COLS }).map((__, x) => {
              const key = `${x},${y}`;
              const snakeIdx = snakeMap.get(key);
              const isDot = dots.has(key);

              let bg = '#0f1115';
              let shadow = 'none';

              if (snakeIdx === 0) {
                bg = '#d946ef';
                shadow = '0 0 6px #d946ef';
              } else if (snakeIdx !== undefined) {
                const fades = ['#a855f7', '#9333ea', '#7e22ce', '#6b21a8'];
                bg = fades[Math.min(snakeIdx - 1, fades.length - 1)];
              } else if (isDot) {
                const greens = ['#15803d', '#22c55e', '#4ade80'];
                bg = greens[(x + y) % greens.length];
              }

              return (
                <div
                  key={key}
                  className="h-[11px] w-[11px] rounded-[2px] transition-colors duration-100"
                  style={{ backgroundColor: bg, boxShadow: shadow }}
                />
              );
            })
          )}
        </div>
      </div>

      {/* Slim progress bar matching reference video frame 00:10 */}
      <div className="mx-auto h-1.5 w-full max-w-[725px] overflow-hidden rounded-full bg-[#111318]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#a855f7] via-[#06b6d4] to-[#22c55e] transition-all duration-200"
          style={{ width: `${Math.max(4, progressPct)}%` }}
        />
      </div>
    </div>
  );
}
