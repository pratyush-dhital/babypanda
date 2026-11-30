import { lazy, Suspense, useEffect, useRef } from 'react';
import { ArrowUpRight, Sparkles, Compass, Box, Building2, Sprout } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { SectionHeading } from '../components/SectionHeading';
import { DIGITAL_OFFERINGS, TERRAFORGE } from '../data/babypanda';

gsap.registerPlugin(ScrollTrigger);

const TerraForgeScene = lazy(() => import('../components/TerraForgeScene'));

interface DigitalSectionProps {
  onEnquire: (topic: string) => void;
}

const TERRA_ICONS = [Compass, Box, Building2, Sprout];

export function DigitalSection({ onEnquire }: DigitalSectionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-digital-item]', {
        opacity: 0,
        y: 24,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 88%',
          once: true,
        },
      });

      gsap.from('[data-terra-word]', {
        opacity: 0.12,
        y: 22,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '#terraforge',
          start: 'top 85%',
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="digital" className="border-t border-ink/10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Part 1: Digital Products Overview */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6" data-digital-item>
            <SectionHeading
              eyebrow="Division 02 · Digital Products"
              title={
                <>
                  Ideas that take{' '}
                  <span className="italic font-medium text-forest-mid">you further.</span>
                </>
              }
              description="BabyPanda is growing into the digital space too. Discover useful downloads, creative resources and digital products designed to make work and everyday life a little easier."
            />

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {DIGITAL_OFFERINGS.map((item) => (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl border border-ink/10 bg-paper/85 p-5 backdrop-blur-sm"
                >
                  <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">{item.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onEnquire('Digital Products')}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-forest px-7 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-forest-deep"
              >
                <span>Explore digital products</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6" data-digital-item>
            <div className="relative overflow-hidden rounded-3xl border border-ink/10 bg-ivory-alt shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1100&q=85"
                alt="Laptop and digital workspace representing BabyPanda digital resources and tools"
                loading="lazy"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-ivory">
                <Sparkles className="h-4 w-4 text-lime" aria-hidden="true" />
                <span>Digital / Ideas / Tools</span>
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: TerraForge — Signature 3D Spatial Experience within Digital Products */}
        <div
          id="terraforge"
          className="dark-surface relative mt-16 overflow-hidden rounded-[2rem] border border-lime/20 bg-forest-deep p-8 text-ivory sm:p-12 lg:p-16"
        >
          {/* Subtle animated spatial grid backdrop */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(216,238,154,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(216,238,154,0.12) 1px, transparent 1px)',
              backgroundSize: '44px 44px',
            }}
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-lime">
                  <span className="h-[1.5px] w-5 bg-lime" aria-hidden="true" />
                  {TERRAFORGE.badge}
                </span>
              </div>

              <h3 className="mt-5 text-4xl font-bold tracking-tight text-ivory sm:text-5xl lg:text-6xl">
                <span data-terra-word className="inline-block">
                  Meet
                </span>{' '}
                <span data-terra-word className="inline-block italic font-semibold text-lime">
                  {TERRAFORGE.name}.
                </span>
              </h3>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivory/80 sm:text-base">
                {TERRAFORGE.description}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {TERRAFORGE.areas.map((area, idx) => {
                  const Icon = TERRA_ICONS[idx];
                  return (
                    <motion.div
                      key={area.title}
                      whileHover={{ y: -3, borderColor: 'rgba(216,238,154,0.45)' }}
                      transition={{ duration: 0.2 }}
                      className="rounded-2xl border border-ivory/15 bg-forest/55 p-4 backdrop-blur-sm"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 text-lime" aria-hidden="true" />
                        <h4 className="text-sm font-semibold text-white">{area.title}</h4>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-ivory/75">{area.detail}</p>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onEnquire('TerraForge Updates')}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-lime px-7 py-3 text-sm font-semibold text-forest-deep transition-all hover:-translate-y-0.5 hover:bg-lime/90"
                >
                  <span>Stay connected on TerraForge</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Lazy-loaded 3D Spatial Scene */}
            <div className="lg:col-span-5">
              <div className="relative h-[380px] overflow-hidden rounded-3xl border border-lime/20 bg-gradient-to-b from-forest/80 to-forest-deep sm:h-[460px]">
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center text-xs uppercase tracking-widest text-lime/70">
                      Loading spatial view…
                    </div>
                  }
                >
                  <TerraForgeScene />
                </Suspense>

                <div className="pointer-events-none absolute bottom-5 left-6 right-6 flex items-end justify-between">
                  <div>
                    <p className="text-xl font-bold tracking-[0.14em] text-white sm:text-2xl">
                      TERRAFORGE
                    </p>
                    <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-lime">
                      AR · 3D · Spatial Technology
                    </p>
                  </div>
                  <span className="rounded-full border border-lime/30 bg-forest-deep/80 px-3 py-1 text-[10px] font-medium text-lime/90 backdrop-blur-sm">
                    Move cursor to orbit
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
