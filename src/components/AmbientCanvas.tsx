import { useEffect, useRef } from 'react';

export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const pointer = { x: width * 0.65, y: height * 0.35, tx: width * 0.65, ty: height * 0.35 };
    let scrollProgress = 0;

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    let t = 0;

    const draw = () => {
      t += 0.006;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Base warm ivory wash
      ctx.fillStyle = '#F6F4EC';
      ctx.fillRect(0, 0, width, height);

      // Orb 1: Electric lime botanical glow (follows pointer softly)
      const g1 = ctx.createRadialGradient(
        pointer.x + Math.sin(t) * 40,
        pointer.y + Math.cos(t * 0.8) * 30,
        20,
        pointer.x,
        pointer.y,
        Math.max(width, height) * 0.45
      );
      g1.addColorStop(0, 'rgba(216, 238, 154, 0.48)');
      g1.addColorStop(0.55, 'rgba(168, 182, 154, 0.16)');
      g1.addColorStop(1, 'rgba(246, 244, 236, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      // Orb 2: Warm beige / earth drift
      const x2 = width * 0.2 + Math.cos(t * 0.7) * 60;
      const y2 = height * (0.75 - scrollProgress * 0.3) + Math.sin(t * 0.9) * 40;
      const g2 = ctx.createRadialGradient(x2, y2, 10, x2, y2, Math.max(width, height) * 0.42);
      g2.addColorStop(0, 'rgba(214, 196, 161, 0.35)');
      g2.addColorStop(1, 'rgba(246, 244, 236, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Orb 3: Deep forest accent on scroll
      const x3 = width * 0.82 + Math.sin(t * 0.5) * 45;
      const y3 = height * 0.85;
      const g3 = ctx.createRadialGradient(x3, y3, 10, x3, y3, Math.max(width, height) * 0.38);
      g3.addColorStop(0, `rgba(32, 59, 44, ${0.06 + scrollProgress * 0.09})`);
      g3.addColorStop(1, 'rgba(246, 244, 236, 0)');
      ctx.fillStyle = g3;
      ctx.fillRect(0, 0, width, height);

      if (!prefersReduced) {
        animationId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-lvh w-full"
    />
  );
}

