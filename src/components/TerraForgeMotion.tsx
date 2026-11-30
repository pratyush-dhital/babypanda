import { useEffect, useRef } from 'react';
import { animate, stagger, svg } from 'animejs';

export function TerraForgeMotion() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const root = containerRef.current;
    const dots = root.querySelectorAll('.tf-dot');
    const lines = root.querySelectorAll('.tf-line');

    const dotAnim = animate(dots, {
      scale: [
        { to: 1.55, ease: 'outSine', duration: 500 },
        { to: 0.85, ease: 'inOutQuad', duration: 700 },
      ],
      opacity: [
        { to: 0.95, duration: 500 },
        { to: 0.28, duration: 700 },
      ],
      delay: stagger(65, { grid: [6, 6], from: 'center' }),
      loop: true,
      loopDelay: 600,
    });

    const lineAnim = animate(svg.createDrawable(lines), {
      draw: ['0 0', '0 1', '1 1'],
      ease: 'inOutQuad',
      duration: 2400,
      delay: stagger(220),
      loop: true,
    });

    return () => {
      dotAnim.pause();
      lineAnim.pause();
    };
  }, []);

  const handleRipple = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;
    const dots = containerRef.current.querySelectorAll('.tf-dot');
    animate(dots, {
      scale: [1, 1.9, 1],
      opacity: [0.35, 1, 0.35],
      duration: 650,
      delay: stagger(40, { grid: [6, 6], from: 'center' }),
      ease: 'outExpo',
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleRipple}
      onClick={handleRipple}
      aria-hidden="true"
      className="pointer-events-auto absolute inset-0 z-10 flex cursor-pointer items-center justify-center p-8"
    >
      {/* Animated SVG Spatial Wireframe */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="absolute h-56 w-56 opacity-70 sm:h-64 sm:w-64"
      >
        <circle
          className="tf-line"
          cx="120"
          cy="120"
          r="96"
          stroke="#D8EE9A"
          strokeWidth="1.2"
          strokeOpacity="0.6"
        />
        <rect
          className="tf-line"
          x="48"
          y="48"
          width="144"
          height="144"
          rx="16"
          stroke="#D8EE9A"
          strokeWidth="1.2"
          strokeOpacity="0.55"
        />
        <polygon
          className="tf-line"
          points="120,30 205,175 35,175"
          stroke="#A8B69A"
          strokeWidth="1.1"
          strokeOpacity="0.6"
        />
      </svg>

      {/* 6x6 Staggered Spatial Node Grid */}
      <div className="grid grid-cols-6 gap-4 sm:gap-5">
        {Array.from({ length: 36 }).map((_, i) => (
          <span
            key={i}
            className="tf-dot h-2 w-2 rounded-full bg-lime opacity-30 shadow-[0_0_8px_rgba(216,238,154,0.5)]"
          />
        ))}
      </div>
    </div>
  );
}

