import { useEffect, useState } from 'react';

const COLS = 52;
const ROWS = 7;

type Cell = { x: number; y: number };

interface SnakeState {
  snake: Cell[];
  dots: Set<string>;
  eaten: number;
  burstKey: string | null;
}

function seedDots(): Set<string> {
  const dots = new Set<string>();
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

const INITIAL_DOT_COUNT = seedDots().size;

function createInitialState(): SnakeState {
  return {
    snake: [
      { x: 14, y: 3 },
      { x: 13, y: 3 },
      { x: 12, y: 3 },
      { x: 11, y: 3 },
      { x: 10, y: 3 },
      { x: 9, y: 3 },
    ],
    dots: seedDots(),
    eaten: 0,
    burstKey: null,
  };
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
  const [state, setState] = useState<SnakeState>(createInitialState);

  const handleReset = () => {
    setState(createInitialState());
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const interval = window.setInterval(() => {
      setState((prev) => {
        const head = prev.snake[0];
        let nearest: Cell | null = null;
        let bestDist = Infinity;

        prev.dots.forEach((key) => {
          const [dx, dy] = key.split(',').map(Number);
          const dist = Math.abs(dx - head.x) + Math.abs(dy - head.y);
          if (dist < bestDist) {
            bestDist = dist;
            nearest = { x: dx, y: dy };
          }
        });

        const nextSnake = stepSnake(prev.snake, nearest);
        const headKey = `${nextSnake[0].x},${nextSnake[0].y}`;

        if (prev.dots.has(headKey)) {
          const nextDots = new Set(prev.dots);
          nextDots.delete(headKey);
          if (nextDots.size === 0) {
            return createInitialState();
          }
          return {
            snake: nextSnake,
            dots: nextDots,
            eaten: INITIAL_DOT_COUNT - nextDots.size,
            burstKey: headKey,
          };
        }

        return {
          snake: nextSnake,
          dots: prev.dots,
          eaten: prev.eaten,
          burstKey: prev.burstKey,
        };
      });
    }, 135);

    return () => window.clearInterval(interval);
  }, []);

  const snakeMap = new Map<string, number>();
  state.snake.forEach((seg, idx) => snakeMap.set(`${seg.x},${seg.y}`, idx));
  const progressPct = Math.min(
    100,
    Math.round((state.eaten / Math.max(INITIAL_DOT_COUNT, 1)) * 100)
  );

  return (
    <div className="space-y-2.5 rounded-lg border border-slate-200 bg-[#0d1117] p-3.5 text-slate-300 shadow-xs">
      <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
        <span className="text-slate-400">
          Contribution snake ·{' '}
          <span className="font-semibold text-white tabular-nums">
            {state.eaten}/{INITIAL_DOT_COUNT}
          </span>
        </span>
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 text-slate-400 sm:inline-flex">
            <span>Less</span>
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#161b22]" />
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#15803d]" />
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#22c55e]" />
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#4ade80]" />
            <span>More</span>
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="cursor-pointer rounded border border-slate-700 bg-slate-800/80 px-2 py-0.5 text-[10px] font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
          >
            Replay
          </button>
        </div>
      </div>

      {/* Responsive full-width 52x7 matrix matching Analytics width */}
      <div
        className="grid w-full gap-[2.5px]"
        style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
        role="img"
        aria-label="Animated glowing purple and cyan snake eating green contribution cells across a full-width dark matrix"
      >
        {Array.from({ length: ROWS }).map((_, y) =>
          Array.from({ length: COLS }).map((__, x) => {
            const key = `${x},${y}`;
            const snakeIdx = snakeMap.get(key);
            const isDot = state.dots.has(key);
            const isBurst = state.burstKey === key;

            let bg = '#161b22';
            let shadow = 'none';

            if (snakeIdx === 0) {
              bg = '#e879f9';
              shadow = '0 0 8px rgba(232, 121, 249, 0.9)';
            } else if (snakeIdx !== undefined) {
              const tail = ['#c026d3', '#a855f7', '#7c3aed', '#3b82f6', '#06b6d4'];
              bg = tail[Math.min(snakeIdx - 1, tail.length - 1)];
            } else if (isDot) {
              const greens = ['#15803d', '#22c55e', '#4ade80'];
              bg = greens[(x + y) % greens.length];
            } else if (isBurst) {
              bg = '#38bdf8';
              shadow = '0 0 6px rgba(56, 189, 248, 0.8)';
            }

            return (
              <div
                key={key}
                className="aspect-square w-full rounded-[2px] transition-colors duration-100"
                style={{ backgroundColor: bg, boxShadow: shadow }}
              />
            );
          })
        )}
      </div>

      {/* Sleek gradient progress bar */}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#161b22]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#d946ef] via-[#38bdf8] to-[#22c55e] transition-all duration-200"
          style={{ width: `${Math.max(4, progressPct)}%` }}
        />
      </div>
    </div>
  );
}
