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
      className={`sticky top-0 z-40 w-full transition-shadow duration-200 border-b border-[#E2E8ED] ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-sm'
          : 'bg-white'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-[76px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-[#0F3D5E] font-heading font-semibold text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0"
        >
          <GlassPaneLogo className="w-7 h-7 text-[#0F3D5E] shrink-0" />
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
                    ? 'text-[#1E6FA8]'
                    : 'text-[#1B2A36] hover:text-[#1E6FA8]'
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
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded text-sm font-semibold bg-[#F59E0B] text-[#1B2A36] hover:bg-[#D97706] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 shadow-xs"
          >
            Get a Free Quote
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-[#E2E8ED] text-[#1B2A36] hover:bg-[#F4F8FB] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Slide-Down Panel */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-white border-t border-[#E2E8ED] overflow-y-auto"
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
                  className={`px-3 py-3 rounded text-base font-medium transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-[#F4F8FB] text-[#1E6FA8]'
                      : 'text-[#1B2A36] hover:bg-[#F4F8FB]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="text-xs font-medium text-[#1E6FA8]">Current</span>
                  )}
                </a>
              );
            })}

            <div className="pt-4 mt-3 border-t border-[#E2E8ED] flex flex-col gap-3">
              <a
                href="#free-quote"
                onClick={handleMobileNavClick}
                className="w-full inline-flex items-center justify-center px-5 py-3.5 rounded text-base font-semibold bg-[#F59E0B] text-[#1B2A36] hover:bg-[#D97706] transition-colors"
              >
                Get a Free Quote
              </a>
              <p className="text-xs text-[#647482] text-center">
                {SITE_CONFIG.address} · {SITE_CONFIG.phone}
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
