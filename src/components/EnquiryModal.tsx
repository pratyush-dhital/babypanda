import { useEffect, useRef, useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

interface EnquiryModalProps {
  open: boolean;
  initialTopic: string;
  onClose: () => void;
}

const TOPICS = [
  'General Enquiry',
  'Bamboo Essentials',
  'Reusable Bottles',
  'Conscious Apparel',
  'Digital Products',
  'TerraForge Updates',
  'Collaborations',
];

export function EnquiryModal({ open, initialTopic, onClose }: EnquiryModalProps) {
  const [topic, setTopic] = useState(initialTopic || 'General Enquiry');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialTopic) setTopic(initialTopic);
  }, [initialTopic]);

  useEffect(() => {
    if (!open) return;
    setSubmitted(false);
    const timer = setTimeout(() => nameInputRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-3xl border border-ink/10 bg-paper p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-forest-mid">
              Connect with BabyPanda
            </p>
            <h3 id="enquiry-modal-title" className="mt-1 text-2xl font-semibold text-ink">
              Send an enquiry
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry modal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ivory-alt"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-2xl border border-forest/15 bg-ivory p-6 text-center">
            <CheckCircle2 className="mx-auto h-8 w-8 text-forest" aria-hidden="true" />
            <p className="mt-3 text-base font-semibold text-ink">Enquiry prepared</p>
            <p className="mt-1 text-sm text-ink-muted">
              Thank you for reaching out about <span className="font-medium text-ink">{topic}</span>.
              You can also email us directly at{' '}
              <a href="mailto:info@babypandastore.com" className="font-medium text-forest underline">
                info@babypandastore.com
              </a>
              .
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-forest px-6 text-xs font-semibold text-white hover:bg-forest-deep"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="modal-topic" className="block text-xs font-semibold text-ink">
                Topic
              </label>
              <select
                id="modal-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-ink/15 bg-ivory px-3.5 py-2.5 text-sm text-ink"
              >
                {TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="modal-name" className="block text-xs font-semibold text-ink">
                Your name
              </label>
              <input
                ref={nameInputRef}
                id="modal-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="mt-1.5 w-full rounded-xl border border-ink/15 bg-ivory px-3.5 py-2.5 text-sm text-ink"
              />
            </div>
            <div>
              <label htmlFor="modal-email" className="block text-xs font-semibold text-ink">
                Email address
              </label>
              <input
                id="modal-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@example.com"
                className="mt-1.5 w-full rounded-xl border border-ink/15 bg-ivory px-3.5 py-2.5 text-sm text-ink"
              />
            </div>
            <div>
              <label htmlFor="modal-message" className="block text-xs font-semibold text-ink">
                Message
              </label>
              <textarea
                id="modal-message"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us what you're looking for..."
                className="mt-1.5 w-full rounded-xl border border-ink/15 bg-ivory px-3.5 py-2.5 text-sm text-ink"
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-forest px-6 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
            >
              Send enquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

