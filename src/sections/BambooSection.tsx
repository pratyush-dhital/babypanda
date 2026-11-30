import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { SectionHeading } from '../components/SectionHeading';
import { BAMBOO_PRODUCTS } from '../data/babypanda';

gsap.registerPlugin(ScrollTrigger);

interface BambooSectionProps {
  onEnquire: (topic: string) => void;
}

export function BambooSection({ onEnquire }: BambooSectionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Calm, organic card & image mask reveal
      gsap.from('[data-product-card]', {
        opacity: 0,
        y: 24,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 88%',
          once: true,
        },
      });

      gsap.from('[data-bamboo-mask]', {
        clipPath: 'inset(10% 0% 0% 0%)',
        duration: 0.9,
        stagger: 0.12,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="bamboo" className="border-t border-ink/10 bg-ivory-alt/70 py-20 backdrop-blur-xs sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Division 01 · Bamboo Products"
            title={
              <>
                Thoughtful products.{' '}
                <span className="block font-medium italic text-forest-mid">Made for living.</span>
              </>
            }
          />
          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            Practical, well-designed, and budget-friendly eco-friendly alternatives centered around
            bamboo, bamboo fibers, and natural materials.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BAMBOO_PRODUCTS.map((product) => (
            <motion.article
              key={product.id}
              data-product-card
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper shadow-sm transition-shadow duration-300 hover:shadow-[0_22px_50px_rgba(32,59,44,0.09)]"
            >
              <div data-bamboo-mask className="relative h-72 overflow-hidden bg-ivory">
                <img
                  src={product.image}
                  alt={product.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-forest/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-lime backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" />
                  {product.status}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-ink">{product.name}</h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-forest-mid">
                    {product.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {product.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-ink/10 pt-4">
                  <button
                    type="button"
                    onClick={() => onEnquire(product.name)}
                    className="inline-flex min-h-[44px] w-full items-center justify-between rounded-full border border-ink/15 px-5 py-2.5 text-xs font-semibold text-ink transition-colors duration-200 hover:border-forest hover:bg-forest hover:text-white"
                  >
                    <span>Enquire about {product.name}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
