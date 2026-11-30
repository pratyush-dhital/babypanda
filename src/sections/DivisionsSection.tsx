import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Leaf, Layers } from 'lucide-react';
import { animate, createScope, createTimeline, stagger, svg } from 'animejs';
import { SectionHeading } from '../components/SectionHeading';
import { BAMBOO_PRODUCTS, TERRAFORGE } from '../data/babypanda';

export function DivisionsSection() {
  const ref = useRef<HTMLElement>(null);
  const [hoveredDiv, setHoveredDiv] = useState<'idle' | 'bamboo' | 'digital'>('idle');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !ref.current) return;

    const scope = createScope({ root: ref.current }).add(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();

          animate('[data-div-card]', {
            opacity: [0, 1],
            translateY: [32, 0],
            scale: [0.97, 1],
            duration: 650,
            delay: stagger(140),
            ease: 'outExpo',
          });
        },
        { threshold: 0.15 }
      );

      if (ref.current) observer.observe(ref.current);
      return () => observer.disconnect();
    });

    return () => scope.revert();
  }, []);

  // Morph centerpiece dynamically between Bamboo Leaf and Digital Cube/Node
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !ref.current) return;

    const mainShape = ref.current.querySelector('#div-center-morph');
    const bambooTarget = ref.current.querySelector('#div-shape-bamboo');
    const digitalTarget = ref.current.querySelector('#div-shape-digital');
    const veins = ref.current.querySelectorAll('.div-bamboo-vein');
    const vertices = ref.current.querySelectorAll('.div-digital-vertex');

    if (!mainShape || !bambooTarget || !digitalTarget) return;

    if (hoveredDiv === 'bamboo') {
      const a1 = animate(mainShape, {
        d: svg.morphTo(bambooTarget, 0.25),
        duration: 650,
        ease: 'outExpo',
      });
      const a2 = animate(svg.createDrawable(veins), {
        draw: ['0 0', '0 1'],
        duration: 600,
        delay: stagger(80),
        ease: 'outQuad',
      });
      const a3 = animate(vertices, { opacity: 0, scale: 0, duration: 250 });
      return () => {
        a1.pause();
        a2.pause();
        a3.pause();
      };
    }

    if (hoveredDiv === 'digital') {
      const a1 = animate(mainShape, {
        d: svg.morphTo(digitalTarget, 0.25),
        duration: 650,
        ease: 'outExpo',
      });
      const a2 = animate(vertices, {
        opacity: [0, 1],
        scale: [0.3, 1.2, 1],
        duration: 500,
        delay: stagger(60),
        ease: 'outElastic(1, 0.6)',
      });
      const a3 = animate(veins, { opacity: 0, duration: 200 });
      return () => {
        a1.pause();
        a2.pause();
        a3.pause();
      };
    }

    // Idle state: breathe smoothly between Bamboo and Digital forms
    const idleTl = createTimeline({
      loop: true,
      defaults: { duration: 2200, ease: 'inOutSine' },
    });
    idleTl
      .add(mainShape, { d: svg.morphTo(digitalTarget, 0.25) })
      .add(mainShape, { d: svg.morphTo(bambooTarget, 0.25) });

    animate(veins, { opacity: 0.35, duration: 400 });
    animate(vertices, { opacity: 0.45, scale: 0.85, duration: 400 });

    return () => {
      idleTl.pause();
    };
  }, [hoveredDiv]);

  return (
    <section ref={ref} className="relative overflow-hidden border-t border-ink/10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Two Directions. One Vision."
          title={
            <>
              Two distinct pillars under{' '}
              <span className="italic font-medium text-forest-mid">BabyPanda</span>
            </>
          }
          description="Our work spans physical everyday sustainability and forward-looking digital innovation — united by thoughtful design and real-world purpose."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
          {/* Division 1: Bamboo Products */}
          <Link
            to="/bamboo"
            data-div-card
            onMouseEnter={() => setHoveredDiv('bamboo')}
            onMouseLeave={() => setHoveredDiv('idle')}
            className="group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl border border-ink/15 bg-paper/80 p-8 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 sm:p-10"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest">
                    <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                    Division 01
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-forest px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-lime">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" />
                    Coming Soon
                  </span>
                </div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-paper text-ink transition-colors group-hover:bg-forest group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <h3 className="mt-7 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Bamboo Products
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
                Thoughtful, budget-friendly everyday essentials crafted around bamboo and natural
                materials — Bamboo Essentials, Reusable Bottles, and Conscious Apparel.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="overflow-hidden rounded-2xl border border-ink/10 bg-paper">
                <img
                  src={BAMBOO_PRODUCTS[0].image}
                  alt={BAMBOO_PRODUCTS[0].alt}
                  loading="lazy"
                  className="h-36 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-ink/10 bg-paper">
                <img
                  src={BAMBOO_PRODUCTS[1].image}
                  alt={BAMBOO_PRODUCTS[1].alt}
                  loading="lazy"
                  className="h-36 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </Link>

          {/* Interactive Morphing SVG Centerpiece */}
          <div
            aria-hidden="true"
            className="mx-auto flex flex-col items-center justify-center py-2 lg:px-2"
          >
            <div className="flex h-28 w-28 items-center justify-center rounded-full border border-ink/15 bg-paper/85 shadow-md backdrop-blur-md">
              <svg viewBox="0 0 120 120" fill="none" className="h-20 w-20">
                <defs>
                  {/* Layered Bamboo Leaf Silhouette */}
                  <path
                    id="div-shape-bamboo"
                    d="M60 14 C86 24, 102 48, 96 74 C90 96, 72 106, 60 108 C48 106, 30 96, 24 74 C18 48, 34 24, 60 14 Z"
                  />
                  {/* 3D Isometric Cube Silhouette */}
                  <path
                    id="div-shape-digital"
                    d="M60 14 L100 37 L100 83 L60 106 L20 83 L20 37 Z"
                  />
                </defs>

                <path
                  id="div-center-morph"
                  d="M60 14 C86 24, 102 48, 96 74 C90 96, 72 106, 60 108 C48 106, 30 96, 24 74 C18 48, 34 24, 60 14 Z"
                  fill={hoveredDiv === 'digital' ? '#203B2C' : '#D8EE9A'}
                  fillOpacity={hoveredDiv === 'digital' ? 0.16 : 0.48}
                  stroke="#203B2C"
                  strokeWidth="1.8"
                  className="transition-colors duration-300"
                />

                {/* Bamboo veins */}
                <path
                  className="div-bamboo-vein"
                  d="M60 22 V100"
                  stroke="#203B2C"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                <path
                  className="div-bamboo-vein"
                  d="M60 54 L80 40"
                  stroke="#203B2C"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                <path
                  className="div-bamboo-vein"
                  d="M60 72 L40 58"
                  stroke="#203B2C"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />

                {/* Digital wireframe vertices */}
                <circle className="div-digital-vertex" cx="60" cy="14" r="3.5" fill="#D8EE9A" stroke="#203B2C" strokeWidth="1" />
                <circle className="div-digital-vertex" cx="100" cy="37" r="3.5" fill="#D8EE9A" stroke="#203B2C" strokeWidth="1" />
                <circle className="div-digital-vertex" cx="100" cy="83" r="3.5" fill="#D8EE9A" stroke="#203B2C" strokeWidth="1" />
                <circle className="div-digital-vertex" cx="60" cy="106" r="3.5" fill="#D8EE9A" stroke="#203B2C" strokeWidth="1" />
                <circle className="div-digital-vertex" cx="20" cy="83" r="3.5" fill="#D8EE9A" stroke="#203B2C" strokeWidth="1" />
                <circle className="div-digital-vertex" cx="20" cy="37" r="3.5" fill="#D8EE9A" stroke="#203B2C" strokeWidth="1" />
              </svg>
            </div>
            <span className="mt-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
              {hoveredDiv === 'bamboo'
                ? 'Organic · Bamboo'
                : hoveredDiv === 'digital'
                  ? 'Spatial · Digital'
                  : 'One Vision'}
            </span>
          </div>

          {/* Division 2: Digital Products */}
          <Link
            to="/digital"
            data-div-card
            onMouseEnter={() => setHoveredDiv('digital')}
            onMouseLeave={() => setHoveredDiv('idle')}
            className="dark-surface group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl border border-lime/20 bg-forest-deep p-8 text-ivory transition-transform duration-300 hover:-translate-y-1 sm:p-10"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-forest px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-lime">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Division 02
                </span>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors group-hover:bg-lime group-hover:text-forest-deep">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <h3 className="mt-7 text-3xl font-semibold tracking-tight text-ivory sm:text-4xl">
                Digital Products
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/75 sm:text-base">
                Digital downloads, creative resources, and emerging spatial technology — featuring{' '}
                <span className="font-semibold text-lime">TerraForge</span> for AR visualisation,
                3D experiences, architecture, and sustainability.
              </p>
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl border border-ivory/15 bg-forest">
              <div className="relative h-36 w-full">
                <img
                  src={TERRAFORGE.visualUrl}
                  alt={TERRAFORGE.visualAlt}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/30 to-transparent" />
                <div className="absolute bottom-3 left-4 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-lime" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-lime">
                    Featured: TerraForge
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
