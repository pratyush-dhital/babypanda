import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Leaf, Cpu } from 'lucide-react';
import { animate, createScope, createTimeline, stagger, svg } from 'animejs';
import { BRAND, HERO_COLLECTION_IMAGE } from '../data/babypanda';

function SplitChars({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split(' ').map((word, wIdx, arr) => (
        <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
          {word.split('').map((char, cIdx) => (
            <span
              key={`${char}-${cIdx}`}
              data-hero-char
              className="inline-block will-change-transform"
            >
              {char}
            </span>
          ))}
          {wIdx < arr.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  );
}

export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const scope = createScope({ root: rootRef.current }).add(() => {
      // 1. Kinetic character cascade + elastic lime highlighter + CTAs
      const tl = createTimeline({ defaults: { ease: 'outExpo' } });

      tl.add('[data-hero-char]', {
        translateY: ['110%', '0%'],
        rotateX: [-45, 0],
        opacity: [0, 1],
        duration: 620,
        delay: stagger(18),
      });

      tl.add(
        '[data-hero-highlight]',
        {
          scaleX: [0, 1],
          duration: 750,
          ease: 'outElastic(1, 0.6)',
        },
        '-=240'
      );

      tl.add(
        '[data-hero-stagger]',
        {
          opacity: [0, 1],
          translateY: [18, 0],
          duration: 550,
          delay: stagger(80),
        },
        '-=520'
      );

      // 2. Hero image mask wipe + scale settle
      animate('[data-hero-mask]', {
        clipPath: ['inset(14% 0% 0% 0% round 24px)', 'inset(0% 0% 0% 0% round 24px)'],
        opacity: [0, 1],
        duration: 950,
        delay: 140,
        ease: 'outExpo',
      });

      animate('[data-hero-img]', {
        scale: [1.12, 1],
        duration: 1100,
        delay: 140,
        ease: 'outExpo',
      });

      // 3. Organic-to-Digital Liquid SVG Morphing (4 brand silhouettes)
      const morphTarget = rootRef.current?.querySelector('#hero-morph-path');
      const shapeLeaf = rootRef.current?.querySelector('#shape-leaf');
      const shapeDrop = rootRef.current?.querySelector('#shape-drop');
      const shapePrism = rootRef.current?.querySelector('#shape-prism');
      const shapePanda = rootRef.current?.querySelector('#shape-panda');

      if (morphTarget && shapeLeaf && shapeDrop && shapePrism && shapePanda) {
        const morphTl = createTimeline({
          loop: true,
          defaults: { duration: 1800, ease: 'inOutQuad' },
        });

        morphTl
          .add(morphTarget, { d: svg.morphTo(shapeDrop, 0.25) })
          .add(morphTarget, { d: svg.morphTo(shapePrism, 0.25) })
          .add(morphTarget, { d: svg.morphTo(shapePanda, 0.25) })
          .add(morphTarget, { d: svg.morphTo(shapeLeaf, 0.25) });
      }

      // Slow continuous rotation on morph container
      animate('[data-hero-morph-wrap]', {
        rotate: 360,
        duration: 28000,
        ease: 'linear',
        loop: true,
      });
    });

    return () => scope.revert();
  }, []);

  const handleMagneticMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
    animate(el, {
      translateX: dx,
      translateY: dy,
      duration: 220,
      ease: 'outQuad',
    });
  };

  const handleMagneticLeave = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    animate(e.currentTarget, {
      translateX: 0,
      translateY: 0,
      duration: 650,
      ease: 'outElastic(1, 0.5)',
    });
  };

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Organic-to-Digital Liquid Morphing SVG Backdrop */}
      <div
        data-hero-morph-wrap
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-12 z-0 h-[420px] w-[420px] opacity-30 sm:right-6 sm:top-4 sm:h-[520px] sm:w-[520px]"
      >
        <svg viewBox="0 0 240 240" fill="none" className="h-full w-full">
          <defs>
            <linearGradient id="heroMorphGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D8EE9A" />
              <stop offset="55%" stopColor="#A8B69A" />
              <stop offset="100%" stopColor="#203B2C" />
            </linearGradient>

            {/* 1. Bamboo Leaf / Sprout */}
            <path
              id="shape-leaf"
              d="M120 26 C168 42, 198 86, 188 136 C178 182, 144 210, 120 214 C96 210, 62 182, 52 136 C42 86, 72 42, 120 26 Z"
            />
            {/* 2. Smooth Organic Pebble / Water Drop */}
            <path
              id="shape-drop"
              d="M120 22 C152 62, 194 102, 194 146 C194 188, 160 216, 120 216 C80 216, 46 188, 46 146 C46 102, 88 62, 120 22 Z"
            />
            {/* 3. Sharp Hexagonal / Crystalline Prism */}
            <path
              id="shape-prism"
              d="M120 22 L198 68 L198 168 L120 216 L42 168 L42 68 Z"
            />
            {/* 4. Stylized Minimal Panda Face Emblem */}
            <path
              id="shape-panda"
              d="M68 44 C84 36, 98 52, 120 52 C142 52, 156 36, 172 44 C196 56, 204 92, 194 134 C184 178, 156 206, 120 206 C84 206, 56 178, 46 134 C36 92, 44 56, 68 44 Z"
            />
          </defs>

          <path
            id="hero-morph-path"
            d="M120 26 C168 42, 198 86, 188 136 C178 182, 144 210, 120 214 C96 210, 62 182, 52 136 C42 86, 72 42, 120 26 Z"
            fill="url(#heroMorphGrad)"
            stroke="#203B2C"
            strokeWidth="1.2"
            strokeOpacity="0.35"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        <div className="lg:col-span-7">
          <div
            data-hero-stagger
            className="inline-flex items-center gap-2.5 border border-ink/15 bg-paper/80 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-forest" aria-hidden="true" />
            <span>{BRAND.positioning}</span>
          </div>

          <h1
            className="mt-7 text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[66px]"
            style={{ perspective: '800px' }}
          >
            <span className="block overflow-hidden pb-1">
              <SplitChars text={BRAND.heroHeadline} />
            </span>
            <span className="relative mt-2 inline-block overflow-hidden px-2.5 py-0.5 font-semibold text-forest-deep">
              <span
                data-hero-highlight
                aria-hidden="true"
                className="absolute inset-0 origin-left bg-lime"
              />
              <SplitChars text={BRAND.heroAccent} className="relative z-10" />
            </span>
          </h1>

          <p
            data-hero-stagger
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            {BRAND.heroSubcopy}
          </p>

          <div data-hero-stagger className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to="/bamboo"
              onPointerMove={handleMagneticMove}
              onPointerLeave={handleMagneticLeave}
              className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full bg-forest px-7 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-forest-deep will-change-transform"
            >
              <Leaf className="h-4 w-4 text-lime" aria-hidden="true" />
              <span>Explore Bamboo Products</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              to="/digital"
              onPointerMove={handleMagneticMove}
              onPointerLeave={handleMagneticLeave}
              className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full border border-ink/20 bg-paper/80 px-7 py-3 text-sm font-semibold text-ink backdrop-blur-sm transition-colors duration-200 hover:border-forest hover:bg-paper will-change-transform"
            >
              <Cpu className="h-4 w-4 text-forest-mid" aria-hidden="true" />
              <span>Discover Digital Products</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div
            data-hero-stagger
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ink/15 pt-6 text-xs font-medium text-ink-muted"
          >
            <span>Founded 2020</span>
            <span aria-hidden="true">·</span>
            <span>Incubated at IIEST Shibpur (TCGTBI)</span>
            <span aria-hidden="true">·</span>
            <span>Process, Participate &amp; Promote</span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div
              data-hero-mask
              className="overflow-hidden rounded-3xl border border-ink/15 bg-paper/70 p-2.5 shadow-[0_28px_70px_rgba(32,59,44,0.12)] backdrop-blur-sm"
            >
              <img
                data-hero-img
                src={HERO_COLLECTION_IMAGE}
                alt="BabyPanda sustainable bamboo lifestyle and natural materials"
                className="aspect-[4/5] w-full rounded-2xl object-cover will-change-transform"
              />
            </div>

            <div
              data-hero-stagger
              className="mt-3 flex items-center justify-between border border-ink/15 bg-paper/90 px-4 py-3 backdrop-blur-md"
            >
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-forest-mid">
                  Two Business Directions
                </p>
                <p className="text-xs font-semibold text-ink sm:text-sm">
                  Bamboo Products &amp; Digital Innovation
                </p>
              </div>
              <span className="bg-lime px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-forest-deep">
                2020–Now
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
