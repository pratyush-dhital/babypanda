import { HeroSection } from '../sections/HeroSection';
import { TickerSection } from '../sections/TickerSection';
import { DivisionsSection } from '../sections/DivisionsSection';
import { BambooSection } from '../sections/BambooSection';
import { DigitalSection } from '../sections/DigitalSection';
import { StoryMilestonesSection } from '../sections/StoryMilestonesSection';
import { ContactSection } from '../sections/ContactSection';

interface HomePageProps {
  onEnquire: (topic: string) => void;
}

export function HomePage({ onEnquire }: HomePageProps) {
  return (
    <>
      <HeroSection />
      <TickerSection />
      <DivisionsSection />
      <BambooSection onEnquire={onEnquire} />
      <DigitalSection onEnquire={onEnquire} />
      <StoryMilestonesSection />
      <ContactSection />
    </>
  );
}

