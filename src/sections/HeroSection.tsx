import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Leaf, Cpu } from 'lucide-react';
import gsap from 'gsap';
import { BRAND, HERO_COLLECTION_IMAGE } from '../data/babypanda';

export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-stagger]', {
        opacity: 0,
        y: 24,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
      });
      gsap.from('[data-hero-visual]', {
        opacity: 0,
        scale: 0.96,
        duration: 0.85,
        delay: 0.15,
        ease: 'power3.out',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden bg-ivory pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle ambient botanical glow */}
      <div
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-lime/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        <div className="lg:col-span-7">
          <div
            data-hero-stagger
            className="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-paper px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest-mid"
          >
            <span className="h-2 w-2 rounded-full bg-forest" aria-hidden="true" />
            <span>{BRAND.positioning}</span>
          </div>

          <h1
            data-hero-stagger
            className="mt-6 text-4xl font-bold leading-[1.06] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[68px]"
          >
            {BRAND.heroHeadline}{' '}
            <span className="block font-medium italic text-forest-mid">
              {BRAND.heroAccent}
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
              className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full bg-forest px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-forest-deep"
            >
              <Leaf className="h-4 w-4 text-lime" aria-hidden="true" />
              <span>Explore Bamboo Products</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              to="/digital"
              className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full border border-forest/30 bg-paper px-7 py-3 text-sm font-semibold text-forest transition-all duration-200 hover:-translate-y-0.5 hover:border-forest hover:bg-ivory-alt"
            >
              <Cpu className="h-4 w-4 text-forest-mid" aria-hidden="true" />
              <span>Discover Digital Products</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div
            data-hero-stagger
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ink/10 pt-6 text-xs font-medium text-ink-muted"
          >
            <span>Founded 2020</span>
            <span aria-hidden="true">·</span>
            <span>Incubated at IIEST Shibpur (TCGTBI)</span>
            <span aria-hidden="true">·</span>
            <span>Process, Participate &amp; Promote</span>
          </div>
        </div>

        <div data-hero-visual className="lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-[220px_220px_28px_28px] border border-ink/10 bg-ivory-alt shadow-[0_32px_80px_rgba(32,59,44,0.14)]">
              <img
                src={HERO_COLLECTION_IMAGE}
                alt="BabyPanda sustainable bamboo product collection including bottle, toothbrushes, and everyday essentials"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-ink/10 bg-paper/95 p-4 shadow-lg backdrop-blur-md sm:left-6 sm:right-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-forest-mid">
                Two Business Directions
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">
                Bamboo Products &amp; Digital Innovation
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

