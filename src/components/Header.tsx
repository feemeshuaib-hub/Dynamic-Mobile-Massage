import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';

interface HeaderProps {
  activeRoute: 'home' | 'booking';
  onBookClick: () => void;
  onNavigateSection: (sectionId?: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', sectionId: 'home' },
  { label: 'About', sectionId: 'about' },
  { label: 'Services', sectionId: 'services' },
  { label: 'Locations', sectionId: 'locations' },
  { label: 'Reviews', sectionId: 'reviews' },
  { label: 'Contact', sectionId: 'contact' },
];

export function Header({ activeRoute, onBookClick, onNavigateSection }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavLink = (sectionId?: string) => {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-[#E4D8BD]'
          : 'bg-white border-[#EFE6D2]'
      }`}
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10 h-[72px]">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavLink();
          }}
          className="font-display text-[1.35rem] sm:text-[1.5rem] font-semibold tracking-tight text-[#1A1712] whitespace-nowrap shrink-0 flex items-center gap-2.5 hover:text-[#876419] transition-colors"
        >
          <svg
            className="h-6 w-6 text-[#B88E2F] shrink-0"
            viewBox="0 0 36 36"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M18 4c2.4 3.8 3.6 7.8 3.6 11.8 0 3.2-1.4 5.9-3.6 7.8-2.2-1.9-3.6-4.6-3.6-7.8C14.4 11.8 15.6 7.8 18 4Z" />
            <path d="M18 24.5c4.6-.4 8.7-3.1 11.3-7.7-4.5-.2-8.7 1.6-11.3 4.8-2.6-3.2-6.8-5-11.3-4.8 2.6 4.6 6.7 7.3 11.3 7.7Z" />
            <path d="M18 27.2c5.4-.1 10.6-1.9 14-4.9-3.7 4.7-8.7 7.5-14 7.5s-10.3-2.8-14-7.5c3.4 3 8.6 4.8 14 4.9Z" />
          </svg>
          <span>{BUSINESS_CONFIG.name}</span>
        </a>

        {/* Zone 2: Clean single-line text navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-[0.875rem] font-medium text-[#4D463A]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.sectionId}
              href={`#${link.sectionId}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavLink(link.sectionId);
              }}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#1A1712] transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#B88E2F] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center rounded-sm px-5 py-2.5 text-[0.8125rem] font-semibold tracking-[0.06em] uppercase whitespace-nowrap shrink-0 gold-cta cursor-pointer"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-sm border border-[#E4D8BD] text-[#1A1712] hover:bg-[#FAF7F0] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Collapsible mobile menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#EFE6D2] bg-white px-5 pb-6 pt-4 shadow-lg"
        >
          <ul className="flex flex-col divide-y divide-[#F3EEE2]">
            {NAV_LINKS.map((link) => (
              <li key={link.sectionId}>
                <a
                  href={`#${link.sectionId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavLink(link.sectionId);
                  }}
                  className="block py-3.5 text-[0.95rem] font-medium text-[#1A1712] hover:text-[#876419] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          {activeRoute !== 'booking' ? (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="mt-4 w-full rounded-sm px-5 py-3.5 text-[0.8125rem] font-semibold tracking-[0.08em] uppercase gold-cta cursor-pointer"
            >
              Book an Appointment
            </button>
          ) : null}
        </nav>
      )}
    </header>
  );
}
