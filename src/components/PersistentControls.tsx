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
            className="group relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C5CDD2] bg-white text-[#102F46] shadow-sm transition-all duration-200 hover:scale-105 hover:border-[#2676A5] hover:text-[#2676A5] hover:shadow-md sm:h-11 sm:w-11"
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
          className="group relative flex h-10 w-10 items-center justify-center rounded-full bg-[#2676A5] text-white shadow-md transition-all duration-200 hover:scale-105 hover:bg-[#102F46] hover:shadow-lg sm:h-12 sm:w-12"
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
          className="group relative flex h-10 w-10 items-center justify-center rounded-full bg-[#102F46] text-white shadow-md transition-all duration-200 hover:scale-105 hover:bg-[#2676A5] hover:shadow-lg sm:h-12 sm:w-12"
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
          className="sm:hidden fixed inset-x-0 bottom-0 z-30 border-t border-[#C5CDD2] bg-white px-4 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-4px_12px_rgba(16,47,70,0.08)]"
          data-testid="mobile-sticky-cta"
        >
          <a
            href="#free-quote"
            className="inline-flex w-full items-center justify-center bg-[#D99A32] px-4 py-2 text-sm font-bold text-[#102F46] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E2AD56] hover:shadow-md"
          >
            Get a Free Estimate
          </a>
        </div>
      )}
    </>
  );
};
