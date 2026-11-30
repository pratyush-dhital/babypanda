import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { EnquiryModal } from './components/EnquiryModal';
import { AmbientCanvas } from './components/AmbientCanvas';
import { HomePage } from './pages/HomePage';
import { BambooPage } from './pages/BambooPage';
import { DigitalPage } from './pages/DigitalPage';
import { StoryPage } from './pages/StoryPage';
import { ContactPage } from './pages/ContactPage';

function AnimatedRoutes({ onEnquire }: { onEnquire: (topic: string) => void }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage onEnquire={onEnquire} />} />
          <Route path="/bamboo" element={<BambooPage onEnquire={onEnquire} />} />
          <Route path="/digital" element={<DigitalPage onEnquire={onEnquire} />} />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState('General Enquiry');

  const handleEnquire = (topic: string) => {
    setModalTopic(topic);
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <AmbientCanvas />
        <div className="flex min-h-screen flex-col text-ink">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>

          <Navbar />

          <main id="main-content" className="flex-1">
            <AnimatedRoutes onEnquire={handleEnquire} />
          </main>

          <Footer />

          <EnquiryModal
            open={modalOpen}
            initialTopic={modalTopic}
            onClose={() => setModalOpen(false)}
          />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
