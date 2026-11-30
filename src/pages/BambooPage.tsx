import { Link } from 'react-router-dom';
import { ArrowLeft, Leaf } from 'lucide-react';
import { BambooSection } from '../sections/BambooSection';
import { ContactSection } from '../sections/ContactSection';
import { BRAND } from '../data/babypanda';

interface BambooPageProps {
  onEnquire: (topic: string) => void;
}

export function BambooPage({ onEnquire }: BambooPageProps) {
  return (
    <>
      <section className="bg-ivory pt-12 pb-10 sm:pt-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest-mid hover:text-forest"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-6 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest-mid">
            <Leaf className="h-4 w-4" aria-hidden="true" />
            <span>Division 01 · BabyPanda</span>
          </div>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Bamboo Products
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
            Guided by &ldquo;{BRAND.guidingPrinciple}&rdquo;, we focus on bamboo-based products,
            bamboo fibers, and natural materials that make everyday sustainable living practical and
            budget-friendly.
          </p>
        </div>
      </section>

      <BambooSection onEnquire={onEnquire} />
      <ContactSection defaultTopic="Bamboo Essentials" />
    </>
  );
}

