import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Leaf, Layers } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeading } from '../components/SectionHeading';
import { BAMBOO_PRODUCTS, TERRAFORGE } from '../data/babypanda';

gsap.registerPlugin(ScrollTrigger);

export function DivisionsSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-div-card]', {
        opacity: 0,
        y: 24,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 92%',
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="border-t border-ink/10 py-20 sm:py-28">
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

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Division 1: Bamboo Products (Warm / Earthy) */}
          <Link
            to="/bamboo"
            data-div-card
            className="group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl border border-ink/15 bg-paper/75 p-8 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 sm:p-10"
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

          {/* Division 2: Digital Products (Contemporary / Tech + TerraForge) */}
          <Link
            to="/digital"
            data-div-card
            className="dark-surface group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl border border-lime/20 bg-forest-deep p-8 text-ivory transition-transform duration-300 hover:-translate-y-1 sm:p-10"
          >
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-lime/15"
              aria-hidden="true"
            />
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
                  <span className="text-xs font-semibold tracking-wider text-lime uppercase">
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

