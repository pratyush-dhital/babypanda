import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import logoImg from '../assets/logo.png';
import { BRAND } from '../data/babypanda';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="dark-surface bg-forest-deep text-ivory">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-8 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 border-b border-ivory/15 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight">
              <img
                src={logoImg}
                alt="BabyPanda logo"
                width={36}
                height={36}
                className="h-9 w-9 rounded-full border border-ivory/20 bg-white object-contain p-0.5"
              />
              <span>
                baby<span className="text-lime">panda</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-ivory/75">
              {BRAND.positioning} A sustainability-driven venture growing through bamboo products,
              digital innovation, and spatial technology.
            </p>
            <div className="mt-5 flex flex-col gap-2.5 text-xs">
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-2 text-ivory/85 transition-colors hover:text-lime"
              >
                <Mail className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
                <span>{BRAND.email}</span>
              </a>
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-2 text-ivory/85 transition-colors hover:text-lime"
              >
                <Phone className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-lime">
              Divisions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              <li>
                <Link to="/bamboo" className="transition-colors hover:text-lime">
                  Bamboo Products
                </Link>
              </li>
              <li>
                <Link to="/digital" className="transition-colors hover:text-lime">
                  Digital Products
                </Link>
              </li>
              <li>
                <Link to="/digital#terraforge" className="transition-colors hover:text-lime">
                  TerraForge
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-lime">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              <li>
                <Link to="/story" className="transition-colors hover:text-lime">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/story#milestones" className="transition-colors hover:text-lime">
                  Milestones &amp; Incubation
                </Link>
              </li>
              <li>
                <Link to="/story#rnd" className="transition-colors hover:text-lime">
                  Research &amp; Development
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-lime">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              <li>
                <Link to="/contact" className="transition-colors hover:text-lime">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`} className="transition-colors hover:text-lime">
                  Email Enquiry
                </a>
              </li>
              <li>
                <a href={BRAND.phoneHref} className="transition-colors hover:text-lime">
                  Call {BRAND.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-ivory/60 sm:flex-row sm:items-center">
          <p>&copy; {year} {BRAND.name}. All rights reserved.</p>
          <p>Designed with purpose · {BRAND.location}</p>
        </div>
      </div>
    </footer>
  );
}

