import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  dark?: boolean;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  align = 'left',
}: SectionHeadingProps) {
  const centered = align === 'center';
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-heading-item]', {
        opacity: 0,
        y: 18,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 90%',
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <div
        data-heading-item
        className={`inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] ${
          dark ? 'text-lime' : 'text-forest-mid'
        }`}
      >
        <span
          className={`h-[1.5px] w-6 ${dark ? 'bg-lime/70' : 'bg-sage'}`}
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
      </div>
      <h2
        data-heading-item
        className={`mt-3 text-3xl font-semibold leading-[1.12] tracking-[-0.025em] sm:text-4xl lg:text-5xl ${
          dark ? 'text-ivory' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          data-heading-item
          className={`mt-4 text-sm leading-relaxed sm:text-base ${
            dark ? 'text-ivory/75' : 'text-ink-muted'
          } ${centered ? 'mx-auto max-w-xl' : 'max-w-xl'}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
