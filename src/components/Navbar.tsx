import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SALON_INFO } from '../data/salon';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Hours', href: '#hours' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleMobileBook = () => {
    setMobileOpen(false);
    onBookClick();
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-[#E6D5CE] bg-[#FBF8F5]/95 backdrop-blur-md'
          : 'border-[#EDE2DC] bg-[#FBF8F5]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <a
          href="#home"
          className="font-serif text-xl font-semibold tracking-tight text-[#2D1F1A] whitespace-nowrap shrink-0 sm:text-2xl"
        >
          {SALON_INFO.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[#59443C] md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#2D1F1A] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#B88E52] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden min-h-[40px] cursor-pointer items-center justify-center rounded-full bg-[#2D1F1A] px-5 py-2 text-xs font-medium tracking-wide text-[#FBF8F5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#4A362E] md:inline-flex"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E5D5CE] text-[#2D1F1A] transition-colors hover:bg-[#F4E4DF] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#EDE2DC] bg-[#FBF8F5] px-4 pt-3 pb-6 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[#2D1F1A] transition-colors hover:bg-[#F4E4DF]/70"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#EDE2DC] pt-4">
            <button
              type="button"
              onClick={handleMobileBook}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full bg-[#2D1F1A] px-5 py-2.5 text-sm font-medium text-[#FBF8F5] transition-colors hover:bg-[#4A362E]"
            >
              Book Appointment
            </button>
            <a
              href={SALON_INFO.phoneHref}
              className="flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#D9C5BC] bg-white px-5 py-2.5 text-sm font-medium text-[#2D1F1A] transition-colors hover:bg-[#F4E4DF]/50"
            >
              Call {SALON_INFO.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
