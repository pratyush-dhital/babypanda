import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { StoryMilestonesSection } from '../sections/StoryMilestonesSection';
import { ContactSection } from '../sections/ContactSection';

export function StoryPage() {
  return (
    <>
      <section className="bg-ivory-alt/70 pt-12 pb-2 sm:pt-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest-mid hover:text-forest"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Our Story, Milestones &amp; R&amp;D
          </h1>
        </div>
      </section>

      <StoryMilestonesSection />
      <ContactSection defaultTopic="Collaborations" />
    </>
  );
}

