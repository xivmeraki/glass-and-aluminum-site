import React, { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { formatTelHref } from '../utils/validation';

export const PersistentControls: React.FC = () => {
  const [pastHero, setPastHero] = useState(false);
  const [quoteFormVisible, setQuoteFormVisible] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById('top');
    const quoteEl = document.getElementById('free-quote');

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 520);
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setPastHero(rect.bottom < 120);
      } else {
        setPastHero(window.scrollY > 420);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    let quoteObserver: IntersectionObserver | null = null;
    if (quoteEl && 'IntersectionObserver' in window) {
      quoteObserver = new IntersectionObserver(
        (entries) => {
          setQuoteFormVisible(entries[0]?.isIntersecting ?? false);
        },
        { threshold: 0.12 }
      );
      quoteObserver.observe(quoteEl);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      quoteObserver?.disconnect();
    };
  }, []);

  const showMobileStickyBar = pastHero && !quoteFormVisible;

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <>
      {/* Floating Contact Buttons & Back-to-Top (Bottom-Right, positioned safely above mobile sticky bar) */}
      <div
        className={`fixed right-3.5 sm:right-4 z-30 flex flex-col items-end gap-2 sm:gap-2.5 transition-all duration-200 ${
          showMobileStickyBar ? 'bottom-[68px] sm:bottom-5' : 'bottom-4 sm:bottom-5'
        }`}
      >
        {/* Back to Top Button */}
        {showBackToTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className="group relative w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-[#C9D1D8] text-[#0F3D5E] hover:border-[#1E6FA8] hover:text-[#1E6FA8] shadow-sm flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            <span className="hidden md:block pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute right-13 whitespace-nowrap bg-[#0F3D5E] text-white text-xs font-medium px-2.5 py-1 rounded shadow-sm">
              Back to top
            </span>
          </button>
        )}

        {/* Messenger Button */}
        <a
          href={SITE_CONFIG.messengerUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on Messenger"
          className="group relative w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#1E6FA8] text-white hover:bg-[#0F3D5E] shadow-md flex items-center justify-center transition-colors"
        >
          <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
          <span className="hidden md:block pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute right-14 whitespace-nowrap bg-[#0F3D5E] text-white text-xs font-medium px-2.5 py-1 rounded shadow-sm">
            Message on Facebook
          </span>
        </a>

        {/* Call Button */}
        <a
          href={formatTelHref(SITE_CONFIG.phone)}
          aria-label={`Call ${SITE_CONFIG.phone}`}
          className="group relative w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#0F3D5E] text-white hover:bg-[#1E6FA8] shadow-md flex items-center justify-center transition-colors"
        >
          <Phone className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
          <span className="hidden md:block pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute right-14 whitespace-nowrap bg-[#0F3D5E] text-white text-xs font-medium px-2.5 py-1 rounded shadow-sm tabular-nums">
            Call {SITE_CONFIG.phone}
          </span>
        </a>
      </div>

      {/* Mobile-Only Sticky Bottom Quote Bar */}
      {showMobileStickyBar && (
        <div
          className="sm:hidden fixed inset-x-0 bottom-0 z-30 bg-white/95 backdrop-blur-xs border-t border-[#C9D1D8] px-4 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-4px_12px_rgba(15,61,94,0.08)]"
          data-testid="mobile-sticky-cta"
        >
          <a
            href="#free-quote"
            className="w-full inline-flex items-center justify-center px-4 py-2 rounded text-sm font-semibold bg-[#F59E0B] text-[#1B2A36] hover:bg-[#D97706] transition-colors"
          >
            Get a Free Estimate
          </a>
        </div>
      )}
    </>
  );
};
