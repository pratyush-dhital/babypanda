import { useEffect, useRef } from 'react';
import { Check, Microscope, Award } from 'lucide-react';
import { animate, createScope, stagger } from 'animejs';
import { SectionHeading } from '../components/SectionHeading';
import { STORY_CONTENT, MILESTONES, RND_INFO } from '../data/babypanda';

export function StoryMilestonesSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !ref.current) return;

    const scope = createScope({ root: ref.current }).add(() => {
      // 01 / 02 / 03 Process Pillars border draw + kinetic pop
      const storyObs = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          storyObs.disconnect();

          animate('[data-pillar-line]', {
            scaleX: [0, 1],
            duration: 650,
            delay: stagger(110),
            ease: 'outExpo',
          });

          animate('[data-pillar-code]', {
            scale: [0.6, 1],
            opacity: [0, 1],
            duration: 700,
            delay: stagger(110),
            ease: 'outElastic(1, 0.6)',
          });
        },
        { threshold: 0.2 }
      );
      if (ref.current) storyObs.observe(ref.current);

      // Milestones cascade + animated year counters (2020, 2023)
      const milestonesEl = document.getElementById('milestones');
      const milestonesObs = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          milestonesObs.disconnect();

          animate('[data-milestone-card]', {
            opacity: [0, 1],
            translateY: [32, 0],
            duration: 620,
            delay: stagger(90),
            ease: 'outExpo',
          });

          const counters = milestonesEl?.querySelectorAll<HTMLElement>('[data-count-year]');
          counters?.forEach((el) => {
            const target = Number(el.dataset.countYear || '0');
            if (!target) return;
            const state = { val: 0 };
            animate(state, {
              val: target,
              duration: 1100,
              ease: 'outExpo',
              onUpdate: () => {
                el.textContent = String(Math.round(state.val));
              },
            });
          });
        },
        { threshold: 0.18 }
      );
      if (milestonesEl) milestonesObs.observe(milestonesEl);

      return () => {
        storyObs.disconnect();
        milestonesObs.disconnect();
      };
    });

    return () => scope.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="story"
      className="border-t border-ink/10 bg-ivory-alt/70 py-20 backdrop-blur-xs sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Our Story */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={STORY_CONTENT.eyebrow}
              title={
                <>
                  Rooted in sustainability.{' '}
                  <span className="block italic font-medium text-forest-mid">
                    Open to possibility.
                  </span>
                </>
              }
            />
          </div>

          <div className="space-y-5 lg:col-span-7">
            {STORY_CONTENT.paragraphs.map((para) => (
              <p key={para.slice(0, 24)} className="text-sm leading-relaxed text-ink-muted sm:text-base">
                {para}
              </p>
            ))}

            <div className="grid grid-cols-1 gap-5 pt-4 sm:grid-cols-3">
              {STORY_CONTENT.values.map((val) => (
                <div key={val.code} className="relative pt-4">
                  <span
                    data-pillar-line
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-[1.5px] w-full origin-left bg-ink/20"
                  />
                  <span
                    data-pillar-code
                    className="inline-block text-[11px] font-bold tracking-wider text-forest-mid"
                  >
                    {val.code} / {val.title.toUpperCase()}
                  </span>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{val.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Milestones & Incubation */}
        <div id="milestones" className="mt-20 border-t border-ink/10 pt-16">
          <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest-mid">
            <Award className="h-4 w-4" aria-hidden="true" />
            <span>Milestones &amp; Recognition</span>
          </div>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            From 2020 origins to IIEST Shibpur incubation.
          </h3>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((m) => {
              const isNumericYear = /^\d{4}$/.test(m.year);
              return (
                <div
                  key={m.year}
                  data-milestone-card
                  className="relative rounded-2xl border border-ink/10 bg-paper p-6"
                >
                  <span
                    data-count-year={isNumericYear ? m.year : undefined}
                    className="inline-block rounded-full bg-ivory-alt px-3 py-1 text-xs font-semibold tabular-nums text-forest"
                  >
                    {m.year}
                  </span>
                  <h4 className="mt-4 text-base font-semibold text-ink">{m.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">{m.detail}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Research & Development */}
        <div
          id="rnd"
          className="relative mt-16 grid grid-cols-1 items-center gap-10 overflow-hidden rounded-3xl border border-ink/10 bg-paper p-8 sm:p-12 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest-mid">
              <Microscope className="h-4 w-4" aria-hidden="true" />
              <span>{RND_INFO.eyebrow}</span>
            </div>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {RND_INFO.headline}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {RND_INFO.description}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{RND_INFO.outcomeNote}</p>

            <ul className="mt-6 space-y-3">
              {RND_INFO.pillars.map((pillar) => (
                <li key={pillar} className="flex items-start gap-3 text-sm text-ink">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime/60 text-forest">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-ink/10 bg-ivory-alt">
              <img
                src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=85"
                alt="Laboratory research environment representing bamboo fiber extraction R&D at IIEST Shibpur"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
