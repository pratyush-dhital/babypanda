import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import { BRAND } from '../data/babypanda';

interface ContactSectionProps {
  defaultTopic?: string;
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

export function ContactSection({ defaultTopic = 'General Enquiry' }: ContactSectionProps) {
  const [topic, setTopic] = useState(defaultTopic);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (defaultTopic) setTopic(defaultTopic);
  }, [defaultTopic]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="border-t border-ink/10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="dark-surface relative overflow-hidden rounded-[2rem] bg-forest p-8 text-ivory sm:p-12 lg:grid lg:grid-cols-12 lg:gap-12 lg:p-16">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-lime">
              <span className="h-[1.5px] w-6 bg-lime/70" aria-hidden="true" />
              <span>Let&apos;s create something meaningful</span>
            </div>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Have an idea? Let&apos;s talk.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/80 sm:text-base">
              For product enquiries, collaborations, digital projects or TerraForge updates, we&apos;d
              love to hear from you.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-3 text-sm font-medium text-ivory transition-colors hover:text-lime"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 bg-forest-deep">
                  <Mail className="h-4 w-4 text-lime" aria-hidden="true" />
                </span>
                <span>{BRAND.email}</span>
              </a>
              <a
                href={BRAND.phoneHref}
                className="flex items-center gap-3 text-sm font-medium text-ivory transition-colors hover:text-lime"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 bg-forest-deep">
                  <Phone className="h-4 w-4 text-lime" aria-hidden="true" />
                </span>
                <span>{BRAND.phoneDisplay}</span>
              </a>
              <div className="flex items-center gap-3 text-sm text-ivory/75">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 bg-forest-deep">
                  <MapPin className="h-4 w-4 text-lime" aria-hidden="true" />
                </span>
                <span>{BRAND.location}</span>
              </div>
            </div>
          </div>

          <div className="mt-10 lg:col-span-6 lg:mt-0">
            {sent ? (
              <div className="rounded-2xl border border-lime/30 bg-forest-deep/70 p-8 text-center">
                <CheckCircle2 className="mx-auto h-9 w-9 text-lime" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-semibold text-white">Message prepared</h3>
                <p className="mt-2 text-sm text-ivory/80">
                  Thank you for reaching out about <span className="text-lime">{topic}</span>. For
                  immediate assistance, email{' '}
                  <a href={`mailto:${BRAND.email}`} className="underline">
                    {BRAND.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-lime px-6 text-xs font-semibold text-forest-deep"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-medium text-ivory/80">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-ivory/20 bg-forest-deep px-4 py-3 text-sm text-ivory"
                  >
                    {TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-ivory/80">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="mt-1.5 w-full rounded-xl border border-ivory/20 bg-forest-deep/80 px-4 py-3 text-sm text-ivory placeholder:text-ivory/40"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-ivory/80">
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="mt-1.5 w-full rounded-xl border border-ivory/20 bg-forest-deep/80 px-4 py-3 text-sm text-ivory placeholder:text-ivory/40"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-ivory/80">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your enquiry..."
                    className="mt-1.5 w-full rounded-xl border border-ivory/20 bg-forest-deep/80 px-4 py-3 text-sm text-ivory placeholder:text-ivory/40"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-lime px-6 text-sm font-semibold text-forest-deep transition-colors hover:bg-lime/90"
                >
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

