import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { EnquiryModal } from './components/EnquiryModal';
import { HomePage } from './pages/HomePage';
import { BambooPage } from './pages/BambooPage';
import { DigitalPage } from './pages/DigitalPage';
import { StoryPage } from './pages/StoryPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState('General Enquiry');

  const handleEnquire = (topic: string) => {
    setModalTopic(topic);
    setModalOpen(true);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="paper-grain flex min-h-screen flex-col bg-ivory text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onEnquire={handleEnquire} />} />
            <Route path="/bamboo" element={<BambooPage onEnquire={handleEnquire} />} />
            <Route path="/digital" element={<DigitalPage onEnquire={handleEnquire} />} />
            <Route path="/story" element={<StoryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />

        <EnquiryModal
          open={modalOpen}
          initialTopic={modalTopic}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}

