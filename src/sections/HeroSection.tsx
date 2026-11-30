import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Leaf, Cpu } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { BRAND, HERO_COLLECTION_IMAGE } from '../data/babypanda';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Staggered line-by-line headline & copy reveal
      gsap.from('[data-hero-line]', {
        yPercent: 105,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
      });

      gsap.from('[data-hero-stagger]', {
        opacity: 0,
        y: 20,
        duration: 0.7,
        stagger: 0.1,
        delay: 0.25,
        ease: 'power3.out',
      });

      // Smooth scaling & opacity hero visual reveal
      gsap.from('[data-hero-visual]', {
        opacity: 0,
        scale: 0.94,
        duration: 0.95,
        delay: 0.15,
        ease: 'power3.out',
      });

      // Subtle scroll parallax on hero image
      gsap.fromTo(
        '[data-hero-img]',
        { scale: 1.07, yPercent: -3 },
        {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        <div className="lg:col-span-7">
          <div
            data-hero-stagger
            className="inline-flex items-center gap-2.5 border border-ink/15 bg-paper/80 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-forest" aria-hidden="true" />
            <span>{BRAND.positioning}</span>
          </div>

          <h1 className="mt-7 text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[66px]">
            <span className="block overflow-hidden">
              <span data-hero-line className="block">
                {BRAND.heroHeadline}
              </span>
            </span>
            <span className="mt-2 block overflow-hidden">
              <span
                data-hero-line
                className="inline-block bg-lime px-2.5 py-0.5 font-semibold text-forest-deep"
              >
                {BRAND.heroAccent}
              </span>
            </span>
          </h1>

          <p
            data-hero-stagger
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            {BRAND.heroSubcopy}
          </p>

          <div data-hero-stagger className="mt-8 flex flex-wrap items-center gap-3.5">
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/bamboo"
                className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full bg-forest px-7 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-forest-deep"
              >
                <Leaf className="h-4 w-4 text-lime" aria-hidden="true" />
                <span>Explore Bamboo Products</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </motion.div>

            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/digital"
                className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full border border-ink/20 bg-paper/80 px-7 py-3 text-sm font-semibold text-ink backdrop-blur-sm transition-colors duration-200 hover:border-forest hover:bg-paper"
              >
                <Cpu className="h-4 w-4 text-forest-mid" aria-hidden="true" />
                <span>Discover Digital Products</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </motion.div>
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

        <div data-hero-visual className="lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-3xl border border-ink/15 bg-paper/70 p-2.5 shadow-[0_28px_70px_rgba(32,59,44,0.12)] backdrop-blur-sm">
              <img
                data-hero-img
                src={HERO_COLLECTION_IMAGE}
                alt="BabyPanda sustainable bamboo lifestyle and natural materials"
                className="aspect-[4/5] w-full rounded-2xl object-cover will-change-transform"
              />
            </div>

            <div className="mt-3 flex items-center justify-between border border-ink/15 bg-paper/90 px-4 py-3 backdrop-blur-md">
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
