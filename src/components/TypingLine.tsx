import { useEffect, useState } from 'react';

interface TypingLineProps {
  lines: string[];
  className?: string;
}

export function TypingLine({ lines, className = '' }: TypingLineProps) {
  const [lineIndex, setLineIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCharCount(lines[0].length);
      return;
    }

    const current = lines[lineIndex];
    if (!isDeleting && charCount === current.length) {
      const pause = window.setTimeout(() => setIsDeleting(true), 1400);
      return () => window.clearTimeout(pause);
    }

    if (isDeleting && charCount === 0) {
      const next = window.setTimeout(() => {
        setIsDeleting(false);
        setLineIndex((prev) => (prev + 1) % lines.length);
      }, 300);
      return () => window.clearTimeout(next);
    }

    const timer = window.setTimeout(() => {
      setCharCount((prev) => prev + (isDeleting ? -1 : 1));
    }, isDeleting ? 34 : 68);
    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, lineIndex, lines]);

  return (
    <span className={`inline-flex items-center font-mono ${className}`}>
      <span>{lines[lineIndex].slice(0, charCount)}</span>
      <span
        className="cursor-blink ml-0.5 inline-block h-[1.1em] w-[2px] bg-current"
        aria-hidden="true"
      />
    </span>
  );
}
