import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../config/siteConfig';
import { GlassPaneLogo } from './GlassPaneLogo';

interface HeaderProps {
  activeSectionId: string;
}

export const Header: React.FC<HeaderProps> = ({ activeSectionId }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleMobileNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-shadow duration-200 border-b border-[#D8DDDF] ${
        isScrolled
          ? 'bg-[#F5F3EE]/95 shadow-sm'
          : 'bg-[#F5F3EE]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-[76px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-[#102F46] font-heading text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0"
        >
          <GlassPaneLogo className="w-7 h-7 text-[#102F46] shrink-0" />
          <span>{SITE_CONFIG.wordmark}</span>
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeSectionId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                data-active={isActive ? 'true' : 'false'}
                className={`nav-link-indicator text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 py-1 ${
                  isActive
                    ? 'text-[#2676A5]'
                    : 'text-[#28343C] hover:text-[#2676A5]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Desktop CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#free-quote"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold bg-[#D99A32] text-[#102F46] hover:bg-[#E2AD56] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md whitespace-nowrap shrink-0"
          >
            Get a Free Quote
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#C5CDD2] text-[#102F46] hover:bg-white transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Slide-Down Panel */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-[#F5F3EE] border-t border-[#D8DDDF] overflow-y-auto"
        >
          <nav
            aria-label="Mobile navigation"
            className="max-w-6xl mx-auto px-4 py-5 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSectionId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleMobileNavClick}
                  className={`flex items-center justify-between px-3 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-white text-[#2676A5]'
                      : 'text-[#28343C] hover:bg-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="text-xs font-semibold text-[#2676A5]">Current</span>
                  )}
                </a>
              );
            })}

            <div className="mt-3 flex flex-col gap-3 border-t border-[#D8DDDF] pt-4">
              <a
                href="#free-quote"
                onClick={handleMobileNavClick}
                className="w-full inline-flex items-center justify-center px-5 py-3.5 text-base font-semibold bg-[#D99A32] text-[#102F46] hover:bg-[#E2AD56] transition-all duration-200 hover:shadow-md"
              >
                Get a Free Quote
              </a>
              <p className="text-center text-xs text-[#5E6A71]">
                {SITE_CONFIG.address} · {SITE_CONFIG.phone}
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
