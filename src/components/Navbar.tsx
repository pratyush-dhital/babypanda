import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import logoImg from '../assets/logo.png';
import { BRAND } from '../data/babypanda';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Bamboo Products', to: '/bamboo' },
  { label: 'Digital Products', to: '/digital' },
  { label: 'Our Story', to: '/story' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-ink/10 bg-ivory/85 backdrop-blur-xl transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_4px_24px_rgba(32,59,44,0.06)]' : ''
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-ink"
          aria-label={`${BRAND.name} home`}
          onClick={() => setOpen(false)}
        >
          <img
            src={logoImg}
            alt="BabyPanda logo"
            width={38}
            height={38}
            className="h-9 w-9 rounded-full border border-ink/15 bg-white object-contain p-0.5"
          />
          <span>
            baby<span className="text-forest-mid">panda</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-[13px] font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-forest after:scale-x-100'
                    : 'text-ink-muted hover:text-ink after:scale-x-0 hover:after:scale-x-100'
                } after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:bg-forest after:transition-transform after:duration-200`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/bamboo"
            className="hidden min-h-[42px] items-center gap-2 rounded-full bg-forest px-5 py-2 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-forest-deep sm:inline-flex"
          >
            <span>Explore</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ivory-alt md:hidden"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-ink/10 bg-ivory px-6 py-6 md:hidden"
        >
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `py-1.5 text-base font-medium ${
                    isActive ? 'text-forest font-semibold' : 'text-ink-muted'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

