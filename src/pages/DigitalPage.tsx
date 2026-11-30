import { Link } from 'react-router-dom';
import { ArrowLeft, Layers } from 'lucide-react';
import { DigitalSection } from '../sections/DigitalSection';
import { ContactSection } from '../sections/ContactSection';

interface DigitalPageProps {
  onEnquire: (topic: string) => void;
}

export function DigitalPage({ onEnquire }: DigitalPageProps) {
  return (
    <>
      <section className="bg-ivory pt-12 pb-4 sm:pt-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest-mid hover:text-forest"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-6 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest-mid">
            <Layers className="h-4 w-4" aria-hidden="true" />
            <span>Division 02 · BabyPanda</span>
          </div>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Digital Products &amp; TerraForge
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
            Extending BabyPanda beyond physical materials through digital downloads, creative
            resources, and TerraForge — our featured spatial technology and AR initiative.
          </p>
        </div>
      </section>

      <DigitalSection onEnquire={onEnquire} />
      <ContactSection defaultTopic="TerraForge Updates" />
    </>
  );
}

